# fabelhaft

The overview of the fabelhaft tools - small tools for data files that run in your browser, so your files never
leave it: <https://fabelhaft-io.github.io/overview/>

| Tool                                                  | What it does                                                         |
| ----------------------------------------------------- | -------------------------------------------------------------------- |
| [deltastic](https://fabelhaft-io.github.io/deltastic/) | Compare two files - line by line, word by word, and by structure.    |
| [overthyme](https://fabelhaft-io.github.io/overthyme/) | Follow one record through hundreds of files and see every version.   |

More tools are on the way.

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
