# AI interaction register

This register consolidates evidence already in the repository and the preserved conversation records. It distinguishes verbatim prompts from copied conversation text and response/result summaries. It does not recreate missing assistant transcripts. A “Response/result summary” is a recorded outcome checked against source, test records, or a prior-stage report; it is not a verbatim assistant message. The six historical entries EX-01–EX-06 have prompt records and outcome evidence, but complete assistant-response transcripts are not preserved for them.

## EX-01 — Requirements planning and project foundation

- **Date:** 2026-12-06 (recorded in source log).
- **Tool/model:** Codex; GPT-6 was visible in the session instructions, as recorded in the source log.
- **Problem / why AI was used:** Turn the approved portfolio specification into a maintainable React/Vite foundation and establish a repeatable implementation workflow.
- **Prompt:** **Verbatim.** The complete prompt is preserved in [Stage 2 implementation log, Exchange 1](stage-2-implementation-log.md#exchange-1--stage-2-approval-and-implementation-direction).
- **Response/result:** **Summary from contemporaneous log.** Implemented React/Vite/TypeScript foundation, shared route shell, four-language navigation, mobile menu, metadata updates, reduced-motion baseline, and Apache fallback. The log records dependency choices, TDD corrections, and test outcomes. Files/components: package/config, `src/`, `public/.htaccess`, and foundation tests. **Decision:** User-approved stack and clean-path deployment approach were implemented.
- **Verification:** [Stage 2 test record](../testing/stage-2-results.md) records 19 tests passed, typecheck/build passed, and local preview checks. Those are historical Stage 2 results, not current checks.
- **Category:** Planning/requirements analysis; initial project setup.

## EX-02 — Portfolio implementation and safe project selection

- **Date:** 2026-12-06 (recorded in source log).
- **Tool/model:** Codex, GPT-6 as recorded in the source log.
- **Problem / why AI was used:** Implement the portfolio sections, four locales, terminal, contact interaction, and truthful project cards from the approved requirements.
- **Prompt:** **Verbatim.** See [Stage 3 implementation log, Exchange 1](stage-3-implementation-log.md#exchange-1--website-implementation-authorization).
- **Response/result:** **Summary from contemporaneous log.** Implemented section components, shared portfolio data, four locale resources, allowlisted simulated terminal, Letter Glitch/typewriter, and Copy Email. Repository inspection selected the Smart Campus Room Availability Checker and PostgreSQL API coursework; other repositories were held for privacy, security, scope, contribution, or data concerns. Files/components: `src/pages/`, `src/components/`, `src/data/portfolio.ts`, `src/data/terminal.ts`, locales, tests, and [`repository-audit.md`](../projects/repository-audit.md). **Decision:** Audit-based exclusions and factual descriptions were retained.
- **Verification:** [Stage 3 test record](../testing/stage-3-results.md) reports 55 tests, typecheck/build, and local preview passed at that stage. This predates later one-page changes.
- **Category:** Initial implementation/code generation; privacy and repository review.

## EX-03 — Keep the hero tagline language-independent

- **Date:** 2026-12-06 (recorded in source log).
- **Tool/model:** Codex, GPT-6 as recorded in the source log.
- **Problem / why AI was used:** Prevent a fixed English tagline and footer signature from changing with locale selection.
- **Prompt:** **Verbatim.** See [Stage 3 implementation log, Exchange 2](stage-3-implementation-log.md#exchange-2--keep-approved-slogans-language-independent).
- **Response/result:** **Summary from contemporaneous log.** Moved exact copy to `src/data/siteCopy.ts`, removed those strings from locale resources/metadata, updated Home and Footer, and added a regression assertion across all four locales. **Decision:** The implementation approach was accepted; the user had specified the exact invariant.
- **Verification:** The source log records expected failing assertions before the change, then 55 tests, typecheck, and build passing. Current `tests/portfolioPages.test.tsx` checks the static tagline.
- **Category:** Refactoring; localization; regression testing.

## EX-04 — Quality, privacy, and accessibility review

- **Date:** Not separately recorded for the AI interaction. The related quality review is dated 2026-12-06.
- **Tool/model:** Not identified in the Stage 4 AI log; do not infer a model for this exchange.
- **Problem / why AI was used:** Review the portfolio for functional quality, security/privacy, accessibility, and verification gaps before release.
- **Prompt:** **Verbatim from the conversation record:**

  > Stage 4 approved. Proceed to Stage 4 — Testing, Security and Quality Review.
  >
  > Prioritize verification over adding new features.
  >
  > 1. Run the complete automated test suite, typecheck, production build, and npm audit.
  > 2. Review all nine routes in desktop and mobile viewports.
  > 3. Verify all four languages, including the static tagline "I make it happen.".
  > 4. Verify Letter Glitch rendering, performance, and reduced-motion behavior.
  > 5. Test terminal commands, unknown commands, football and YNWA Easter eggs.
  > 6. Test Copy Email and all external links.
  > 7. Review accessibility: keyboard navigation, focus states, semantic HTML, contrast, and screen-reader labels.
  > 8. Check privacy, dependencies, secrets, and accidental personal information.
  > 9. Verify all project descriptions against the actual repositories.
  > 10. Create at least 12 test cases and a requirements-to-tests traceability matrix.
  > 11. Prepare a manual review checklist for a second person.
  > 12. Inspect the complete Git diff, especially the unexplained AGENTS.md modification.
  >
  > Do not claim manual, second-person, or public-hosting tests have passed unless they were actually performed.
  >
  > Document defects, fixes, evidence, and remaining limitations.
  >
  > At the end of Stage 4, stop and report all results before proceeding to deployment.

- **Response/result:** **Summary from contemporaneous log.** Added regression assertions for small-text contrast and disclosure that room-checker schedules are fictional; corrected `public/.htaccess` to preserve existing files and fall back to `index.html`; reviewed repositories and worktree; documented manual-review limits and prepared an uncompleted second-person checklist. Affected files included the hosting rule, regression tests, and Stage 4 quality/traceability documentation. **Decision:** The fictional-schedule disclosure and documented evidence limits were retained. `AGENTS.md` was not altered during that review.
- **Verification:** [Stage 4 quality record](../testing/stage-4-quality-review.md) reports 56 tests then, typecheck/build passed, `npm audit` found zero vulnerabilities then, and local Vite preview checks. It explicitly leaves manual, second-person, and hosted checks pending. The latest result was later 72/72 in the Stage 1 task.
- **Category:** Testing/debugging; security/privacy/accessibility; code review.

## EX-05 — Convert the routed prototype into a one-page portfolio

- **Date:** 2026-12-06 (recorded in Stage 4.5 log).
- **Tool/model:** Not recorded in the Stage 4.5 log.
- **Problem / why AI was used:** Change the earlier nine-route composition to the approved continuous-scrolling page, add sticky hash navigation, and verify the build under a strict time limit.
- **Prompt:** **Verbatim from the conversation record (time-limited implementation instructions):**

  > ## 13. Fast verification only — strict time limit
  >
  > I have very limited time. Do NOT spend time on lengthy testing, browser previews, screenshot collection, visual audits, or extensive quality assurance.
  >
  > After implementation, perform ONLY these quick checks:
  >
  > 1. Run `npm run build`.
  > 2. Run TypeScript typecheck only if it is a separate, quick command.
  > 3. Fix critical errors that prevent the application from building or running.
  > 4. Inspect `git status` and the changed files.
  >
  > Do NOT:
  >
  > - Launch browser previews or browser automation.
  > - Take or collect screenshots.
  > - Test all nine sections manually.
  > - Perform desktop/tablet/mobile browser testing.
  > - Run lengthy test suites.
  > - Add new tests just for this visual update.
  > - Perform extended accessibility or performance audits.
  > - Spend time checking every locale manually.
  > - Repeat checks that have already passed in previous stages.
  >
  > If the build succeeds, consider implementation complete. If a quick check fails, fix only the issue directly related to your changes. Do not start an extended debugging or testing cycle.
  >
  > ## 14. Prioritized implementation
  >
  > Prioritize visible results over documentation and extensive verification.
  >
  > Implementation order:
  >
  > 1. Convert the website into one continuous scrolling page.
  > 2. Add sticky tabs with active-section highlighting.
  > 3. Implement smooth scrolling and URL hash navigation.
  > 4. Add a simple scroll-progress indicator.
  > 5. Replace the existing glitch effect with the React Bits Letter Glitch component.
  > 6. Add restrained ASCII illustrations.
  > 7. Improve the existing terminal.
  > 8. Apply selected Magic UI effects only where they noticeably improve the interface.
  > 9. Finish responsive CSS and visual polish.
  >
  > If time is limited, prioritize items 1–5. Do not sacrifice the main layout and navigation just to implement optional effects.
  >
  > ## 15. Completion report
  >
  > When finished, provide a short report containing:
  >
  > - Main changes implemented.
  > - Important files changed.
  > - Build result.
  > - Any remaining unfinished items.
  >
  > Do not create lengthy reports or additional documentation unless essential.
  >
  > Do not deploy, publish, push, or create commits automatically. Leave the working tree ready for my review.
  >
  > Time constraint: Deliver a working result as quickly as possible. A successful build and functional core layout are sufficient. Do not spend the remaining time on browser previews or exhaustive testing.

- **Response/result:** **Summary from contemporaneous log and current source.** Composed the nine section components in `src/pages/PortfolioPage.tsx`, added `src/components/SectionNavigation.tsx` with hashes/progress/active tracking, and redirected legacy section paths in `src/App.tsx`. A later owner refinement removed Hero ASCII and retained Letter Glitch; current tests assert Hero ASCII is absent. **Decision:** The earlier multi-page and Hero ASCII presentation were corrected/removed after user direction.
- **Verification:** Stage 4.5 log records production builds passed for the updates; it states no full browser review or test suite was run for the time-limited update. Current `tests/AppRoutes.test.tsx` and `tests/portfolioPages.test.tsx` cover one-page/hash behavior and the no-Hero-ASCII condition.
- **Category:** Refactoring; navigation; verification.

## EX-06 — Fix stale tests and genuine implementation issues

- **Date:** Not recorded in the Stage 1 result artifact.
- **Tool/model:** Not recorded for this interaction.
- **Problem / why AI was used:** Resolve the reported 25 failures without weakening tests; audit project cards, remove a broken LinkedIn icon reference, correct README wording, and preserve unrelated changes.
- **Prompt:** **Verbatim from the conversation record:**

  > ## TSIS #01 — Stage 1: Fix Current Project Issues
  >
  > Work on the existing portfolio repository based on the latest compliance audit.
  >
  > ### Tasks
  >
  > 1. Inspect and fix the 25 failing tests.
  >    - Current reported result: 46 passed, 25 failed, 71 total.
  >    - Update outdated assertions to match the actual one-page portfolio.
  >    - Do not weaken tests just to make them pass.
  >    - Fix genuine implementation bugs where found.
  > 2. Review project cards and repository links.
  >    - Inspect docs/projects/repository-audit.md.
  >    - Resolve the concerns about the Machine Learning project and Campus Marketplace.
  >    - Keep only projects that are safe and accurate to publish.
  >    - Do not invent project contributions or descriptions.
  > 3. Fix the missing LinkedIn icon reference.
  >    - Use a valid asset or remove the broken image reference.
  >    - Do not fabricate a logo.
  > 4. Correct README.md.
  >    - Remove the outdated claim that the Hero contains ASCII artwork.
  >    - Describe the current one-page portfolio accurately.
  > 5. Verify the current Git state.
  >    - Inspect HEAD, origin/main and all uncommitted changes.
  >    - Do not assume the branch is ahead or synchronized.
  >    - Do not alter existing commit history.
  >
  > ### Validation
  >
  > Run:
  >
  > - npm test
  > - npm run typecheck
  > - npm run build
  >
  > Report exact test results and remaining issues.
  >
  > ### Restrictions
  >
  > - Do not redesign the website.
  > - Do not add Kinetic Text.
  > - Do not deploy.
  > - Do not push.
  > - Do not commit.
  > - Preserve AGENTS.md and docs/visual-review/stage-4-5/ changes.

- **Response/result:** **Summary from the preceding Stage 1 report and current files; assistant response transcript not preserved in `docs/ai-evidence/`.** Updated stale tests to match one-page navigation, removed two held project cards and their locale descriptions, removed the missing LinkedIn icon mapping while retaining the text link, and corrected the README Hero description. Files: `tests/AppRoutes.test.tsx`, `tests/portfolioPages.test.tsx`, `tests/terminalUi.test.tsx`, `src/data/portfolio.ts`, four locale JSON files, `src/components/TechnologyMark.tsx`, and `README.md`. **Decision:** Existing one-page behavior was retained; tests were adjusted to assert it and genuine content/asset issues were fixed. No history changes were made.
- **Verification:** The previous stage reported **72/72 tests passed**, typecheck passed, build passed, and `git diff --check` passed. No commands were rerun for this evidence task.
- **Category:** Testing/debugging; content/privacy; accessibility/test maintenance; final verification.

## EX-07 — This AI evidence preparation

- **Date:** 2026-12-07 (current session date).
- **Tool/model:** Codex, GPT-6 is visible in the current session instructions.
- **Prompt:** **Verbatim** in the current conversation under “TSIS #01 — Stage 3: AI Evidence Documentation”.
- **Response/result:** This task audits existing AI logs and documentation, creates this register, an agentic review, and a PDF-ready Markdown report. It explicitly records missing historical material rather than filling gaps with reconstructed dialogue. This exchange is evidence of the current documentation pass, not a substitute for missing historical implementation exchanges.
- **Verification:** Relative links and source references were checked during this task; no application tests/build were run.
- **Category:** Evidence organization and final documentation review.

## DR-01 — Reject Magic UI Kinetic Text for the Hero

- **Date:** Not provided in the available record.
- **Tool/model:** Not provided; none inferred.
- **Problem / why AI was used:** Consider adding an interactive kinetic-weight effect to the Hero name heading.
- **AI recommendation:** Recorded from the conversation: “Use it as a subtle interactive accent on the portfolio name.” No date/model is assigned.
- **Owner decision:** Rejected. **Owner's actual response (verbatim):** “не так критично и без кинетического.”
- **Reason:** The effect was not important enough to justify another animation; the owner preferred the existing Hero design without Kinetic Text.
- **Result:** Kinetic Text was not implemented. The current Hero retains the existing design and Letter Glitch without this effect. Evidence: `src/pages/HomePage.tsx` and the absence of a Kinetic Text integration in `package.json`.
- **Verification:** Source and dependency manifest were inspected during this evidence update. No app code was changed.
- **Record limitation:** The recommendation is a summary provided by the owner; the original assistant response and interaction date/model are not available in the preserved project logs.

## Evidence count and limits

There are **six historical implementation/review records** (EX-01–EX-06). Their prompts are verbatim in contemporaneous logs or copied from preserved user messages; each has an outcome summary and source/test references. Complete assistant response transcripts are not preserved. EX-01–EX-03 are in the Stage 2/3 logs; EX-04–EX-06 combine the Stage 4/4.5 records and conversation prompts with documented outcomes. DR-01 separately records the Kinetic Text recommendation as an owner-supplied summary and the owner's rejection verbatim; its date/model and original assistant response are unavailable. EX-07 is this current evidence-preparation interaction and is not counted among the six historical records. See the [PDF-ready report](ai-evidence-report.md) for the T7 assessment.
