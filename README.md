# Color Picker

A small Angular app to pick a color, preview it and copy its HEX code.

**Live demo:** https://anuragduttaind.github.io/color-picker/

<p align="center">
  <img src="images/screenshot.png" alt="Color picker showing a teal preview and its HEX code" width="480">
</p>
## Overview

The user picks a color with the browser's color input. The app shows the color in a preview box, shows its HEX code and can copy the code to the clipboard. The app is deployed to GitHub Pages with GitHub Actions.

## Features

- Native color input bound to an Angular signal.
- Live preview box and HEX code display.
- "Copy Color" button that uses the Clipboard API.
- Automatic deployment to GitHub Pages on every push to `main`.
- Unit tests with Vitest.

## Run locally

Requirements: Node.js 22.22 or later.

```bash
git clone https://github.com/anuragduttaind/color-picker.git
cd color-picker
npm ci
npm start      # http://localhost:4200
npm test       # unit tests (Vitest)
npm run build  # production build in dist/
```

## Deployment

The workflow in `.github/workflows/deploy.yml` builds the app with `--base-href /color-picker/` and publishes `dist/Colorpicker-App/browser` to GitHub Pages.

## Tech stack

Angular 22 (standalone components, signals), TypeScript, CSS, Vitest, GitHub Actions, GitHub Pages.

## Project structure

```
.
├── src/
│   ├── index.html
│   ├── main.ts
│   └── app/
│       ├── app.ts        # color state and copy logic
│       ├── app.html      # color input, preview and button
│       ├── app.css
│       └── app.spec.ts   # unit tests
├── public/favicon.ico
├── images/screenshot.png
├── .github/workflows/deploy.yml
├── angular.json
└── package.json
```

## License

MIT
