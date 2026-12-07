# Stage 6 — Manual testing and second-person review

This checklist is for the current **one-page** portfolio at `/`: nine sections connected by sticky hash tabs. It replaces earlier Stage 2–3 notes about standalone section routes and a mobile route menu; those records describe historical versions. See the [requirements](../requirements/requirements.md), [user stories and acceptance criteria](../requirements/user-stories.md), and [traceability matrix](traceability-matrix.md).

The owner reports that the site is deployed at [https://yerbatyr.ct.ws/](https://yerbatyr.ct.ws/). Owner-provided evidence supports a limited live-host check: HTTPS opens, Home and section-hash URLs open, Projects and Contact render, and Russian, Kazakh, and Chinese screenshots show translated navigation/content. Detailed refresh, every asset, all four hosted locales, external destinations, and all device/browser combinations are not verified here. OWN-01--OWN-07 record earlier owner tests. REV-01--REV-05 retain the reviewer's original overall confirmation; the separate mobile visual review is recorded as REV-07.

## Owner testing — performed by the site owner

Owner name: ______________________________  Test date: 2026-12-07

Browser / version: Not recorded  OS / device: Desktop and iPhone 16 emulation

### OWN-01 — Desktop layout and navigation

- **Requirements:** FR-01, FR-02; NFR-01, NFR-02; US-01 / AC-01, AC-02.
- **Steps:** Open `/` at a desktop viewport. Use each of the nine sticky tabs and scroll through every section to the footer.
- **Expected:** All sections appear once in order; tabs remain usable; active section and progress indicator respond to scrolling; text/cards are not clipped.
- **Actual result:** Owner reports all nine sections are present; sticky navigation is visible; About is active; the URL updates to `#about`; layout and navigation appear correct. The owner has since confirmed that page scrolling and the progress indicator also behave correctly.
- **Status:** **PASS**
- **Evidence:** Desktop screenshot and owner confirmations supplied in this conversation for `127.0.0.1:5173/#about`. No screenshot filename or repository copy was supplied.

### OWN-02 — Mobile layout and navigation

- **Requirements:** FR-01, FR-02; NFR-01, NFR-02; US-01 / AC-01, AC-02, AC-19.
- **Steps:** Open `/` at the reported iPhone 16 emulation viewport, 393 × 852. Swipe/scroll the sticky tabs, visit the sections, and scroll the page.
- **Expected:** Tabs can be reached without trapping the page; all content fits the viewport width; no horizontal page overflow, clipped controls, or overlapping text.
- **Actual result:** Owner reports the page displays correctly at 393 × 852 px, with no visible horizontal overflow or overlapping elements; navigation, text, and buttons appear properly arranged.
- **Status:** **PASS**
- **Evidence:** Mobile viewport screenshot supplied in this conversation (393 × 852 px; iPhone 16 emulation). No filename or repository copy was supplied.

### OWN-03 — Four languages and preference persistence

- **Requirements:** FR-04; NFR-08; US-02 / AC-04–AC-06.
- **Steps:** Select EN, RU, KK, and Simplified Chinese in turn. Check Home, navigation, Projects, Contact, and terminal help. Reload after selecting one language.
- **Expected:** Visible text changes to the selected language; no raw translation keys or corrupted glyphs appear; `document.lang` matches; the selection persists after reload; tagline stays exactly `I make it happen.`
- **Actual result:** Owner reports English, Russian, Kazakh, and Simplified Chinese work; navigation and section content are translated; Cyrillic, Kazakh-specific, and Chinese characters render; selected language persists after refresh.
- **Status:** **PASS**
- **Evidence:** Russian, Kazakh, and Simplified Chinese screenshots plus owner confirmation for English and persistence, supplied in this conversation. No screenshot filenames or repository copies were supplied.

### OWN-04 — Hash navigation and browser history

- **Requirements:** FR-02, FR-10; NFR-09; US-01/US-08 / AC-02, AC-21, AC-22.
- **Steps:** Open `/#projects` directly; follow tabs to other sections; scroll across section boundaries; use browser Back/Forward.
- **Expected:** The target section is reached; URL hash and active tab stay synchronized with navigation/scroll; browser history behaves consistently; unknown hashes do not break the page.
- **Actual result:** Owner reports direct navigation to `/#projects`, refresh, Back, and Forward work; Projects appears and its navigation tab becomes active.
- **Status:** **PASS**
- **Evidence:** Screenshot supplied in this conversation at `127.0.0.1:5173/#projects`, plus owner confirmation of refresh and browser history behavior. No filename or repository copy was supplied.

### OWN-05 — Terminal commands, output, and scrolling

- **Requirements:** FR-05; NFR-02, NFR-03, NFR-05; US-05 / AC-13–AC-15.
- **Steps:** Run the documented commands `help`, `about`, `skills`, `projects`, `football`, `ynwa`, and `clear`. Also try an unknown command and shell-like text such as `sudo rm -rf /`.
- **Expected:** Help lists supported commands; outputs match portfolio data and current locale; Easter eggs are localized; unknown/shell-like input returns a safe message; `clear` empties history; new output remains reachable by scrolling; no operating-system command runs.
- **Actual result:** Owner previously reported `help`, `about`, `skills`, `projects`, `football`, `ynwa`, and `clear` working, with unknown input and `sudo rm -rf /` rejected and no system command run. A later observation found `experience` returns “Command not recognized” and is absent from terminal help; it is not a supported command in the current requirements or source.
- **Status:** **PASS** — owner-reported checks of documented terminal behavior. `experience` is excluded from the supported-command expectation and is not treated as a defect.
- **Evidence:** Terminal screenshot showing help output, YNWA response, and unsafe-command rejection supplied in this conversation. No filename or repository copy was supplied.

### OWN-06 — Contact and external links

- **Requirements:** FR-06, FR-07; NFR-04, NFR-05; US-04/US-06 / AC-10, AC-11, AC-16–AC-18.
- **Steps:** Check both email links, Copy Email, GitHub/GitLab/LinkedIn, and both project repository links. Open external links and verify destination names/paths; use Copy Email and paste locally.
- **Expected:** Each address/link matches the supplied portfolio data; email opens a compose action; Copy Email reports actual success or failure; external links open the expected destination safely; no fake contact form appears.
- **Actual result:** Owner reports both email addresses are displayed; Copy Email works and confirms; GitHub, GitLab, LinkedIn, and both project repository links open expected destinations.
- **Status:** **PASS**
- **Evidence:** Contact screenshot showing addresses, copy confirmation, and social links, plus owner confirmation of project links, supplied in this conversation. No filename or repository copy was supplied.

### OWN-07 — Keyboard and basic accessibility

- **Requirements:** NFR-02, NFR-03, NFR-06; US-01/US-05/US-07 / AC-03, AC-13, AC-20.
- **Steps:** Use Tab, Shift+Tab, Enter, and Space through skip link, section tabs, language selector, terminal, contact links, and Copy Email. Check visible focus. If available, enable reduced motion and reload.
- **Expected:** Focus order is understandable and always visible; controls work without a mouse; labels/announcements identify controls and terminal output; reduced motion removes or quiets motion.
- **Actual result:** Owner reports keyboard focus visibility, reduced-motion emulation, and page scrolling were checked. The supplied browser console screenshot shows no JavaScript errors. A screen-reader review was not reported.
- **Status:** **PASS** — owner-reported basic check; screen-reader review not included.
- **Evidence:** Browser/DevTools screenshots supplied in this conversation; no filenames or repository copies were supplied.

### OWN-08 Live-host smoke test

- **Requirements:** FR-10; NFR-08, NFR-09; US-08 / AC-22.
- **Steps:** Open the deployed HTTPS URL and inspect the root, section-hash URLs, Projects and Contact, and hosted locale screenshots.
- **Expected:** The public HTTPS site opens; the evidenced sections and localized content render. Record checks that were not performed separately.
- **Actual result:** Owner reports that `https://yerbatyr.ct.ws/` opens over HTTPS; Home and section-hash URLs open; Projects and Contact render; and Russian, Kazakh, and Chinese screenshots show translated navigation/content. This evidence does not establish every hash refresh, all assets, English on the hosted site, all external links, or every browser/device combination.
- **Status:** **PARTIAL** - deployment and the listed observations are owner-confirmed; broader live-host verification is incomplete.
- **Evidence:** Owner confirmation and screenshots supplied in this conversation. The screenshots are not claimed as files in this repository; filenames and a separate test date were not supplied.

## Independent reviewer testing — performed by another person

Reviewer name: Garifolla Mukhammed  Review date: 2026-12-06

Browser: Google Chrome (version not supplied)  OS: Windows  Device / viewport: Not supplied

### REV-01 — Independent desktop/mobile usability pass

- **Requirements:** FR-01, FR-02; NFR-01, NFR-02; US-01 / AC-01, AC-02, AC-19.
- **Steps:** Independently browse all nine sections at desktop and phone widths; use tabs and scroll through the page.
- **Expected:** Section order and labels are clear; navigation works; content is readable and no page-level horizontal overflow or clipping occurs.
- **Actual result:** Reviewer Garifolla Mukhammed reported overall: “all passes”. Detailed per-test observations were not separately provided.
- **Status:** **PASS** — based on the reviewer's overall confirmation.
- **Evidence:** Owner supplied reviewer name, date, browser, OS, and overall report in this conversation. No per-test notes or screenshots were supplied.

### REV-02 — Independent language and content check

- **Requirements:** FR-03, FR-04, FR-07–FR-09; NFR-04, NFR-08; US-02–US-04 / AC-04–AC-12.
- **Steps:** Switch through EN, RU, KK, and Simplified Chinese; inspect section headings, project descriptions, contact labels, and the terminal hint/output. Check visible character rendering and the fixed tagline.
- **Expected:** No raw keys, missing characters, or untranslated essential labels; project cards show only the two audited projects; tagline remains exactly `I make it happen.`
- **Actual result:** Reviewer Garifolla Mukhammed reported overall: “all passes”. Detailed per-test observations were not separately provided, so individual locale findings are unavailable.
- **Status:** **PASS** — based on the reviewer's overall confirmation.
- **Evidence:** Overall report and reviewer metadata supplied in this conversation; no locale-specific notes or screenshots were supplied.

### REV-03 — Independent terminal and interaction check

- **Requirements:** FR-05, FR-06; NFR-03, NFR-05; US-05/US-06 / AC-13–AC-17.
- **Steps:** Run `help`, `projects`, `clear`, an unknown command, and shell-like input. Check output scrolling, Copy Email feedback, and that the linked email remains usable.
- **Expected:** Safe localized responses; no shell execution; history behaves as described; clipboard feedback matches the result.
- **Actual result:** Reviewer Garifolla Mukhammed reported overall: “all passes”. Detailed per-test command and clipboard observations were not separately provided.
- **Status:** **PASS** — based on the reviewer's overall confirmation.
- **Evidence:** Overall report and reviewer metadata supplied in this conversation; no command log or screenshots were supplied.

### REV-04 — Independent links and asset check

- **Requirements:** FR-06, FR-07; NFR-04, NFR-05; US-04/US-06 / AC-10–AC-12, AC-16, AC-18.
- **Steps:** Open each social and repository link; confirm the destination is the expected owner/repository page. Check for missing technology icons or other visible assets.
- **Expected:** Links reach the expected destinations or report an access restriction; no visibly broken local asset; only audited project links are shown.
- **Actual result:** Reviewer Garifolla Mukhammed reported overall: “all passes”. Detailed link destinations and asset observations were not separately provided.
- **Status:** **PASS** — based on the reviewer's overall confirmation.
- **Evidence:** Overall report and reviewer metadata supplied in this conversation; no link list or screenshots were supplied.

### REV-05 — Independent keyboard and accessibility spot check

- **Requirements:** NFR-03, NFR-06; US-01/US-07 / AC-03, AC-20.
- **Steps:** Navigate key controls by keyboard; inspect focus visibility, headings, link names, and labels. If available, spot-check terminal announcements and reduced motion with a screen reader/system setting.
- **Expected:** Main interactions are keyboard-operable and named; focus is visible; reduced motion is respected. Record anything that needs a fuller accessibility audit.
- **Actual result:** Reviewer Garifolla Mukhammed reported overall: “all passes”. Detailed keyboard/accessibility observations and assistive technology use were not separately provided.
- **Status:** **PASS** — based on the reviewer's overall confirmation; the specific assistive technology and checks cannot be verified from the report.
- **Evidence:** Overall report and reviewer metadata supplied in this conversation; no accessibility notes or screenshots were supplied.

### REV-06 Independent live-host verification

- **Requirements:** FR-10; NFR-08, NFR-09; US-08 / AC-22.
- **Steps:** Independently verify HTTPS, root and section-hash refresh, assets, and all four locales on the public site.
- **Expected:** The deployed site loads securely and the tested navigation, assets, and locales work.
- **Actual result:** The reviewer-confirmed mobile visual subset is recorded separately as REV-07. No evidence was supplied that Garifolla independently checked every hash refresh, all assets, all four hosted locales, or external destinations.
- **Status:** **PARTIAL** - a limited mobile visual review of the deployed site is confirmed; the full independent live-host check is not complete.
- **Evidence:** Owner supplied screenshots and reported the reviewer confirmation. No reviewer test date for this subset, device/browser beyond the supplied viewport, or detailed interaction notes were provided.

### REV-07 Additional independent mobile visual review

- **Reviewer:** Garifolla Mukhammed. A separate date for this additional check was not supplied; the 2026-12-06 date applies to the original REV-01--REV-05 record.
- **Requirements:** FR-01, FR-02, FR-04, FR-07; NFR-01, NFR-08; AC-01, AC-02, AC-04--AC-12, AC-19.
- **URL / viewport:** `https://yerbatyr.ct.ws/`; iPhone 16 emulation, 393 x 852 px.
- **Sections visually checked:** Home, Skills, Projects, Contact.
- **Actual result:** The owner-supplied screenshots show centered/readable Home content; Skills cards stacked within card boundaries; Projects cards and their titles, descriptions, badges, and repository links wrapped within cards; and stacked Contact cards with readable email/social links and visible footer. No obvious horizontal overflow is visible in the supplied screenshots. The reviewer confirmed the mobile visual review as PASS.
- **Status:** **PASS - visual review of the four listed sections only.** This does not establish that every mobile interaction, external destination, keyboard path, or screen-reader behavior was tested.
- **Evidence:** Screenshots supplied by the owner in this conversation; no repository filenames or copies were supplied.

## Review notes

- Owner actual-result fields above record the results reported for this conversation. REV-01–REV-05 are marked Pass from the reviewer's overall “all passes” confirmation; detailed per-test notes were not supplied.
- For an observed failure, mark the corresponding status **Fail**, record reproducible steps, and attach only relevant evidence. Do not change a pending item to Pass based on automated tests.
- For original REV-01--REV-05, no reviewer device model, viewport, browser version, assistive technology, per-test screenshots, or teacher approval was supplied. REV-07 records only the separately supplied iPhone 16 emulation viewport and section-specific screenshots; no separate date or assistive-technology use was supplied.
