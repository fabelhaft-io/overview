# CLAUDE.md

The overview page of the fabelhaft tools (`fabelhaft-io/overview`), served by GitHub Pages at
<https://fabelhaft-io.github.io/overview/>. The tools' footers link here ("More from fabelhaft").

- **Plain static files** in `site/`: `index.html` (the tools), `imprint.html`, `privacy.html`, `styles.css`,
  `favicon.svg`. No build step, no framework, **no scripts**: the CSP meta tag in every page
  (`default-src 'none'; style-src 'self'; img-src 'self'; ...`) forbids them, and the privacy policy says so - a
  script, a font or anything from another site needs both changed.
- **Categories**: the lead under the name speaks for every tool and app ("Tools and apps, made with care ...");
  a promise that holds only for some - "... never leave your browser" - belongs to their category. Each
  category is a `<section class="category">` with a heading, one line on what holds for all of its tools, and its
  own `<ul class="tools">` grid. Today there is one, "In your browser"; a different kind (a desktop or mobile app, a
  larger application with a server, ...) gets a new section with its own line - never under "In your browser".
- **The promise** (`.promise`, under the lead; also in `README.md`) holds for every tool and app: no ads, ever; we
  never include trackers, neither our own nor third-party ones. Say what we do ("we will never include"), not "no
  trackers": what a platform such as Android collects itself is not ours to promise. **Not every tool will be open
  source** - never say that all are; an open source one links its code in its box. A tool that can't keep the
  promise doesn't go here.
- **The browser tools** stay local: no pasted text and no opened file ever leaves the browser. That promise is the line
  of "In your browser" - check it before adding a tool there (`connect-src 'none'`).
- **Look**: minimal on purpose - plain text on the tools' greys, a thin outline around each tool. No gradients, glows,
  shadows or fills; the marks are the only colour, the support link the only pill.
- **Tools**: one box, `<li class="tool <name>">`, per tool, in a grid of three columns (two below 64rem, one below
  40rem): its mark (the tool's favicon, inlined), name, text, and a line with its formats (file or colour formats)
  and "Source on GitHub" (open source tools only). The name takes the tool's `--tool-text` (its 4.5:1 text shade,
  light and dark) under the pointer - take it from the tool's `styles.css`, not a new one. The heading link covers
  the whole entry (`.tool-link::after`); "Source on GitHub" sits above it.
- **"More will follow soon."** (`.upcoming`) is always the last box: new tools go above it. It fills what is left of its
  row, or a row of its own when the tools fill theirs.
- **Support link** at the top right of `index.html`: a flat grey "☕ Support" pill, a little darker (in dark mode
  lighter) under the pointer (Ko-fi, `https://ko-fi.com/lucasbrandenburg`, new tab). A plain link - no Ko-fi widget (a
  script). The privacy policy names Ko-fi under "Links".
- Light / dark follows the system (`prefers-color-scheme`), no switch: a switch would need a script and storage.
- **Imprint and privacy policy** (English and German, the German version applies): the operator is the same as the
  tools' official builds (`Operator.tsx` there). Keep the privacy policy in step with what the page does.
- **Checks**: `npm run lint` (Prettier), `npm run test:e2e` (Playwright + axe in light and dark, served by
  `scripts/serve.mjs` on port 4174). CI runs both and deploys `site/` to Pages on every push to `main`; actions are
  pinned to commits (Dependabot proposes updates).
- Commits go to `main`; push only when the user says so - a push to `main` publishes.
