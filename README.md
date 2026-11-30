# Lunch Brothers
Lunch Brothers was a hackathon project I worked on in 2017 as the company I worked at was in the process of being acquired, and my team was in a holding pattern.

My primary goal was to learn React basics and to interact with AWS for the first time, specifically with AWS Lambda.

The use of the site was to generate food-based puns from a band name, provided by user input. When the user submitted a band name, the site would make a call to AWS Lambda, which had a small database of foods/food-related terms, and a very basic pun generation algorithm, and would return one (or maybe even multiple) matches. 

The pun generation looked for two possible kinds of puns:
1. **Homophonic (aka, Rhyming) puns** - where a word from the band name mapped to its rhymes, and then the rhymes were cross-referenced with the food database to find matches, e.g. "Punch Brothers" becoming "Lunch Brothers"
2. **Compound (aka, Before-and-after) puns** - where a word from the band name was part of a food-related term that was then inserted before or after, e.g. "Arcade Fire" becoming "Arcade Fire-Roasted Salsa"

This idea was based on a road trip game my friends and I played while returning from a bachelor party weekend. It was a fun little project that I sometimes think about re-animating. 

## Development

```sh
npm install
npm run dev
```

The app uses Vite, React, MUI, and Vitest.

## Food database

The source of truth is [`src/puns/foods.json`](src/puns/foods.json). 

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

The Vite build targets `/` for the `lunchbrothers.github.io` user/organization Pages site. A project-site deployment under `/lunchbrothers/` would require setting `base: '/lunchbrothers/'` again.

## GitHub Pages

The repository includes `.github/workflows/deploy.yml`. Enable GitHub Pages with **GitHub Actions** in the `lunchbrothers/lunchbrothers.github.io` repository settings. Pushing to `master` runs tests, builds the app, and deploys `dist/`.

For manual deployment:

```sh
npm run deploy
```
