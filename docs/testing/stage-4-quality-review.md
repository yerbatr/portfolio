# Stage 4 — Testing, Security and Quality Review

Review date: 2026-12-06 (workspace date). This review did not deploy or publish the site.

## Automated results

| Command | Result |
| --- | --- |
| `npm test -- --reporter=dot` | Pass — 9 test files, 56 tests |
| `npm run typecheck` | Pass |
| `npm run build` | Pass — Vite 8.4.1; 2,340 modules; JavaScript bundle 359.32 kB (113.90 kB gzip), CSS 19.35 kB (4.72 kB gzip) |
| `npm audit` | Pass — 0 vulnerabilities reported |
| `git diff --check` | Pass — no whitespace errors; Git printed LF-to-CRLF working-copy notices |

The focused regression run initially failed for two expected reasons: small visible muted text still used `text-neutral-500`, and the room-checker description did not identify its schedules as fictional. After changes, `npm test -- --reporter=dot tests/portfolioPages.test.tsx` passed 12/12. The first full run then caught a mismatch with the static-hosting configuration test; the rewrite rules were adjusted to its expected preserve-existing-paths form. The final full-suite and build checks above were run after these fixes.

## Defects corrected

1. Raised small visible secondary labels on the home, education, experience, projects and terminal surfaces from `text-neutral-500` to `text-neutral-400`. Calculated contrast is at least 7.7:1 on the two relevant dark backgrounds. Decorative neutral marks remain unchanged.
2. Clarified in English, Russian, Kazakh and Simplified Chinese that the room-checker project uses fictional room schedules, verified against its repository README.
3. Added `public/.htaccess` with an Apache `mod_rewrite` SPA fallback so the Vite build includes clean-route handling for InfinityFree. The local artifact can include this file; actual host routing remains unverified.

4. Verified all nine clean routes against the local production preview: each returned HTTP 200 with the SPA root document. This does not exercise Apache and does not verify the public host.

## Repository and outbound-link audit

- Smart Campus Room Availability Checker public GitHub repository was opened and its current `main` revision checked against the project card. The README documents fictional room schedules, a 120-minute maximum, overlap checking, blocked rooms and capacity/equipment filtering. The public page and current `main` hash were reachable during review.
- DevOps assignment repository was checked through its public GitLab project and README/API data. Its `assignment-3` describes a FastAPI/PostgreSQL API, Docker Compose, health/readiness checks, GitLab CI build/deploy steps and rollback tooling. No successful production pipeline or deployment was claimed. Current public `main` was reachable.
- GitHub and GitLab profile pages returned successfully. LinkedIn automation returned HTTP 405/999, so availability is inconclusive and needs a human check.
- Automated UI tests verify project/contact `href` values and safe `target`/`rel` on repository links. Those tests do not prove a destination is usable in every browser or account state.

## Security and privacy review

- `npm audit` reported zero vulnerabilities at review time.
- Searches found no `.env*`, private-key/certificate files, or PDFs in the project tree outside generated/dependency folders; a common secret-pattern scan returned no matches.
- Reviewed portfolio data and page assertions for GPA, phone number, home address, student identifiers, unverified awards, and unsupported skill ratings. None were found in published portfolio content; achievement entries remain empty pending verification.
- The interactive terminal resolves a fixed allowlist and does not execute shell commands. Shell-like inputs resolve to the unknown-command response.
- Email addresses are intentionally displayed as supplied for portfolio contact. No public-hosting privacy review has been completed.

## Visual and accessibility review limits

- Nine route headings, page metadata, navigation semantics, labels, keyboard events and selected interaction states have automated DOM coverage. Unit tests do not substitute for a real keyboard, screen reader or browser contrast review.
- A single narrow-width Edge snapshot of Projects showed the mobile menu control and project cards. The browser automation host was unavailable for the complete desktop/mobile route pass and later window state became inconsistent. No comprehensive visual viewport, performance profile, real clipboard, screen-reader or manual reduced-motion pass is claimed.
- Letter Glitch has 110 decorative glyphs, changes on a 700 ms interval when motion is allowed, is hidden from assistive technology and is static under reduced motion in automated fake-timer tests. Real frame-rate/CPU performance was not measured.
- The system font stacks name Inter/Manrope and JetBrains Mono, but no local font assets were found; actual font rendering depends on system availability.

## Git diff and `AGENTS.md`

The complete working-tree status and tracked diff were inspected. `AGENTS.md` contains an unexplained working-tree modification beyond the supplied version: it expands commit rules and adds a public-facing presentation section. Git history shows the tracked baseline at `f489e1f` from 2026-12-06; the current changes are uncommitted, so Git does not identify who added them. This review did not edit or revert that file. The expanded guidance includes the unsupported instruction to present the project as independently developed; no such claim was added to public copy. The owner should resolve the provenance and intended disposition before a later commit or publication.

Other tracked changes reflect the approved project implementation and supporting plan/design updates. Untracked code, tests and Stage 3 evidence were also inspected directly because they are not included in `git diff` by default. Do not treat the diff summary alone as a complete record of untracked files.

## Manual review and remaining limitations

`second-person-review-checklist.md` is prepared for a second reviewer and has no items pre-marked. No second-person review occurred. The complete nine-route desktop/mobile pass, live InfinityFree route test, real clipboard behavior, full contrast scan, screen-reader inspection, and measured animation performance remain pending. Stage 4 is complete as a documented quality review; Stage 5 deployment work has not started.
