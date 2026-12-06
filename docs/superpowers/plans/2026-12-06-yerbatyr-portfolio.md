# Yerbatyr Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and prepare a truthful, accessible, multilingual React portfolio and its TSIS #01 evidence package for static deployment.

**Architecture:** A client-rendered React SPA uses `BrowserRouter` with nine independent routes, shared layout/components, translated locale data, and structured personal/project data. Vite produces static assets; InfinityFree receives the built output plus an Apache fallback for direct route requests.

**Tech Stack:** React, Vite, TypeScript, Tailwind CSS, React Router, i18next/react-i18next, Lucide React; add only test tooling needed for useful automated checks after package compatibility review.

**Spec:** `docs/superpowers/specs/2026-12-06-yerbatyr-portfolio-design.md`

## Global Constraints

- Exactly four languages: English (default), Russian, Kazakh, Simplified Chinese.
- Routes: `/`, `/about`, `/education`, `/experience`, `/skills`, `/projects`, `/achievements`, `/beyond-coding`, `/contact`.
- Do not invent personal information, projects, achievements, test results, AI exchanges, reviews, or deployment status.
- Never execute OS commands from the simulated terminal; supported commands are `help`, `whoami`, `about`, `skills`, `projects`, `education`, `contact`, `clear`.
- Do not add a non-functional contact form, credentials, private identifiers, or unnecessary dependencies.
- Use PlantUML for UML; do not use Mermaid.
- Respect `prefers-reduced-motion`, semantic HTML, visible focus, safe external links, and static InfinityFree hosting.
- Keep language preference in local storage only; store no sensitive personal data.

## Review Focus

1. **A translation key is missing in one locale:** automated parity check must fail and identify the locale/key before release.
2. **A visitor refreshes a nested route or opens it directly:** local/static preview and hosted checks must render the same route with assets loading.
3. **Terminal receives unknown or shell-looking input:** output stays helpful and inert; no command is executed.
4. **Clipboard API is unavailable or rejects:** Copy Email reports a translated failure and leaves the address selectable.
5. **Reduced-motion preference is enabled:** animation is removed or substantially reduced without hiding content or disabling navigation.

---

## Planned file structure

- `src/main.tsx`, `src/App.tsx`: application entry and router.
- `src/layouts/SiteLayout.tsx`: shared header, footer, main landmark, and Back to Top.
- `src/components/`: navigation, language switcher, terminal, project card, timeline, skill category, and Letter Glitch components.
- `src/pages/`: one page per required route plus a translated not-found page.
- `src/data/`: verified profile, education, experience, skills, project, and contact data.
- `src/i18n/index.ts`, `src/i18n/locales/{en,ru,kk,zh-CN}.json`: configuration and matching translations.
- `src/styles/`: global tokens and motion rules.
- `tests/` or colocated `*.test.ts(x)`: unit/component tests and translation parity checks.
- `public/.htaccess` or deployment-root `.htaccess`: verified fallback appropriate to the produced InfinityFree upload layout.
- `docs/requirements/`, `docs/design/`, `docs/testing/`, `docs/uml/`, `docs/ai-evidence/`, `docs/deployment/`: assignment evidence and operational notes.

## Task 1: Establish the Vite application foundation

**Files:** Create the Vite/TypeScript/Tailwind configuration and `src/main.tsx`, `src/App.tsx`, `src/styles/*`; update `README.md` and `AGENTS.md` after preserving current contents. Add only reviewed dependencies.

**Interfaces:** `App` owns `BrowserRouter`; later page modules are route elements, and `SiteLayout` wraps all ordinary routes.

- [x] Inspect existing tracked/untracked files and package state immediately before edits; retain existing AGENTS instructions.
- [x] Create the React/Vite/TypeScript foundation and install compatible required libraries only.
- [x] Add a minimal route-render smoke test and run it to confirm the empty route shell fails before page creation, then passes after setup.
- [x] Run the production build and TypeScript check; record actual output.

## Task 2: Add route shell, shared layout, and localization

**Files:** `src/App.tsx`, `src/layouts/SiteLayout.tsx`, `src/components/{Navbar,MobileNavigation,Footer,LanguageSwitcher,BackToTop}.tsx`, `src/i18n/*`, `src/pages/NotFoundPage.tsx`, locale JSON files, related tests.

**Interfaces:** `SiteLayout` renders shared site chrome and an outlet; route paths are the nine exact paths listed above; `LanguageSwitcher` changes i18next language and persists its locale code.

- [x] Write tests for all route labels, language change/persistence, and not-found language state; run to confirm failure.
- [x] Implement BrowserRouter routes and responsive shared navigation with keyboard-operable controls and visible focus.
- [x] Implement four locale files with identical key sets, correct `lang` metadata, translated navigation/buttons/metadata/errors, and localStorage persistence.
- [x] Add translation parity and default-language tests; run the focused suite.
- [x] Verify all nine route elements render through the router test harness.

## Task 3: Build the home hero and inert terminal

**Files:** `src/pages/HomePage.tsx`, `src/components/{InteractiveTerminal,LetterGlitch}.tsx`, `src/data/terminal.ts`, home/terminal locale keys, tests.

**Interfaces:** `runTerminalCommand(command: string, locale: SupportedLocale): TerminalResult` returns translated output based only on verified profile data. `clear` returns an empty history; unknown commands return a translated hint.

- [ ] Test each supported command in all four locales, unknown input, `clear`, and shell-looking strings; establish failing tests first.
- [ ] Implement command dispatch using an explicit allowlist and real site data; never call process, shell, filesystem, or OS APIs.
- [ ] Add accessible terminal input/output, mobile layout, and translated labels.
- [ ] Add original hero-only Letter Glitch and restrained typing/reveal motion with a reduced-motion behavior test.
- [ ] Verify keyboard operation and content visibility with reduced motion enabled.

## Task 4: Implement content pages from verified data

**Files:** `src/pages/{About,Education,Experience,Skills,Projects,Achievements,BeyondCoding,Contact}Page.tsx`, `src/components/{ProjectCard,Timeline,SkillCategory}.tsx`, `src/data/*`, related locale data/tests.

**Interfaces:** Page components read typed data modules and translation keys; project cards accept verified name, concise description, technology tags, and safe repository URLs.

- [ ] Add tests for expected routes/content, project URL allowlist/safe target attributes, withheld unverified achievements, and no unsupported skill ratings.
- [ ] Add only supplied identity, education, roles, skills, hobbies, contact links, and verified project facts.
- [ ] Describe the room checker from inspected source; describe machine-learning coursework without claiming model performance; leave Campus Marketplace out until README/source discrepancy is resolved; do not invent GitLab project details.
- [ ] Keep the four achievement candidates unpublished until exact names/stages/years are confirmed.
- [ ] Implement responsive page layouts, meaningful headings, metadata, and translated content across all locales.
- [ ] Implement Copy Email with success/failure feedback and a selectable address fallback; test clipboard success and rejection.
- [ ] Check all routes for empty untranslated strings and correct document language/title.

## Task 5: Create requirements, design, and UML documentation

**Files:** `README.md`, `AGENTS.md`, `docs/requirements/*`, `docs/design/*`, `docs/uml/{use-case-diagram,component-diagram,sequence-diagram}.puml`, `docs/privacy/*`.

- [ ] Document functional/non-functional requirements, user stories with Given/When/Then acceptance criteria, and a backlog spanning at least two iterations.
- [ ] Document the sitemap, desktop/mobile wireframes, architecture, design trade-offs, privacy/ethics review, and hosting limitations.
- [ ] Create three PlantUML sources matching the implemented user flows and component structure.
- [ ] Review all published content against the supplied specification and remove any unverifiable claim or private identifier.

## Task 6: Execute quality checks and maintain traceability/evidence

**Files:** `docs/testing/{test-plan,traceability-matrix,manual-results,defects}.md`, `docs/ai-evidence/*`, test source files.

- [ ] Create at least 12 named test cases mapped to each acceptance criterion before executing them.
- [ ] Automate suitable cases: routes, language persistence/key parity, terminal allowlist/locales, clipboard feedback, link safety, static asset references, and build/type checks.
- [ ] Perform and record manual viewport, keyboard/focus, reduced-motion, browser, broken-link, and InfinityFree-route checks; distinguish automated from manual results.
- [ ] Request a second person to perform manual user review and record their actual feedback; leave pending until they participate.
- [ ] Preserve at least six meaningful AI exchanges covering planning, implementation, testing, debugging, refactoring, and review. Record exact prompts/responses and tool/model/date when visible; do not manufacture earlier exchanges.
- [ ] Conduct agentic code review against requirements, security, accessibility, and maintainability; verify findings and record accepted, corrected, and rejected suggestions with evidence.
- [ ] Run all verification commands and update traceability only with actual results.

## Task 7: Prepare the static release and deployment evidence

**Files:** `vite.config.ts`, `.htaccess` deployment artifact, `docs/deployment/*`, `docs/ai-evidence/*`, `docs/reflection.md`, `04_Demo.txt` template.

- [ ] Build locally and inspect output paths/base paths before uploading instructions are finalized.
- [ ] Configure a minimal rewrite fallback for `BrowserRouter`, preserve existing assets/files, and validate locally that assets are not rewritten to `index.html`.
- [ ] Document local build, upload of `dist` contents to `htdocs`, HTTPS enablement, direct-route refresh checks, and known hosting limitations.
- [ ] Prepare required submission package checklist: `01_Report.pdf`, source/repository link, `03_AI_Evidence.pdf`, `04_Demo.txt`, and a 400–600 word reflection; keep missing launch evidence explicitly pending.
- [ ] Only report launch complete after a supplied public HTTPS URL is checked for all routes, languages, assets, and mobile behavior.

## Traceability test inventory

At minimum, identify and map these cases before execution:

1. Home navigation to each required route.
2. Direct load and refresh for all nine paths.
3. Language switch to Russian on a nested route and persistence after refresh.
4. Kazakh navigation/content and document language.
5. Simplified Chinese navigation/content and document language.
6. Translation key parity for all four locales.
7. Terminal outputs for all eight supported commands in all locales.
8. Unknown and shell-looking terminal input remains inert and helpful.
9. Copy Email succeeds where clipboard is available.
10. Copy Email failure fallback remains selectable and translated.
11. External links use safe target/rel behavior and only expected domains.
12. Mobile navigation keyboard and touch operation at narrow viewport.
13. Desktop/mobile layout has no horizontal overflow.
14. Keyboard tab order, visible focus, headings, and accessible names.
15. Reduced-motion preference limits animation without hiding content.
16. Static assets resolve and missing links/assets are reported.
17. Production build and TypeScript checks complete successfully.
18. InfinityFree HTTPS deep route refresh, language switch, asset load, and mobile layout after actual deployment.
19. Unsupported or missing saved locale falls back to English; a supported saved locale is restored.

## Plan review checklist

- Coverage includes every route, four locales, terminal, contact, reduced motion, tests, documentation, AI evidence, static hosting, and deployment conditions.
- Unverified achievements, course details, plans, ambiguous project content, and unavailable GitLab project facts are explicit content gates.
- Tests are mapped before reporting results; deployment and second-person review are not represented as completed.
- No stage modifies files until the user approves this plan.
