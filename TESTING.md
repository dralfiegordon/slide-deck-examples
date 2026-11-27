# Validation notes

Checked on 27 November 2026.

## Automated

- Four standard-library Python tests pass: reproducible generated output, unique slide/navigation metadata and no external HTML resources, missing-marker failure, and protection against closing an embedded script container.
- JavaScript syntax check passes with `node --check src/app.js`.
- Skill frontmatter and agent metadata were reviewed; YAML frontmatter parsed successfully. The supplied skill validator could not run in the local system Python because its optional PyYAML dependency was absent.
- GitHub Actions repeats the bundle tests and JavaScript syntax check on pushes and pull requests.

## Browser checks

The generated bundle was served unchanged from a local HTTP server and checked in the Codex in-app browser at 1280 × 800 and 390 × 844 (updated effects edition).

- Navigated all fifteen slides and checked their visible layouts and horizontal overflow. The phone device example now shows one selected device at a time; its selector retains all three views.
- Checked the comparison slider, all staged reveals, feature-detail opening/closing, device selection, interactive arithmetic, spotlight, card selection and transition selection.
- Confirmed the illustrative range's maximum produces 80 assets and 160 review touchpoints, and the chart marker follows its curve.
- Checked autoplay revealing all three sequence steps before moving on; checked the simulated walkthrough reaching its final state and replay control.
- Checked motion-off, gallery navigation and both manual and animated interaction states.
- Switched all three lamp targets and verified the dimmed scene, raised card, light cone and changing annotation.
- Paused and replayed the travelling light; checked that intensity changes update its glow value.
- Switched all three zoom targets; verified the connector and that the final action button stays inside the frame.
- Confirmed zero horizontal overflow on all fifteen slides at both widths. Compact card-fan spacing was corrected and checked with all three selections.
- Geist is bundled as a data URL; the build tests verify its font and licence are present.
- Filled the onboarding form, selected favourite slides, generated the expected prompt and successfully copied it through the browser's clipboard action.
- No JavaScript console errors were reported during these checks.

## Limits

This is not a cross-browser or screen-reader certification. Native fullscreen and file-download handling depend on the browser. The prompt download button has a local Blob implementation but was not end-to-end downloaded in this validation session.

Direct `file://` opening was blocked by the automated browser's URL policy, so that exact launch path was not tested here. The bundle has inline CSS, JavaScript, SVG and geometric artwork, with no asset requests or API calls. Its normal intended viewing method remains opening `index.html` in a current browser. The optional local-server command in the README is available if local-file restrictions interfere.

PDF, video and PowerPoint exports have not been validated. Browser print styling is basic.
