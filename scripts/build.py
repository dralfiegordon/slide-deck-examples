#!/usr/bin/env python3
"""Bundle the starter into one offline HTML file. Python standard library only."""
from pathlib import Path
import argparse
import base64

ROOT = Path(__file__).resolve().parents[1]

def build(source=ROOT / 'src', output=ROOT / 'index.html'):
    source, output = Path(source), Path(output)
    shell = (source / 'shell.html').read_text(encoding='utf-8')
    font = base64.b64encode((ROOT / 'assets/fonts/geist-latin.woff2').read_bytes()).decode('ascii')
    license_text = (ROOT / 'assets/fonts/OFL.txt').read_text(encoding='utf-8')
    font_css = '/* Bundled Geist font — ' + license_text + ' */\n' + '@font-face{font-family:Geist;src:url(data:font/woff2;base64,' + font + ') format("woff2");font-style:normal;font-weight:100 900;font-display:swap;}\n'
    assets = {'/*__STYLE__*/': ('styles.css', '</style'), '<!--__SLIDES__-->': ('slides.html', None),
              '/*__SCRIPT__*/': ('app.js', '</script')}
    for marker, (name, forbidden) in assets.items():
        if shell.count(marker) != 1:
            raise ValueError('Expected exactly one bundle marker: ' + marker)
        content = (source / name).read_text(encoding='utf-8')
        if name == 'styles.css':
            content = font_css + content
        if forbidden and forbidden in content.lower():
            raise ValueError('Unsafe closing tag in ' + name)
        shell = shell.replace(marker, content)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(shell, encoding='utf-8')
    return output

if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--out', type=Path, default=ROOT / 'index.html')
    args = p.parse_args()
    print(build(output=args.out))
