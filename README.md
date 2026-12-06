# Yerbatyr Nursultan — Portfolio

A responsive, accessible, multilingual personal developer portfolio.

## Live site

[https://yerbatyr.ct.ws](https://yerbatyr.ct.ws) · Hosted on InfinityFree with HTTPS.

## Features

- One-page portfolio with sticky section navigation and active-section highlighting.
- Responsive Home, About, Education, Experience, Skills, Projects, Achievements, Beyond Coding, and Contact sections.
- English, Russian, Kazakh, and Simplified Chinese language options with saved preference.
- Simulated terminal with an explicit command allowlist; it does not execute operating-system commands.
- Letter Glitch and ASCII hero artwork, with reduced-motion support.
- Copy Email action and safe external profile and repository links.

## Technologies

- React 19, TypeScript 7, and Vite 8
- Tailwind CSS 4
- React Router 8 and i18next
- Vitest and Testing Library

Requires Node.js `^22.12.0 || >=24.0.0` and npm.

## Local development

```sh
npm install
npm run dev
```

## Checks and production build

```sh
npm test
npm run typecheck
npm run build
npm run preview
```

`npm run build` runs TypeScript checking before generating the static site in `dist/`.

## Static hosting

Upload the contents of `dist/` to the host's web root. `public/.htaccess` is copied into the build and configures Apache to serve existing assets directly and fall back to `index.html` for application paths.

## Privacy

Portfolio content uses owner-supplied information and audited project details. Unverified achievements and private identifiers are omitted. The terminal is simulated, and the contact page does not claim to send messages.

See `docs/` for implementation notes, testing records, and third-party notices.
