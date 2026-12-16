# Context for Future Sessions

## Project Overview

Personal website of Maximilien Le Cleï (always spelled with ï), live at https://maximilien.leclei.net. The source is on Codeberg, and the site is served by Codeberg Pages.

- Static HTML generated from markdown by a small Node.js script
- The homepage shows an introduction, a "Units" table of contents, and every unit in full (philosophy, unconditional universal love)
- Three further pages: Personal Computers Setup, Artificial Sapience Research, and Bitcoin (not in the navigation; the Bitcoin icon shows the same content in a popup)
- Dark theme, no client-side JavaScript


## Commit and Push Policy

When the user asks for a code, content, style, build, or configuration change, complete the full workflow by default:
- Make the requested changes
- Run the appropriate local build/test/verification when available
- Commit the changed files with a clear message
- Push the commit to the current tracked branch

Do not wait for a separate "commit" or "push" request unless the user explicitly says not to commit/push, asks for a draft-only change, or the work is purely exploratory/read-only.

## Critical Requirement: ZERO TEXT MODIFICATION

The build must never change the author's words. markdown-it only adds tags; `typographer`, `linkify` and `breaks` stay off. When asked for a wording change, make exactly that change and leave the surrounding text alone.

## Key Files

### Sources (edit these)
- `markdown/main.md`: homepage introduction
- `markdown/units/NN.md`: units, shown on the homepage in ascending order
- `markdown/units/drafts.md`: unpublished drafts, ignored by the build (but visible in the repo)
- `markdown/setup.md`: Personal Computers Setup page
- `markdown/artificial_sapience_research.md`: Artificial Sapience Research page
- `markdown/bitcoin.md`: QR code and address, used by both the Bitcoin popup (a native HTML popover, no JavaScript) and `bitcoin.html`
- `markdown/signal.md`, `markdown/wechat.md`: QR code and link shown in the Signal and WeChat popups
- `generate-html.js`: build script, including the page template, navigation and social links
- `styles.css`: all styling
- `image/image.png`: profile photo and favicon (keep the filename)
- `image/BTC.png`: QR code of the Bitcoin address. It has no margin of its own; `styles.css` adds the white one it needs to be scannable
- `image/Signal.png`, `image/WeChat.png`: contact QR codes, white margin included. `Signal.png` encodes the link in `markdown/signal.md`, so regenerate it if that link changes
- `CNAME`: custom domain
- `.forgejo/workflows/generate-html.yml`: build and deploy workflow

### Generated (never edit by hand)
- `index.html`, `setup.html`, `bitcoin.html`, `artificial_sapience_research.html`

### Legacy
- `blog/01.html` to `blog/10.html` and `technological_approach.html` come from an earlier version of the site. The build no longer generates them and the current navigation doesn't link to them, but the workflow still deploys them, so their old URLs work. They keep the old text and navigation.

## Build

```bash
npm ci
npm run build
```

If Node.js isn't installed, build in a throwaway container, from the repo root:

```bash
podman run --rm -v "$PWD":/site -w /site docker.io/library/node:24 sh -c 'npm ci && npm run build'
```

`node_modules/` is git-ignored. The only dependency is `markdown-it`.

After building, check that `git diff` on the generated HTML shows only the intended changes, and commit that HTML together with its source.

## Deployment

Pushing to `main` runs the Forgejo Actions workflow when the push touches `markdown/**`, `generate-html.js`, `styles.css`, `image/**`, `CNAME`, `package.json`, `package-lock.json` or the workflow itself. It can also be started manually. The workflow:

1. Regenerates the HTML
2. Commits it back to `main` with `[skip ci]` if it differs from what was pushed, so pull before starting new work
3. Copies the site into `_site/` and deploys it to Codeberg Pages

The "Prepare Pages output" step lists the deployed files by name, and the commit step lists the generated ones. A new page must be added to both.

## Common Changes

### Add a unit
Create `markdown/units/NN.md` with the next number. The first line is the title, including the number, which the table of contents displays separately:

```markdown
# 13. Title of the unit

First paragraph...
```

The homepage and table of contents pick it up automatically. Each unit is linkable at `/#N` (for example `/#13`).

### Add a page
1. Create its markdown file
2. Add a generator function in `generate-html.js` (modelled on `generateSetupPage()`) and call it from `main()`
3. Add it to the navigation in `generateHeader()`
4. Add the HTML file to both lists in the workflow

### Change navigation or social links
Edit `generateHeader()` or `generateSocialLinks()` in `generate-html.js`, then rebuild: these appear on every generated page. Social links are grouped by purpose, in one continuous row: code (Codeberg, GitHub), then social and contact (Bluesky to WeChat), then support (Liberapay, Ko-fi, Bitcoin).

## Markdown Post-Processing

`markdownToHTML()` in `generate-html.js` applies these after rendering, without changing the words:

- `[1]` becomes a superscript footnote marker
- Bare `http(s)://` URLs become clickable
- `[Artificial Sapience Research]` links to that page (its square brackets are dropped)

Raw HTML such as `<u>text</u>` passes through.

## Design

- Black background (`#000000`), white headings, `#e0e0e0` body text, `#333` separators
- Content is at most 700px wide, or 600px on tablets and full width on the homepage on mobile (768px and below)
- Text links inherit the text colour and have a grey underline
- `styles.css` is the source of truth; some class names (`blog-post`, `tech-approach`) are older than the current structure
