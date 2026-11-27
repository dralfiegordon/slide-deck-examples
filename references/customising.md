# Make your own presentation

## File map

- `index.html`: ready-to-open, self-contained showcase. Generated from the sources below.
- `src/shell.html`: page metadata, navigation, dialogs and the brief builder.
- `src/slides.html`: slide layouts and fictional product mockups.
- `src/styles.css`: colours, typography, layouts, responsive styles and animation.
- `src/app.js`: navigation, gallery, interactions and local prompt generation.
- `scripts/build.py`: standard-library Python bundler; no package installation required.

Edit the sources, then run `python3 scripts/build.py`. To use a different destination, run `python3 scripts/build.py --out output/my-demo.html`. Open the result in a current browser. Editing the generated file directly works, but a later build will overwrite those edits.

## A practical first project

1. Keep a clean copy of the showcase. Create a separate, private working folder for the real deck.
2. Tell your assistant your audience, product, desired next action and available time. Give it permitted screenshots, colours and approved feature facts.
3. Ask for an outline. Pick a few patterns from the showcase or ask the assistant to recommend them.
4. Replace every fictional detail, including feature-panel text in `app.js`, the page title, header identity and supporting labels.
5. Add new assets as embedded data URLs if a single file is required. Resize and compress images first. The builder combines source text; it does **not** discover, fetch or embed asset files for you. The supplied content policy blocks external asset requests.
6. Rebuild, open the exported file and test every interaction at desktop and phone widths. Share only the finished files you intend to share.

## Changing slide structure

The controller is tailored to the example. It is intentionally readable, rather than a general presentation framework. The gallery derives slide names, hints and order from each `.slide` element, but sequence and walkthrough autoplay use numeric positions, and feature/range/zoom controls have explicit event handlers.

When deleting or reordering slides, update those positions and initialise controls only when their elements exist. Update the symbols array, labels, end states and default slide-count text. Check that every listener has a matching element, every identifier is unique and navigation stops at the new final slide. Do not simply remove markup and leave its controller behind.

## Personalising the appearance

Start with CSS variables at the top of `styles.css`, then adjust typography and spacing consistently. Artwork is CSS geometry and inline SVG. There are no external fonts, images, JavaScript libraries or live product dependencies. Replace the fictional Forma wordmark and initials with your own permitted identity.

Keep readable contrast, visible keyboard focus and the `prefers-reduced-motion` rules. The motion toggle pauses autoplay and the walkthrough; interactive states remain available manually. Autoplay advances approximately every 8.5 seconds and reveals the sequence/walkthrough stages along the way. It stops when a dialog opens, the page is hidden, the viewer navigates manually or the deck ends.

## Sharing and privacy

The bundled deck does not send form answers anywhere, store them between sessions or load remote assets. It generates a local text prompt for you to copy or download. Following the optional LinkedIn link opens that external website normally. Copy the prompt before closing the page if you want to keep it.

Never add credentials, session cookies, private customer information or account configuration to a public repo. `.gitignore` is a convenience, not a security boundary. Review the actual files before publishing. Use your own private workspace for confidential materials.

Fullscreen and automatic clipboard copying depend on browser permissions. When copying is unavailable, the prompt is selected for manual copying. This starter targets current browsers with native dialog support. Print styling is basic; polished PDF, video and PowerPoint export are outside this starter's verified features.
