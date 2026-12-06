# Stage 3 implementation activity record

This is a contemporaneous activity record. It is not the final `03_AI_Evidence.pdf`; further evidence exchanges and any assignment packaging remain outstanding. Entries use only prompts, replies, and results actually visible in this session.

## Exchange 1 — Website implementation authorization

**Date:** 2026-12-06  
**Tool/model:** Codex, GPT-6 (model family shown in the session instructions).  
**User prompt (verbatim):**

> Stage 2 approved. Proceed to Stage 3 — Website Implementation.
>
> Use the approved design specification, Master Prompt, AGENTS.md, and implementation plan as the source of truth.
>
> Priorities:
>
> 1. Build a polished Home page with the developer-terminal hero, typing animation, and subtle Letter Glitch effect.
> 2. Implement all remaining pages with complete, truthful personal content.
> 3. Audit project repositories before writing project descriptions.
> 4. Implement the simulated terminal, including `football` and `ynwa` commands.
> 5. Complete all four language versions: English, Russian, Kazakh, and Simplified Chinese.
> 6. Add responsive interactions, Copy Email, external links, and the approved footer signature.
> 7. Preserve accessibility, reduced-motion support, and the dark monochrome visual identity.
>
> Keep football references subtle. Include Liverpool FC in Beyond Coding, not as the main visual theme.
>
> Do not publish unverified achievements or unsupported project claims.
>
> Work incrementally. Run tests, typecheck, and production build after meaningful changes. Update documentation and AI evidence with actual results.
>
> At the end of Stage 3, report changed files, verified functionality, test results, and unresolved issues. Stop before Stage 4 and wait for review.

**Assistant response and work:** The assistant first recorded that the repository audit and behavior checks were in progress. It then implemented the nine page routes and shared content data, four locale resources, inert terminal dispatch, hero motion components, and the Copy Email control. The assistant inspected public repositories before selecting the two project cards and recorded held repositories and reasons in `docs/projects/repository-audit.md`.

## Recorded implementation decisions

- Used the two inspected repositories only: the Smart Campus Room Availability Checker and the GitLab PostgreSQL API assignment. Kept the first card's context label neutral because the audit did not verify whether it was a personal or coursework project. Kept pipeline execution and production deployment claims out of the second description.
- Withheld achievement entries and omitted projects containing personal coursework identifiers, uncertain scope/contribution, unverified demo records, or a security issue. The audit details are internal documentation, not shown on the public pages.
- Made terminal input an explicit allowlist. The UI reads facts from typed portfolio data; it never calls a process, shell, filesystem, or operating-system command. `football` and `ynwa` return localized messages. History output follows a later language change.
- Kept the approved exact footer signature in every locale. Persisted only the selected language in local storage.
- Built the requested motion effects in original components; reduced-motion preference displays the full tagline immediately and stops Letter Glitch updates.
- Copy Email reports success only after the clipboard API resolves and shows a translated failure message if it is unavailable or rejects. The email link remains selectable.
- Corrected garbled text found in starter locale labels and stale test assertions while preserving their intended meaning.

## Test-driven changes and actual results

- Added tests for command parsing, terminal UI, page content, clipboard behavior, and reduced-motion behavior before completing the corresponding implementation. Initial runs failed because planned modules were not yet present and page routes still used placeholders.
- Integration runs then exposed a mismatched home heading expectation, duplicate education period display, locale-dependent accessible labels, and strict TypeScript type-only import requirements. These were corrected; the locale-aware tests now select controls by the active translation.
- Final observed `npm test -- --reporter=dot`: **9 test files passed; 55 tests passed; 0 failed**.
- Final observed `npm run typecheck`: **passed** (`tsc --noEmit`, no errors).
- Final observed `npm run build`: **passed** with Vite 8.4.1; the final bundle transformed 2,339 modules and included the Apache fallback file.
- A local Vite preview check returned HTTP 200 and the SPA root for all nine routes. This is not a public hosting check.
- Physical browser/device review, actual clipboard permissions, second-person review, and InfinityFree deployment remain unverified.

## Evidence still required

This log records the actual Stage 3 exchanges documented below. It does not claim the assignment's six-exchange AI evidence requirement, a second-person review, a public deployment, or Stage 4 verification is complete.

## Exchange 2 — Keep approved slogans language-independent

**Date:** 2026-12-06  
**Tool/model:** Codex, GPT-6 (model family shown in the session instructions).  
**User prompt (verbatim):**

> Keep "I make it happen and footer slogan." as a static, language-independent tagline.
>
> Requirements:
>
> - Do not translate it.
> - Do not change it when the user switches languages.
> - Display exactly "I make it happen." in every locale.
> - Keep it outside the i18next translation resources.
> - Add a test confirming that the tagline remains identical across all four languages.
>
> Apply this consistently wherever tagline appears.

**Assistant response and work:** The assistant stated it would keep the hero line and approved footer signature as fixed copy, move them to static site-copy data, remove locale entries, add a four-language regression test, and verify the change. It first changed the test and observed the expected failures: the slogan keys still existed in i18next, and metadata still included the slogan. It then added the non-translated static copy module, updated the Home page and Footer to read it, removed the tagline and footer signature from all locale resources, removed translated tagline text from locale metadata and the HTML description, and retained regression coverage for all four language selections.

**Verification after this change:** `npm test -- --reporter=dot` passed with 9 test files and 55 tests; `npm run typecheck` passed; `npm run build` passed. `git diff --check` found no whitespace errors (Git reported only the configured LF-to-CRLF working-copy notices).
