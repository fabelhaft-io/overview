# fabelhaft

The overview of the fabelhaft tools and apps: <https://fabelhaft-io.github.io/overview/>

No ads, ever. We will never include trackers, neither our own nor anyone else's. Open source tools link their code: read it,
or build it yourself.

### In your browser

Open the page and start, no account needed. Everything stays local: the text you paste and the files you open never leave
your browser.

| Tool                                                  | What it does                                                         |
| ----------------------------------------------------- | -------------------------------------------------------------------- |
| [deltastic](https://fabelhaft-io.github.io/deltastic/) | Compare two files - line by line, word by word, and by structure.    |
| [overthyme](https://fabelhaft-io.github.io/overthyme/) | Follow one record through hundreds of files and see every version.   |
| [colormage](https://fabelhaft-io.github.io/colormage/) | Generate colour palettes and find text colours readable on them.     |

More will follow soon.

## Development

The page is plain HTML and CSS in `site/` - no build, no scripts. To look at it locally:

```sh
npm install
npm run serve          # http://localhost:4174/
npm run lint           # Prettier
npm run test:e2e       # Playwright + axe (npx playwright install chromium once)
```

Every push to `main` deploys `site/` to GitHub Pages once the checks pass (`.github/workflows/ci.yml`).

## License

[Apache License 2.0](LICENSE)
