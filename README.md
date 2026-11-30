# Arvind ENT Hospitals

A responsive, static hospital website built with **Angular 20** (standalone components, signals, zoneless change detection) and **Bootstrap 5** + custom CSS. There is no backend: all content comes from [`src/assets/data/hospital.json`](src/assets/data/hospital.json).

## Getting started

Requires Node.js `^20.19` or `^22.12`.

```bash
npm install
npm start          # http://localhost:4200
npm test           # unit tests (Jest)
npm run test:coverage
npm run build      # production build -> dist/angular-test/browser
```

## Project structure

```
src/
├── app/
│   ├── core/
│   │   ├── constants/navigation.ts         # Nav links shared by header & footer
│   │   ├── models/hospital.model.ts        # Typed interfaces for the JSON data
│   │   └── services/hospital-data.service.ts  # Loads hospital.json (signal-based)
│   ├── layout/
│   │   ├── header/                         # HeaderComponent (sticky navbar, mobile menu, scroll spy)
│   │   └── footer/                         # FooterComponent (quick links, contact, copyright)
│   ├── features/home/
│   │   ├── home.component.*                # Lazy-loaded Home page
│   │   └── sections/                       # hero, about, services, doctors, contact
│   ├── app.config.ts                       # Router (anchor scrolling) + HttpClient
│   └── app.routes.ts
├── assets/
│   ├── data/hospital.json                  # All site content
│   └── images/                             # Hero & about images
├── testing/hospital-data.mock.ts         # Shared test fixture
├── styles/_bootstrap.scss                  # Bootstrap modules used by the site
└── styles.scss                             # Theme tokens & shared styles
```

## Editing content

Update [`src/assets/data/hospital.json`](src/assets/data/hospital.json) to change the hero text, about section, services, doctors or contact details. No code changes are needed.

## Deploying to GitHub Pages

The site is served from `https://<user>.github.io/angular-test/`.

- **Automatic:** [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys on every push to `main`. Enable it once under **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- **Manual build:** `npm run build:gh-pages` builds with `base-href /angular-test/` and adds `404.html` (SPA fallback) and `.nojekyll` to `dist/angular-test/browser`.

If the repository is renamed, update `baseHref` in the `github-pages` configuration in [`angular.json`](angular.json).
