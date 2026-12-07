# Requirements baseline

## Project context

The site is a personal developer portfolio for Yerbatyr Nursultan. Its audience is recruiters, collaborators, classmates, and other visitors who want a concise account of the owner's profile, education, experience, skills, selected projects, interests, and contact routes. The current implementation is a single scrolling page. The agreed project scope excludes authentication, a message-sending form, unverified achievements, and public links to repositories held by the repository audit.

The requirements below distinguish **Current** behavior from **Planned** work. Priorities: **Must** is required for the assignment or safe operation; **Should** improves completeness; **Could** is optional. “Done” means supported by source and/or recorded automated evidence, not that every manual or hosted check passed.

## Goals, constraints, and risks

- **Visitor goals:** identify the owner and field of study; scan education, experience, skills, and selected projects; read in a preferred supported language; reach an email or professional profile; optionally explore the simulated terminal.
- **Project constraints:** use the existing React/Vite/TypeScript stack; publish only owner-supplied facts and projects cleared by the repository audit; omit private identifiers; keep the terminal simulated; support static hosting on the target Apache host; do not expose a non-functional message form as if it sends mail.
- **Scope exclusions:** authentication, server-side data storage, a backend contact form, and projects held by the repository audit are not part of the current implementation.
- **Risks:** translation text can be inaccurate despite matching keys; direct-route behavior depends on Apache configuration; external repository contents can change; education/experience details require owner confirmation; incomplete manual, second-person, and hosted checks can leave defects undiscovered.

## Functional requirements

| ID | Requirement | Priority | State | Acceptance criteria |
| --- | --- | --- | --- | --- |
| FR-01 | Present the portfolio as one page with Home, About, Education, Experience, Skills, Projects, Achievements, Beyond Coding, and Contact sections. | Must | Current — Done | Each section has a stable ID, appears once on `/`, and has a matching primary navigation link. |
| FR-02 | Let visitors move to a section with sticky tabs, hash links, active-section indication, and scroll progress. | Must | Current - source plus selected owner-reported browser checks; comprehensive host behavior pending | Selecting a tab navigates to its hash; scrolling updates active section and URL; progress follows page scroll. Owner reports desktop navigation/scroll/progress and deployed section-hash URLs working; all-hash refresh and browser/device coverage are not established. |
| FR-03 | Present essential portfolio content and only owner-supplied or repository-audited facts. | Must | Partial | Identity, KBTU/major/school, experience, skills, interests, audited projects, and contact details appear. Completed subjects, career plans, and verified achievements remain absent pending owner evidence. |
| FR-04 | Provide English, Russian, Kazakh, and Simplified Chinese UI text and let visitors switch language. | Must for EN/RU/KK; Should for ZH-CN | Current — Done for resource structure and switcher; language quality review pending | Locale resources have matching keys; selection updates UI and document language and is saved under `portfolio-language`. Full human translation review is still needed. |
| FR-05 | Offer a simulated terminal with a documented command allowlist, localized responses, and a helpful unknown-command response. | Should | Current — Done | Supported commands resolve through `src/data/terminal.ts`; unsupported or shell-like input returns the localized unknown response; no OS process or shell is invoked. |
| FR-06 | Provide a copy-email action with success and failure feedback. | Should | Current — Done | Clipboard success is announced; unavailable/rejected clipboard access produces an error message while the mailto link remains available. Automated tests mock the Clipboard API. |
| FR-07 | Show project cards only for projects approved by `docs/projects/repository-audit.md`, with factual descriptions, technologies, and safe repository links. | Must | Current — Done for the two approved cards | The only cards link to the room checker and the PostgreSQL API assignment; each link opens safely. No held repository is shown. External destinations can change after audit. |
| FR-08 | Present education with KBTU, major, study period, and previous school. | Must | Current — Done in source | Those four fields are rendered from `src/data/portfolio.ts` and localized where applicable. Their personal facts originate from supplied project content and should be owner-confirmed before submission. |
| FR-09 | Provide a truthful achievements and interests section. | Must | Partial | Interests are shown; the achievements section explicitly says no results or awards are listed. Add achievements only after source evidence is supplied. |
| FR-10 | Support direct access to the one-page section by hash and static-host fallback for app paths. | Must | Current - configured; limited public verification reported | `/#section` loads the page at a section; `.htaccess` preserves files/directories and rewrites other requests to `index.html`. Owner reports the deployed HTTPS root and section-hash URLs open; exhaustive direct-refresh/host routing checks are not evidenced. |

## Non-functional requirements

| ID | Requirement | Priority | State | Acceptance criteria |
| --- | --- | --- | --- | --- |
| NFR-01 | Responsiveness | Must | Partial — responsive rules and limited screenshot evidence exist; full viewport review pending | Content remains usable without horizontal overflow on phone, tablet, and desktop widths. Automated DOM tests do not prove layout at physical viewport sizes. |
| NFR-02 | Usability | Must | Partial | Navigation and section labels are understandable, language selection is reachable, and terminal help explains available commands. A real user usability session has not been recorded. |
| NFR-03 | Accessibility | Must | Partial | Use semantic sections/headings, keyboard-accessible controls, visible focus styles, skip navigation, labels, and reduced-motion behavior. Automated checks exist; full screen-reader and manual keyboard review is pending. |
| NFR-04 | Privacy | Must | Partial | Omit GPA, phone, home address, student IDs, private documents, unverified awards, and unsafe/uncleared repositories. Public email and professional profiles are intentional; owner must confirm these remain publishable. |
| NFR-05 | Security | Must | Partial | No secrets or credentials in public content; no real shell execution; external links use safe `rel`; dependencies are audited. Current app secret scan and live deployment security review are not evidenced by the latest 72-test result. |
| NFR-06 | Performance and motion | Should | Partial | Keep the app static-hostable, avoid unnecessary runtime services, and honor `prefers-reduced-motion`. Automated reduced-motion behavior is covered; no frame-rate, network, or real-device performance profile is recorded. |
| NFR-07 | Maintainability | Must | Current — Done for structure; broader review pending | Keep typed portfolio data separate from page components, shared UI in components, translations in locale JSON, and UML/requirements in editable source. Build and typecheck pass in the latest confirmed results. |
| NFR-08 | Localization and encoding | Must | Partial | English, Russian, Kazakh, and Simplified Chinese resources use matching keys and UTF-8; the document `lang` changes with locale. Owner reports all four locally; deployed screenshots show Russian, Kazakh, and Chinese navigation/content. English hosted rendering, complete persistence, native-language review, and full glyph coverage remain unverified. |
| NFR-09 | Static deployment | Must | Partial - deployment and HTTPS access reported; broader host checks incomplete | Vite output and `.htaccess` are deployed according to owner confirmation; HTTPS opens. Owner evidence includes Home/section-hash access, Projects/Contact rendering, three locale screenshots, and limited mobile visuals. Full asset, refresh, locale, and device/browser coverage remains open. |

## Sources and limits

- Assignment requirements: the supplied `Lesson #14 - Software Engineering - TSIS #01.pdf`, especially T1–T8, required website content, submission package, and definition of done.
- Design and scope: [portfolio design specification](../superpowers/specs/2026-12-06-yerbatyr-portfolio-design.md) and [implementation plan](../superpowers/plans/2026-12-06-yerbatyr-portfolio.md).
- Implementation facts: [router](../../src/App.tsx), [layout](../../src/layouts/SiteLayout.tsx), [one-page composition](../../src/pages/PortfolioPage.tsx), [portfolio data](../../src/data/portfolio.ts), [terminal allowlist](../../src/data/terminal.ts), [translations](../../src/i18n/), and [Apache fallback](../../public/.htaccess).
- Project claim boundaries: [repository audit](../projects/repository-audit.md).
- Acceptance criteria: [user stories](user-stories.md); planned work and evidence status: [two-iteration backlog](../planning/backlog.md).

The assignment asks for the previous school, completed subjects or selected learning portfolio, interests, achievements, extracurricular activities, and future plans. The current site has the school and interests, but does not document completed subjects, extracurricular activities separately, future plans, or verified achievements. These are information gaps, not permission to invent content.
