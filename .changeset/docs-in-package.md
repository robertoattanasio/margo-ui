---
"margo-ui": patch
---

The docs ship in the package and can be imported: `margo-ui/README.md`, `margo-ui/docs/*`, `margo-ui/package.json`. The pages of the components and decorators moved out of `docs/components/` and `docs/decorators/` into `docs/`, one file each: `docs/button.md`. Every table of props says whether the prop is required and what it defaults to, and every page was checked against the code: the look of each state, the data attributes, the custom properties and the stylesheets each one imports. The docs moved to [dev.robertoattanasio.com/en/margo-ui](https://dev.robertoattanasio.com/en/margo-ui).
