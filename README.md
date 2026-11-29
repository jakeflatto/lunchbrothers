# Lunch Brothers

Lunch Brothers turns a band name into food wordplay using two pun styles:

- **Homophonic:** replaces singular or plural band-name words with Datamuse rhymes that match the bundled food database.
- **Compound:** combines a multiword food phrase with a matching first or final band-name word.

## Development

```sh
npm install
npm run dev
```

The app uses Vite, React, MUI, and Vitest.

## Food database

The source of truth is [`src/puns/foods.json`](src/puns/foods.json). It contains the bundled, deduplicated, categorized food terms used by the app. Edit JSON entries directly so contributors do not need to maintain a separate CSV build step.

The app does not call an AWS Lambda or third-party database for compound matches. Datamuse is queried live for homophonic rhyme matches, so rhyme results require network access.

## Tests

```sh
npm test
npm run test:watch
```

## Production build

```sh
npm run build
npm run preview
```

The Vite build targets `/lunchbrothers/` for a GitHub Pages project site.

## GitHub Pages

The repository includes `.github/workflows/deploy.yml`. Enable GitHub Pages with **GitHub Actions** in repository settings. Pushing to `master` runs tests, builds the app, and deploys `dist/`.

For manual deployment:

```sh
npm run deploy
```
