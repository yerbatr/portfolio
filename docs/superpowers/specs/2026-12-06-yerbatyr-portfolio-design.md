# Yerbatyr Portfolio Design

**Date:** 2026-12-06  
**Status:** Proposed for review before implementation

## Intent

Build a truthful, responsive, accessible, four-language developer portfolio for Yerbatyr Nursultan as the KBTU Software Engineering TSIS #01 submission. It should introduce his background and verified work to recruiters, technical peers, and other visitors while preserving a traceable engineering record.

## Goals

- Deliver nine routes: `/`, `/about`, `/education`, `/experience`, `/skills`, `/projects`, `/achievements`, `/beyond-coding`, and `/contact`.
- Use a restrained dark monochrome design, a terminal-inspired home hero, and the tagline “I make it happen.”
- Support English (default), Russian, Kazakh, and Simplified Chinese on every route. Persist the language in local storage.
- Make navigation, simulated terminal commands, contact links, Copy Email, and Back to Top usable by keyboard and on mobile.
- Document requirements, design, implementation decisions, test evidence, AI use, privacy, and deployment preparation.
- Build a static Vite release deployable to an InfinityFree free subdomain.

## Non-goals

- No backend, real shell execution, fake contact submission, authentication, or private-content area.
- No fabricated projects, achievements, skill levels, awards, coursework, plans, or employment.
- No account or domain purchases and no deployment claim before the hosted HTTPS site has been checked.

## Constraints

- Stack: React, Vite, TypeScript, Tailwind CSS, React Router, i18next/react-i18next, Lucide React.
- User-provided content is the source of truth. Unverified achievement claims remain unpublished. Unknown completed subjects and future plans are listed for follow-up, not invented.
- Keep the four requested languages even though the assignment requires English, Kazakh, and Russian and encourages additional languages.
- Respect semantic HTML, focus visibility, reduced motion, safe external links, no horizontal mobile overflow, and no private identifiers.
- InfinityFree requires a local production build upload; it does not build TypeScript on the host. Prepare a minimal `.htaccess` SPA fallback and verify it on the actual host.
- Preserve the current README and untracked AGENTS.md content after inspection; improve them as part of the implementation, without assuming the workspace is already a Vite application.

## Approaches

1. **Static React SPA with clean paths (selected):** React Router `BrowserRouter`, route-level page components, and an Apache `.htaccess` fallback to `index.html`. The user selected this routing approach. It gives readable URLs and fits the required React stack; direct URL refresh depends on the host rewrite being verified.
2. **Static SPA with hash URLs:** `HashRouter` avoids server rewrite configuration but produces fragment URLs and less polished sharing/metadata behavior. Not selected.
3. **Server-rendered or backend-dependent site:** adds hosting and operational needs that the static InfinityFree target does not support for this assignment. Excluded.

## Design decisions

- Keep content and translations data-driven, with one consistent key structure in four separate locale files.
- Build an original, lightweight Letter Glitch effect restricted to the home hero. Do not copy a third-party component; the linked ReactBits page is visual inspiration only.
- Use CSS and small React components for restrained typing/reveal/hover motion, with a reduced-motion path.
- A simulated terminal accepts only the listed command strings and derives answers from verified site data. It never invokes a shell or OS API.
- Project content candidates from inspection: `room-availability-checker` has an inspectable React/TypeScript implementation with time overlap checks, 120-minute duration validation, blocked-room handling, and capacity/equipment filters; the `machine_learning` repository contains coursework and a final student-grade regression notebook. Avoid claiming performance results without rechecking them. The `web-dev-project` README says Campus Marketplace (Angular/Django), while its frontend source includes event-management pages; reconcile its scope before describing it. The GitLab URL resolves to a profile, but no project details were available through the scan.
- Exclude the listed achievements pending confirmation of exact names, years, and stages. Exclude identifiers found in public coursework artifacts. Link to repositories only after checking their public state and intended disclosure.

## Known content gaps

- Completed subjects or selected learning portfolio, future study/career plans, and confirmed achievement details need user verification.
- The Campus Marketplace repository description/source discrepancy needs reconciliation.
- The GitLab profile has no verified project description in the inspected material.
- The assignment PDF requires a second-person manual review and six preserved meaningful AI exchanges; neither is to be fabricated. Record new AI interactions as they occur and leave reviewer evidence pending until an actual reviewer participates.

## Assignment context and delivery limits

The attached TSIS #01 PDF requires engineering evidence, at least 12 executed tests, a second-person manual review, AI-use evidence, a public HTTPS InfinityFree URL, and a 400–600 word reflection. Its stated deadline is December 6, 2026 at 23:59:59. Creating an account, uploading files, submitting work by email, or claiming a launch are separate actions; no credentials or public URL were supplied during Stage 1.

## Acceptance direction

The design is ready for implementation when the user approves this note and the accompanying implementation plan. Implementation completion is separate: all routes and four locales must work, evidence must reflect executed checks, and launch remains unclaimed until the public URL is tested.

## Stage 3 repository audit update (2026-12-06)

The read-only source audit is recorded in `docs/projects/repository-audit.md`. Public portfolio project cards are limited to the Smart Campus Room Availability Checker and the GitLab PostgreSQL API with blue-green deployment assignment. The machine-learning repository is held because it includes coursework PDFs and student identifiers; the Campus Marketplace source/README mismatch and contribution details are unresolved; a Vault API repository is held because an unauthenticated route returns Vault secret data; a Java university-system repository contains unverified demo-user records. These links are excluded from the public site until resolved.
