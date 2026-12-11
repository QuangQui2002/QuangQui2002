# Profile art

Code that draws every picture on my GitHub profile.

```bash
npm install
npm run build             # redraw everything into ../assets
node build.mjs passbee    # redraw one poster
```

- `posters/` has one file per picture. Change the words, colors or timing there, then rebuild.
- `lib.mjs` holds the palette and the text helper. Text is turned into outlines, because GitHub doesn't load web fonts inside images. So edit the poster files, not the SVGs.
- `activity.json` is refreshed every Monday by `.github/workflows/activity.yml`, which also redraws `activity.svg`.

Fonts: Dela Gothic One and Be Vietnam Pro, both under the SIL Open Font License (see `fonts/`).
