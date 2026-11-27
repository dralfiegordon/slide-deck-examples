"""Checks for the public, offline bundle and safe source packaging."""
import importlib.util
from html.parser import HTMLParser
from pathlib import Path
import shutil
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('builder', ROOT / 'scripts/build.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)

class Document(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.ids, self.slides, self.external_resources = [], [], []
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if 'slide' in attrs.get('class', '').split():
            self.slides.append(attrs)
        for key in ('src', 'srcset', 'poster'):
            if key in attrs and not attrs[key].startswith('data:'):
                self.external_resources.append((tag, key, attrs[key]))
        if tag == 'link' and attrs.get('rel') in ('stylesheet', 'preload', 'preconnect'):
            self.external_resources.append((tag, 'href', attrs.get('href')))

class BundleTests(unittest.TestCase):
    def test_published_bundle_matches_source(self):
        with tempfile.TemporaryDirectory() as temp:
            output = builder.build(output=Path(temp) / 'index.html')
            self.assertEqual(output.read_bytes(), (ROOT / 'index.html').read_bytes())

    def test_navigation_targets_and_offline_resources(self):
        text = (ROOT / 'index.html').read_text()
        doc = Document(text)
        self.assertEqual(len(doc.ids), len(set(doc.ids)), 'Duplicate DOM identifiers')
        self.assertEqual(len(doc.slides), 15)
        self.assertEqual(sum('hidden' not in s for s in doc.slides), 1)
        for slide in doc.slides:
            for key in ('id', 'data-name', 'data-hint', 'data-transition', 'aria-label'):
                self.assertTrue(slide.get(key), (slide, key))
        self.assertEqual(doc.external_resources, [])
        self.assertIn("connect-src 'none'", text)
        self.assertIn('data:font/woff2;base64,', text)
        self.assertIn('SIL OPEN FONT LICENSE', text)
        self.assertNotIn('@import', (ROOT / 'src/styles.css').read_text())
        self.assertNotIn('url(http', (ROOT / 'src/styles.css').read_text())

    def test_missing_bundle_marker_fails_without_output(self):
        with tempfile.TemporaryDirectory() as temp:
            src = Path(temp) / 'src'
            shutil.copytree(ROOT / 'src', src)
            shell = src / 'shell.html'
            shell.write_text(shell.read_text().replace('/*__SCRIPT__*/', ''))
            output = Path(temp) / 'index.html'
            with self.assertRaisesRegex(ValueError, 'bundle marker'):
                builder.build(src, output)
            self.assertFalse(output.exists())

    def test_embedded_script_cannot_close_its_container(self):
        with tempfile.TemporaryDirectory() as temp:
            src = Path(temp) / 'src'
            shutil.copytree(ROOT / 'src', src)
            (src / 'app.js').write_text('const example = "</SCRIPT>";')
            output = Path(temp) / 'index.html'
            with self.assertRaisesRegex(ValueError, 'Unsafe closing tag'):
                builder.build(src, output)
            self.assertFalse(output.exists())

if __name__ == '__main__':
    unittest.main()
