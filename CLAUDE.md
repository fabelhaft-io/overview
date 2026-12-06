# CLAUDE.md

The overview page of the fabelhaft tools (`fabelhaft-io/overview`), served by GitHub Pages at
<https://fabelhaft-io.github.io/overview/>. The tools' footers link here ("More from fabelhaft").

- **Plain static files** in `site/`: `index.html` (the cards), `imprint.html`, `privacy.html`, `styles.css`,
  `favicon.svg`. No build step, no framework, **no scripts**: the CSP meta tag in every page
  (`default-src 'none'; style-src 'self'; img-src 'self'; ...`) forbids them, and the privacy policy says so - a
  script, a font or anything from another site needs both changed.
- **Categories**: the lead under the name speaks for every tool and app ("Tools and apps, made with care ...");
  a promise that holds only for some - "your files never leave your browser" - belongs to their category. Each
  category is a `<section class="category">` with a heading, one line on what holds for all of its tools, and its
  own `<ul class="tools">` grid. Today there is one, "In your browser"; a different kind (a desktop or mobile app, a
  larger application with a server, ...) gets a new section with its own line - never under "In your browser".
- **Cards**: one `<li class="tool <name>">` per tool, in a grid of three columns (two below 64rem, one below 40rem).
  Each card's colours come from the tool itself (`--tool`, `--from` / `--to` = its wordmark gradient, `--tool-text`
  = its 4.5:1 text shade, light and dark) - take them from the tool's `styles.css`, not new ones. The mark is the
  tool's favicon, inlined. The heading link covers the whole card (`.tool-link::after`); "Source on GitHub" sits
  above it. The dashed "More on the way" card keeps the third column filled - replace it with the next tool.
- **Support link** at the top right of `index.html`: the same "☕ Support" pill as in the tools' header (Ko-fi,
  `https://ko-fi.com/lucasbrandenburg`, new tab; on a phone just the cup), a plain link - no Ko-fi widget (a
  script). The privacy policy names Ko-fi under "Links".
- Light / dark follows the system (`prefers-color-scheme`), no switch: a switch would need a script and storage.
- **Imprint and privacy policy** (English and German, the German version applies): the operator is the same as the
  tools' official builds (`Operator.tsx` there). Keep the privacy policy in step with what the page does.
- **Checks**: `npm run lint` (Prettier), `npm run test:e2e` (Playwright + axe in light and dark, served by
  `scripts/serve.mjs` on port 4174). CI runs both and deploys `site/` to Pages on every push to `main`; actions are
  pinned to commits (Dependabot proposes updates).
- Commits go to `main`; push only when the user says so - a push to `main` publishes.
