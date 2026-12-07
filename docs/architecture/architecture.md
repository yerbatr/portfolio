# Application architecture

Related design sources: [sitemap](../design/sitemap.md), [low-fidelity wireframes](../design/wireframes.md), [requirements](../requirements/requirements.md), and [traceability matrix](../testing/traceability-matrix.md). Editable UML sources: [use case](../uml/use-case-diagram.puml), [component](../uml/component-diagram.puml), and [language-selection sequence](../uml/sequence-diagram.puml).

## Runtime structure

The application is a client-rendered React 19 + TypeScript app built by Vite 8. `src/main.tsx` loads the i18next and CSS setup, then mounts `App` inside React StrictMode. Tailwind CSS 4 is integrated through its Vite plugin. There is no application server or database.

`src/App.tsx` configures `BrowserRouter`. `/` renders `SiteLayout` and `PortfolioPage`; the eight legacy clean section paths redirect to `/#section-id`, and unmatched paths render `NotFoundPage`. `SiteLayout` supplies the header, language selector, one-page navigation, main landmark, and footer. On the root route, `SectionNavigation` renders nine sticky hash links, tracks the visible section, synchronizes the URL hash, and updates a scroll progress bar.

`PortfolioPage` composes the nine section components in order. Shared presentation and interaction elements live in `src/components/`; individual section components live under `src/pages/`. Section content is represented by `src/data/portfolio.ts`, while exact language-independent tagline/footer copy is kept in `src/data/siteCopy.ts`.

## Localization and storage

`src/i18n/index.ts` imports four JSON resource trees: `en`, `ru`, `kk`, and `zh-CN`. `react-i18next` supplies localized labels and messages. `LanguageSwitcher` changes the active language, writes the selected locale code to `localStorage` at key `portfolio-language`, and the layout updates `document.documentElement.lang`. `getInitialLocale` selects a saved supported code or defaults to English. The app stores no contact credentials or other sensitive details in browser storage.

## Interactions

- `InteractiveTerminal` resolves input through the fixed allowlist in `src/data/terminal.ts` and builds responses from portfolio data/translations. It has no shell, process, or filesystem execution path.
- `CopyEmailButton` calls the browser Clipboard API and renders localized success/failure state; it does not submit contact data to a server.
- `LetterGlitch` is confined to the Home hero and uses the adapted upstream component in `src/components/vendor/LetterGlitch.tsx`; motion preference is handled by the shared reduced-motion hook and component behavior.
- `AmbientAsciiBackground` is mounted within the post-Hero portfolio content layer, not inside Hero.

## Static hosting

`npm run build` runs TypeScript checking and creates `dist/`. Vite copies `public/` assets, including `.htaccess` and local technology icons, to the output. On Apache, `public/.htaccess` serves existing files/directories directly and falls back to `index.html` for app paths. This is the configured static-hosting design. The owner reports deployment at `https://yerbatyr.ct.ws/` and that HTTPS opens. Current host evidence is limited to supplied section, locale, and mobile screenshots/confirmations; exhaustive asset, refresh, and device checks are not recorded.

## Design decisions and trade-offs

1. **One-page sections with hashes rather than separate section pages.** This keeps the portfolio navigable as a continuous story and gives shareable section anchors. The trade-off is that clean section paths are redirects and scroll/hash synchronization must work correctly.
2. **Static Vite output and an Apache fallback.** This avoids an application server and fits the target shared host. The trade-off is dependence on host rewrite support; configuration and local build tests do not prove live-host behavior.
3. **Locale JSON plus shared typed data.** This separates language-specific copy from reusable content and keeps invariants like the tagline outside translations. The trade-off is that matching keys cannot detect unnatural translation or incorrect facts; human review remains necessary.
4. **A simulated command allowlist.** This creates a terminal-like interface without granting command execution. It limits terminal behavior to predefined portfolio responses, by design.

## Main source map

| Concern | Source |
| --- | --- |
| Entry point / router | `src/main.tsx`, `src/App.tsx` |
| Shared layout and navigation | `src/layouts/SiteLayout.tsx`, `src/components/Navbar.tsx`, `src/components/SectionNavigation.tsx`, `src/components/Footer.tsx` |
| Section composition / content | `src/pages/PortfolioPage.tsx`, `src/pages/*Page.tsx`, `src/data/portfolio.ts`, `src/data/siteCopy.ts` |
| Translations | `src/i18n/index.ts`, `src/i18n/locales/*.json` |
| Terminal | `src/components/InteractiveTerminal.tsx`, `src/data/terminal.ts` |
| Static hosting | `vite.config.ts`, `public/.htaccess` |
