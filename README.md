# Slide Deck Examples

![ Slide Deck Examples — Dr Alfie Gordon](assets/promo/cover.jpg)

**Light. Focus. A better story.**

A downloadable HTML presentation that shows what's possible before you make your own. Explore fifteen interactive slide patterns, choose the ones you like, then let your AI assistant shape a deck around your product.


A white, charcoal and blue visual system based on [my website](https://dralfiegordon.com), with Geist typography embedded for offline use. The first three effect examples demonstrate real lighting and focus sequences.

![Lamp spotlight, raised card and annotation](examples/lamp-spotlight.png)

![Zoomed interface with a connected callout](examples/zoom-callout.png)

> **Hey, Alfie here.** I built this starter to make the jump from a blank page to a great product demo a little easier. Start with the example, keep the patterns you love, and give them your own story.
>
> [Connect with me on LinkedIn](https://www.linkedin.com/in/alfiegordon/).

## Open it in a minute

1. Select **Code → Download ZIP** on this repository and unzip it.
2. Open **`index.html`** in a current desktop browser.
3. Explore the slides, then select **Make it yours**.
4. Choose **Pick transitions and effects for me** or **Use my favourite slides**. Copy the generated brief into your AI assistant with these starter files.

No account, build step or package installation is needed to view the supplied deck. Everything the deck needs is inside `index.html`. Its brief builder runs locally; it does not connect to an AI service or send your answers anywhere. You can copy or download the prompt, but answers are not saved between sessions.

## What you get

![The example deck](examples/preview.png)

- **A complete example deck:** a fictional creative-workspace product called Studio, with original HTML interfaces and geometric artwork.
- **Fifteen reusable patterns:** lamp spotlights with dimmed surroundings, moving light sweeps, zoom with glowing targets and connected callouts, staged reveals, before/after comparison, clickable features, device screens, animated systems, interactive numbers, zoom, depth, transitions and a simulated walkthrough.
- **A guided starting point:** product, audience, next action, favourite patterns and available materials become one usable prompt.
- **A reusable AI skill:** a short welcome from the creator, clear questions, a narrative-first workflow and explicit deliverables.
- **Editable source and a single-file build:** HTML, CSS and plain JavaScript; no framework or external assets.

The showcase demonstrates possibilities. Your finished presentation should use the patterns that support your story, rather than all fifteen by default. [Explore the pattern guide →](references/patterns.md)

## Use it as a skill

For Codex, ask its skill installer to install this repository:

> Install the skill from `https://github.com/dralfiegordon/slide-deck-examples`.

Then start with:

> Use $slide-deck-examples to help me make my own product demo. Walk me through the options and recommend transitions and effects for my story.

The onboarding happens **when you first use the skill**, not automatically when you download or install it. If your assistant does not support skill installation, give it `SKILL.md`, the `references/` folder and the `src/` files as project context, and ask it to follow the workflow.

It will explain what you'll make, ask whether you want recommendations or favourite patterns, then help establish the audience, story and materials. A complete brief can skip questions already answered. [Read the first-use experience →](references/onboarding.md)

## How I would use this

Say I'm preparing a five-minute demo of a planning tool for a creative team. I would explore the example, choose the comparison, product spotlight and walkthrough, and give my assistant a brief like this:

> My audience manages several projects at once. I want them to understand how ideas become reviewed work, then book a demo. Use the before/after shell to show the current workflow, zoom into my approved product screenshots, and finish with a short walkthrough and a clear next action. Ask me for any missing product facts. Keep the result as one HTML presentation.

I would keep the real work in a **separate private project**, add new screenshots and copy as I make them, and ask the assistant to update that same presentation. The public starter stays a clean example; the working deck becomes the home for the product story.

This is an illustrative workflow, not a claimed customer case study. [See the customisation guide →](references/customising.md)

## Controls

| Control | Action |
|---|---|
| Footer arrows / Left and Right keys | Previous or next slide |
| Slide count / G | Open the slide gallery |
| Home / End | First or final slide |
| Play / Space | Start or pause autoplay |
| Fullscreen button / F | Request fullscreen, where supported |
| Motion on/off | Toggle animation; motion off pauses playback |
| Escape | Close a dialog or leave fullscreen |

Keyboard slide shortcuts apply when focus is outside interactive controls. Sliders and buttons keep their normal keyboard behaviour. System reduced-motion preferences are respected. On phones, content stacks and slides can scroll vertically.

## Edit and rebuild

Change the files in `src/`, then run:

```sh
python3 scripts/build.py
```

This replaces `index.html` with the rebuilt deck. Python 3.9+ is sufficient. No dependencies are required. The builder embeds the supplied Geist font and combines source text; newly added screenshots must be embedded explicitly for a self-contained result. See [customising](references/customising.md) before removing or reordering slides, because the interactive examples have their own control bindings.

For local development, you can serve the folder with:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000` in your browser. Run the checks with `python3 -m unittest discover -s tests` and `node --check src/app.js`.

## Scope and privacy

Studio, its interface and its example figures are fictional. Replace them with permitted assets and approved facts. Do not carry example metrics into real product claims.

No credentials, telemetry, remote fonts or analytics are required. The only external destination in the deck is the optional LinkedIn link. The template does not publish your deck or connect accounts. Keep confidential materials outside this public repository and review files before sharing.

This is an HTML presentation starter. Fullscreen and clipboard behaviour vary by browser. PDF, video and PowerPoint exports are not verified features. [Validation notes →](TESTING.md)

## Licence

[MIT](LICENSE) for the starter code and original illustrations. The bundled Geist font uses the [SIL Open Font License](assets/fonts/OFL.txt), also embedded in the HTML. See [third-party notices](THIRD_PARTY.md). Any assets you add retain their own rights and permissions.
