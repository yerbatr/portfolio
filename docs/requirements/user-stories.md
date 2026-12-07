# User stories and acceptance criteria

Story status describes current implementation. Any unmet assignment detail is named explicitly and remains pending.

Requirement definitions are in [requirements.md](requirements.md); execution evidence is in the [traceability matrix](../testing/traceability-matrix.md).

## US-01 — Browse the portfolio

**As a visitor**, I want to move through the owner's profile so I can find relevant information quickly. **Requirements:** FR-01, FR-02, NFR-01, NFR-02, NFR-03. **Status:** Implemented in source; owner reports desktop/mobile checks and reviewer REV-07 mobile visuals for four sections; comprehensive viewport review remains incomplete.

- **AC-01 (Given / When / Then):** Given I open `/`, when the page loads, then I can find the nine named sections and matching section links.
- **AC-02 (Given / When / Then):** Given a section link is available, when I activate it, then the URL hash identifies the target section and the navigation marks the active section.
- **AC-03 (Given / When / Then):** Given I use a keyboard, when I begin navigating the page, then a skip-to-content link is available and controls retain visible focus styling.

## US-02 — Choose a language

**As a visitor**, I want to choose a supported language so I can read the site in a familiar language. **Requirements:** FR-04, NFR-08. **Status:** Locale switching and key parity are automated; owner reports all four locales locally and hosted RU/KK/ZH screenshots. Native-language and complete hosted locale review remain pending.

- **AC-04 (Given / When / Then):** Given the language selector is present, when I select English, Russian, Kazakh, or Simplified Chinese, then the interface changes to that locale and the document language updates.
- **AC-05 (Given / When / Then):** Given I selected a supported locale, when I reload the site, then the saved preference is used.
- **AC-06 (Given / When / Then):** Given any locale is selected, when the hero tagline is rendered, then the exact language-independent text `I make it happen.` remains unchanged.

## US-03 — Review education and experience

**As a recruiter or collaborator**, I want to review education and experience so I can understand the owner's background. **Requirements:** FR-03, FR-08, NFR-04. **Status:** Current fields are displayed; source confirmation and missing assignment content pending.

- **AC-07 (Given / When / Then):** Given I open the Education section, when its content is displayed, then KBTU, major, study period, and previous school are shown without GPA or private identifiers.
- **AC-08 (Given / When / Then):** Given I open Experience, when its entries are displayed, then only the two supplied organization/role entries appear.
- **AC-09 (Given / When / Then):** Given completed subjects, extracurricular activities, or future plans have no verified source, when the site is prepared for submission, then no such claim is fabricated and the missing owner information is recorded as pending.

## US-04 — Inspect selected projects

**As a technical visitor**, I want concise project information and repository links so I can inspect evidence. **Requirements:** FR-03, FR-07, NFR-04, NFR-05.

- **AC-10 (Given / When / Then):** Given I open Projects, when cards render, then only the two projects approved by the repository audit appear with factual descriptions.
- **AC-11 (Given / When / Then):** Given a project repository link is activated, when it opens a new tab, then it has safe `noopener noreferrer` attributes.
- **AC-12 (Given / When / Then):** Given a project is held because of private data, uncertain scope/contribution, exposed data, or security concerns, when project cards render, then the held project is not published.
- **Status:** Current project-card conditions have automated test coverage; ongoing repository changes and external links require re-audit before release.

## US-05 — Use the simulated terminal

**As a curious visitor**, I want to ask the portfolio terminal about the owner's public profile so I can browse without a separate page. **Requirements:** FR-05, NFR-03, NFR-05.

- **AC-13 (Given / When / Then):** Given the terminal is ready, when I enter an allowlisted command such as `help`, `skills`, or `projects`, then it displays localized portfolio data or help text.
- **AC-14 (Given / When / Then):** Given I enter an unknown or shell-like command, when I submit it, then the terminal returns a helpful response and no operating-system command is executed.
- **AC-15 (Given / When / Then):** Given I enter `football` or `ynwa`, when I submit the command in any supported locale, then a localized response appears.

## US-06 — Contact the owner

**As a visitor**, I want to use the displayed contact methods so I can reach the owner. **Requirements:** FR-06, NFR-04, NFR-05.

- **AC-16 (Given / When / Then):** Given the Contact section is open, when I choose an email address or a social profile, then the corresponding mailto/external link is used without a non-functional message form.
- **AC-17 (Given / When / Then):** Given clipboard access succeeds, when I activate Copy Email, then success is announced; if it fails, then a localized failure message appears and the email link remains usable.
- **AC-18 (Given / When / Then):** Given the owner has not approved exposing a personal detail, when the public contact section is rendered, then that detail is omitted.

## US-07 — Read on different devices and motion settings

**As a visitor**, I want the site to remain usable on my device and motion preference. **Requirements:** NFR-01, NFR-03, NFR-06.

- **AC-19 (Given / When / Then):** Given a narrow viewport, when I browse each section, then the content is readable and does not require horizontal page scrolling. **Status:** Owner and reviewer report responsive visuals at iPhone 16 emulation 393 x 852 for selected sections; comprehensive viewport/interaction evidence does not exist.
- **AC-20 (Given / When / Then):** Given reduced motion is enabled, when the page and hero effect render, then motion is reduced or static. **Status:** Automated behavior is covered; owner reports reduced-motion emulation locally. No host/device performance or screen-reader review is claimed.

## US-08 — Open a section directly

**As a returning visitor**, I want a shareable section link so I can return to a topic directly. **Requirements:** FR-02, FR-10, NFR-09.

- **AC-21 (Given / When / Then):** Given a supported section hash such as `/#projects`, when I open the URL, then the one-page app loads and targets the matching section.
- **AC-22 (Given / When / Then):** Given the static site is served by Apache, when a non-file application URL is requested, then `.htaccess` falls back to `index.html`. **Status:** Configuration and local build coverage exist; owner reports that the deployed root and section-hash URLs open. Full independent live-host routing/refresh testing remains incomplete.
