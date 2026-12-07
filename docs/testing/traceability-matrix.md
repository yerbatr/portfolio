# Requirements traceability matrix

This matrix reflects the current one-page implementation. Finalization verification on 2026-12-07: `npm test` passed 72/72 tests across 10 files, `npm run typecheck` passed, `npm run build` passed, and `git diff --check` passed. Automated DOM tests are not manual device review. The owner now reports deployment at `https://yerbatyr.ct.ws/`. Evidence supports a limited set of live-host observations; it does not establish exhaustive host, asset, refresh, accessibility, or browser/device coverage.

Stage 2–3 logs describe their historical route-oriented implementation and local clean-path preview checks. They are historical records, not current live-host results. Current navigation is one page with section hashes.

Reference documents: [requirements](../requirements/requirements.md), [user stories](../requirements/user-stories.md), [backlog](../planning/backlog.md), [second-person checklist](second-person-review-checklist.md), and [quality review](stage-4-quality-review.md).

## Requirements and acceptance criteria

| Requirement | User story / acceptance criteria | Test evidence | Actual result / limits |
| --- | --- | --- | --- |
| FR-01 — nine one-page sections | US-01; AC-01 | `tests/portfolioPages.test.tsx`, `tests/AppRoutes.test.tsx` | Automated coverage; suite included in latest 72/72 pass. |
| FR-02 — sticky hash navigation, active section, progress | US-01/US-08; AC-02, AC-21 | `tests/AppRoutes.test.tsx`; OWN-01/OWN-04 | Automated hash/link checks passed previously. Owner reports desktop active-tab/hash, scrolling/progress indicator, and direct hash/refresh/Back/Forward behavior passed locally. |
| FR-03 — truthful profile and complete required facts | US-03; AC-07–AC-09 | `tests/portfolioPages.test.tsx`; content review | Displayed current facts are covered. Completed subjects, future plans, and separate extracurricular evidence are missing; requirement remains Partial. |
| FR-04 — four locales and persistence | US-02; AC-04–AC-06 | Automated tests; OWN-03; REV-02 | Key parity/storage are automated; owner reports all four locales, glyph rendering, and persistence after refresh passed locally. Reviewer reported overall “all passes”, but locale-specific observations were not separately provided. Hosted rendering remains pending. |
| FR-05 — safe simulated terminal | US-05; AC-13–AC-15 | `tests/terminal.test.ts`, `tests/terminalUi.test.tsx`; OWN-05; REV-03 | Automated allowlist/unknown-input checks passed previously; owner reports supported-command interactions and unsafe-input rejection. `experience` returned “Command not recognized” and is absent from the help output and current `src/data/terminal.ts`; it is not required by FR-05 and is not treated as a defect. Reviewer reported overall “all passes”; per-command notes were not supplied. No OS execution path exists in source. |
| FR-06 — copy email | US-06; AC-17 | `tests/copyEmail.test.tsx`; OWN-06 | Mocked success/failure covered automatically; owner reports real Copy Email confirmation worked locally. |
| FR-07 — only audit-approved project cards | US-04; AC-10–AC-12 | `tests/portfolioPages.test.tsx`; `docs/projects/repository-audit.md`; OWN-06 | Two approved cards and safe attributes covered automatically; owner reports project links opened expected destinations. External repo state can change. |
| FR-08 — education details | US-03; AC-07 | `tests/portfolioPages.test.tsx` | KBTU, major, dates, and school displayed in current source; owner should reconfirm factual accuracy. |
| FR-09 — achievements and interests | US-03; AC-09 | `tests/portfolioPages.test.tsx` | Empty achievements state and supplied interests covered. Actual achievements/activities are absent pending owner evidence. |
| FR-10 - hash direct access and Apache fallback | US-08; AC-21, AC-22 | `tests/AppRoutes.test.tsx`, `tests/static-hosting.test.ts`; OWN-04, OWN-08, REV-06 | Owner reports direct section-hash URLs open on the deployed HTTPS site. Earlier local direct-hash/refresh and browser-history checks passed; live-host refresh of every hash is not established. Public deployment is reported; full host coverage remains partial. |
| NFR-01 — responsive layout | US-01/US-07; AC-19 | `tests/portfolioPages.test.tsx`; OWN-01/OWN-02; REV-01 | Owner reports desktop layout/navigation, scrolling/progress indicator, and mobile layout at 393 × 852 passed. Reviewer reported overall “all passes”; per-test viewport/device notes were not supplied. |
| NFR-02 — usability | US-01/US-05; AC-01, AC-13 | `tests/AppRoutes.test.tsx`, `tests/terminalUi.test.tsx`; OWN-01–OWN-05; REV-01/REV-03 | Automated behavior covered; owner reports navigation and supported terminal command checks passed. `experience` is not a supported command and is excluded from expected behavior. Reviewer reported overall “all passes”; detailed findings were not supplied. |
| NFR-03 — accessibility | US-01/US-05/US-07; AC-03, AC-20 | Automated accessibility tests; OWN-07; REV-05 | Owner reports focus visibility and reduced-motion emulation checks passed. Reviewer reported overall “all passes”, but did not provide specific keyboard, screen-reader, or assistive-technology observations; those details cannot be verified. |
| NFR-04 — privacy | US-03/US-04/US-06; AC-07, AC-09, AC-12, AC-18 | `tests/portfolioPages.test.tsx`; Stage 4 security review; repository audit | Tests guard omitted projects/claims. Owner reconfirmation and exact release secret scan remain pending. |
| NFR-05 - security | US-04-US-06; AC-11, AC-14, AC-16 | `tests/terminal.test.ts`, `tests/terminalUi.test.tsx`, `tests/portfolioPages.test.tsx`; Stage 4 review; OWN-08 | Allowlist/safe-link checks and prior npm audit/secret review are recorded. A targeted scan of the source archive found no private-key/common token patterns; deployed-page review is limited to supplied screenshots and owner confirmation. |
| NFR-06 — performance and motion | US-07; AC-20 | `tests/homeMotion.test.tsx`, `tests/accessibility.test.ts` | Reduced-motion behavior tested; no real device performance profile or frame-rate measurement. |
| NFR-07 — maintainability | All stories; stable IDs/docs | `npm run typecheck`, `npm run build`; `tests/fontAssets.test.ts` | Latest confirmed typecheck/build pass. This documentation pass adds editable requirements, PlantUML, and architecture sources. |
| NFR-08 - localization / encoding | US-02/US-07; AC-04--AC-06 | Automated locale/font tests; OWN-03; REV-02; OWN-08; REV-07 | Owner reports all four locales, glyphs, and persistence locally. Deployed screenshots supplied for Russian, Kazakh, and Chinese show translated navigation/content. English hosted rendering, complete hosted switching/persistence, and native-language review are not evidenced. |
| NFR-09 - static deployment | US-08; AC-22 | `tests/static-hosting.test.ts`, build records; OWN-08, REV-06, REV-07 | Owner reports deployment at `https://yerbatyr.ct.ws/` and HTTPS opens. Limited hosted section, locale, and mobile visuals are reported; exhaustive asset, refresh, external-link, and device checks remain incomplete. |

## Test-case index

These are traceability labels for executed automated checks, not a claim that each label is a separate test function. The current Vitest suite contains 72 tests across 10 files per the latest confirmed result.

| ID | Executed automated check | Source |
| --- | --- | --- |
| AT-01 | Root renders Home section | `tests/AppRoutes.test.tsx` |
| AT-02 | Section links match section targets | `tests/AppRoutes.test.tsx` |
| AT-03 | Section deep link and page title behavior | `tests/AppRoutes.test.tsx` |
| AT-04 | Unknown path renders not-found | `tests/AppRoutes.test.tsx` |
| AT-05 | Locale switch persists and updates document language | `tests/AppRoutes.test.tsx` |
| AT-06 | Locale key trees match across four languages | `tests/i18n.test.ts` |
| AT-07 | Static hero tagline remains exact across locales | `tests/portfolioPages.test.tsx` |
| AT-08 | Footer signature remains exact across locales | `tests/AppRoutes.test.tsx` |
| AT-09 | Skip-link/focus and semantic navigation behavior | `tests/AppRoutes.test.tsx`, `tests/accessibility.test.ts` |
| AT-10 | Supplied identity and Home actions render | `tests/portfolioPages.test.tsx` |
| AT-11 | Verified education appears without placeholder claims | `tests/portfolioPages.test.tsx` |
| AT-12 | Only supplied experience and skills appear | `tests/portfolioPages.test.tsx` |
| AT-13 | Only two audited repositories appear with safe links | `tests/portfolioPages.test.tsx` |
| AT-14 | Held projects and unverified achievements remain absent | `tests/portfolioPages.test.tsx` |
| AT-15 | Technology icons point to local existing SVG files | `tests/portfolioPages.test.tsx` |
| AT-16 | Contact methods render; no fake message form | `tests/portfolioPages.test.tsx` |
| AT-17 | Clipboard success and failure handling | `tests/copyEmail.test.tsx` |
| AT-18 | Terminal command normalization/allowlist and unsafe input rejection | `tests/terminal.test.ts` |
| AT-19 | Terminal help, localized output, Easter eggs, Enter, unknown, and clear | `tests/terminalUi.test.tsx` |
| AT-20 | Reduced-motion CSS and hero behavior | `tests/accessibility.test.ts`, `tests/homeMotion.test.tsx` |
| AT-21 | Static hosting rewrite rules preserve existing paths and fall back | `tests/static-hosting.test.ts` |
| AT-22 | Local font files and licensing notices exist | `tests/fontAssets.test.ts` |

**Aggregate result:** Latest confirmed `npm test`: **72 passed, 0 failed / 72 total across 10 test files**. Latest confirmed `npm run typecheck`: **passed**. Latest confirmed `npm run build`: **passed**. Those results come from the preceding implementation stage, not a rerun during this documentation task.

## Assignment task status

| Assignment task | Evidence now present | Status / gap |
| --- | --- | --- |
| T1 Requirements and Agile plan | `docs/requirements/requirements.md`, `user-stories.md`, `docs/planning/backlog.md` | Requirements/stories/backlog documented. Historical teacher checkpoint changes are unavailable. |
| T2 Content, privacy, ethics | `docs/content/content-inventory.md`, `docs/privacy/privacy-assessment.md`, repository audit | Documented; owner permissions and confirmations are not evidenced. |
| T3 Design and UML | Sitemap, low-fidelity wireframes, architecture, three PlantUML files | Editable sources added; confirm rendering with PlantUML if CLI is available. |
| T4 Vibe-coded implementation | Source, README, AGENTS, Stage 2/3 logs | Implementation documented. Exact initial prompt and first usable AI output are not preserved as a complete artifact. |
| T5 Multilingual/accessibility | Four locale files and automated checks | Source/key parity exists. Native-language, deployed-character, real device and assistive-technology checks remain pending. |
| T6 Testing/security/quality | Finalization test result (72/72), typecheck/build result, this matrix, manual checklist | Automated suite meets the 12+ threshold. Owner reports OWN-01--OWN-07 passed; Garifolla Mukhammed reported "all passes" for REV-01--REV-05 without detailed per-test notes. REV-07 adds a limited mobile visual pass. Live-host checks are partial; screen-reader and full accessibility evidence remain unavailable. |
| T7 AI workflow/review | `docs/ai-evidence/*` | Existing logs preserve meaningful exchanges but do not establish six complete prompt/response records plus 3 accepted, 1 corrected, and 1 rejected suggestion with evidence. Agentic review requirement remains incomplete. |
| T8 Deployment/launch/reflection | `public/.htaccess`, build output, owner deployment confirmation/screenshots, Submission package | **PARTIAL** - deployment and HTTPS access are owner-confirmed; only limited host behavior is recorded. A 400--600-word reflection and required files exist. Final release ID, supplied launch date, exhaustive host checks, and any required release tag/archive evidence remain outstanding. |

## Manual and hosted evidence

The owner has reported OWN-01--OWN-07. Garifolla Mukhammed (2026-12-06; Google Chrome, version not supplied; Windows) reported "all passes" for REV-01--REV-05; detailed per-test notes were not supplied. The owner now reports the deployed HTTPS site and supplied screenshots/confirmations for limited live-host observations. Garifolla separately confirmed a mobile visual review of Home, Skills, Projects, and Contact; see REV-07. Those screenshots were supplied in this conversation and are not claimed as repository files.

## Stage 6 manual test traceability

Owner tests OWN-01--OWN-07 remain as recorded. REV-01--REV-05 remain Pass based on the reviewer's overall confirmation. The deployed-site owner checks and the additional reviewer mobile review are recorded with their limited scopes; full live-host checks remain incomplete.

| Manual test | Requirement / acceptance criteria | Checklist location | Actual result | Evidence | Status |
| --- | --- | --- | --- | --- | --- |
| OWN-01 | FR-01, FR-02; NFR-01, NFR-02; AC-01, AC-02 | [OWN-01](second-person-review-checklist.md#own-01--desktop-layout-and-navigation) | Nine sections, desktop navigation/hash, scrolling, and progress indicator reported correct | Desktop screenshot and owner confirmations in conversation; not in repo | **PASS** |
| OWN-02 | FR-01, FR-02; NFR-01; AC-01, AC-02, AC-19 | [OWN-02](second-person-review-checklist.md#own-02--mobile-layout-and-navigation) | No visible overflow/overlap at 393 × 852 reported | Mobile emulation screenshot in conversation; not in repo | **PASS** |
| OWN-03 | FR-04; NFR-08; AC-04–AC-06 | [OWN-03](second-person-review-checklist.md#own-03--four-languages-and-preference-persistence) | Four locales, glyphs, and refresh persistence reported working | Three locale screenshots plus owner confirmations in conversation; not in repo | **PASS** |
| OWN-04 | FR-02, FR-10; NFR-09; AC-02, AC-21, AC-22 | [OWN-04](second-person-review-checklist.md#own-04--hash-navigation-and-browser-history) | Direct hash, refresh, Back/Forward, and active Projects tab reported working | Projects hash screenshot plus owner confirmation in conversation; not in repo | **PASS** |
| OWN-05 | FR-05; NFR-02, NFR-03, NFR-05; AC-13–AC-15 | [OWN-05](second-person-review-checklist.md#own-05--terminal-commands-output-and-scrolling) | Supported commands and unknown/unsafe rejection reported working; `experience` returns “Command not recognized” and is not a documented command | Terminal screenshot in conversation; not in repo | **PASS** (unsupported command excluded from requirement) |
| OWN-06 | FR-06, FR-07; NFR-04, NFR-05; AC-10–AC-12, AC-16–AC-18 | [OWN-06](second-person-review-checklist.md#own-06--contact-and-external-links) | Email copy, contact links, and project links reported working | Contact screenshot and owner confirmation in conversation; not in repo | **PASS** |
| OWN-07 | NFR-02, NFR-03, NFR-06; AC-03, AC-20 | [OWN-07](second-person-review-checklist.md#own-07--keyboard-and-basic-accessibility) | Focus visibility, reduced-motion emulation, scrolling, and no console errors reported; no screen-reader review reported | DevTools/browser screenshots in conversation; not in repo | **PASS** (spot-check only) |
| OWN-08 | FR-10; NFR-08, NFR-09; AC-22 | [OWN-08](second-person-review-checklist.md#own-08-live-host-smoke-test) | Owner reports HTTPS opens; Home and section-hash URLs open; Projects/Contact render; RU/KK/ZH screenshots show translated navigation/content. Exhaustive hashes/assets/refresh are not verified. | Owner confirmation/screenshots in conversation; not in repo | **PARTIAL** |
| REV-01 | FR-01, FR-02; NFR-01, NFR-02; AC-01, AC-02, AC-19 | [REV-01](second-person-review-checklist.md#rev-01--independent-desktopmobile-usability-pass) | Garifolla Mukhammed reported overall “all passes”; per-test observations not separately provided | Reviewer metadata and overall report supplied in conversation; no per-test artifacts supplied | **PASS** |
| REV-02 | FR-03, FR-04, FR-07–FR-09; NFR-04, NFR-08; AC-04–AC-12 | [REV-02](second-person-review-checklist.md#rev-02--independent-language-and-content-check) | Garifolla Mukhammed reported overall “all passes”; locale-specific observations not separately provided | Reviewer metadata and overall report supplied in conversation; no locale screenshots supplied | **PASS** |
| REV-03 | FR-05, FR-06; NFR-03, NFR-05; AC-13–AC-17 | [REV-03](second-person-review-checklist.md#rev-03--independent-terminal-and-interaction-check) | Garifolla Mukhammed reported overall “all passes”; per-command and clipboard observations not separately provided | Reviewer metadata and overall report supplied in conversation; no command log supplied | **PASS** |
| REV-04 | FR-06, FR-07; NFR-04, NFR-05; AC-10–AC-12, AC-16, AC-18 | [REV-04](second-person-review-checklist.md#rev-04--independent-links-and-asset-check) | Garifolla Mukhammed reported overall “all passes”; link/asset details not separately provided | Reviewer metadata and overall report supplied in conversation; no link notes supplied | **PASS** |
| REV-05 | NFR-03, NFR-06; AC-03, AC-20 | [REV-05](second-person-review-checklist.md#rev-05--independent-keyboard-and-accessibility-spot-check) | Garifolla Mukhammed reported overall “all passes”; accessibility details and assistive technology use not separately provided | Reviewer metadata and overall report supplied in conversation; no accessibility notes supplied | **PASS** (detail unavailable) |
| REV-06 | FR-10; NFR-08, NFR-09; AC-22 | [REV-06](second-person-review-checklist.md#rev-06-independent-live-host-verification) | Deployment is present and a limited mobile visual review is recorded as REV-07; no full independent host check. | Owner-supplied screenshots and confirmation; no complete test log | **PARTIAL** |
| REV-07 | FR-01, FR-02, FR-04, FR-07; NFR-01, NFR-08 | [REV-07](second-person-review-checklist.md#rev-07-additional-independent-mobile-visual-review) | Garifolla Mukhammed confirmed mobile visual PASS for Home, Skills, Projects, and Contact at iPhone 16 emulation 393 x 852; no obvious overflow in supplied screenshots. Interaction, keyboard, external-link, and screen-reader testing not implied. | Owner-supplied deployed-site screenshots in conversation; not in repo | **PASS (limited visual scope)** |
