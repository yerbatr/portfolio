# Second-person manual review checklist

Reviewer: ______________________________  Date: ______________________________

Device / OS: ___________________________  Browser and version: ___________________

Record each item as **Pass**, **Fail**, or **Not tested**, with notes and a screenshot or URL where helpful. Do not mark an item complete based on the automated test suite.

## Routes and responsive layout

- [ ] At desktop width (about 1440 × 900), visit `/`, `/about`, `/education`, `/experience`, `/skills`, `/projects`, `/achievements`, `/beyond-coding`, and `/contact` directly and through navigation.
- [ ] Repeat at mobile width (about 390 × 844); confirm the menu opens, closes, exposes state, and links to each route.
- [ ] Check horizontal overflow, clipped text, spacing, footer position and browser back/forward behavior on every route.
- [ ] Load a nonexistent path and confirm the not-found view appears; refresh a nested route and record the result.

## Languages and motion

- [ ] Switch among English, Russian, Kazakh and Simplified Chinese on home and at least one inner page; check navigation, headings, controls, terminal output, metadata and content for missing keys or clipping.
- [ ] Confirm the displayed tagline is exactly `I make it happen.` in each language and does not change when switching.
- [ ] Observe Letter Glitch on home at desktop and mobile sizes; check that it stays decorative and does not obscure text.
- [ ] Enable the OS/browser reduced-motion preference, reload and confirm the glitch field remains static and the tagline appears without typing animation.

## Interaction and links

- [ ] Use `help`, `whoami`, `about`, `skills`, `projects`, `education`, `contact`, `football`, `ynwa`, `clear`, and an unknown command in the terminal. Confirm shell-like input is treated as text and no system action occurs.
- [ ] Activate Copy Email using the real browser clipboard permission; paste into a local text field and confirm the displayed result accurately reports success or failure.
- [ ] Open every repository, GitHub, GitLab and LinkedIn link. Confirm destinations and whether each page loads or requires authentication.
- [ ] Confirm email links open a compose action in the configured email handler.

## Accessibility and privacy

- [ ] Complete the main navigation, language selector, terminal and Copy Email flow using only the keyboard; note focus order and whether focus is always visible.
- [ ] Inspect headings, landmarks, link names, form-control labels, live messages and decorative artwork with a screen reader (record reader/version).
- [ ] Check text contrast for all normal-size and small text, including all four locales and hover/focus states.
- [ ] Confirm public pages show no private documents, phone number, home address, GPA, credentials, or student identifiers.
- [ ] Confirm visible personal and project details match the owner-approved source material and linked repositories.

## Hosting

- [ ] After deployment is separately authorized, open each clean URL directly and refresh it on the public host; verify HTTPS, assets, language switching and the not-found route.
- [ ] Record the tested public URL and date. Do not infer deployment success from the local build or `.htaccess` file.

Reviewer notes / defects:

______________________________________________________________________________

______________________________________________________________________________
