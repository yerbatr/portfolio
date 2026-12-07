# AI-assisted development evidence

**Purpose:** Source document for a later `03_AI_Evidence.pdf`. This report distinguishes verbatim prompts, owner-supplied conversation excerpts, and summaries of recorded implementation outcomes. It does not reconstruct missing assistant dialogue.

## 1. Introduction and AI tools used

The project logs identify Codex and, for some exchanges, GPT-6 as visible in the session instructions. Other historical entries do not identify the model; those are marked unknown. The preserved records describe AI use for planning, implementation, localization, testing, refactoring, quality review, and documentation. The owner remained responsible for content accuracy, privacy, and accepting or correcting implementation outcomes.

The complete exchange index is in the [AI interaction register](ai-interaction-register.md). Existing contemporaneous logs remain at [Stage 2](stage-2-implementation-log.md), [Stage 3](stage-3-implementation-log.md), [Stage 4 quality review](stage-4-quality-review-log.md), and [Stage 4.5 visual polish](stage-4-5-visual-polish-log.md).

## 2. Verified exchanges

The register contains six historical implementation/review exchanges, a separate Kinetic Text rejection decision record, and the current evidence-preparation exchange. The six historical prompts are preserved verbatim in contemporaneous logs or copied from preserved user messages. Their assistant outputs are recorded as contemporaneous work/result summaries supported by implementation and test records; full assistant response transcripts are not preserved. The Kinetic Text recommendation is an owner-supplied summary, while the owner's rejection is verbatim. No date or model is inferred for that decision.

| Exchange | Category and prompt source | Output/result record | Verification and evidence classification |
| --- | --- | --- | --- |
| EX-01 | Planning / requirements. Prompt verbatim in the Stage 2 activity log. | Stage 2 log records foundation work and implementation decisions; assistant prose is summarized, not transcribed. | Stage 2 test/build record. Prompt and outcome are documented; full assistant response unavailable. |
| EX-02 | Initial implementation / repository review. Prompt verbatim in the Stage 3 activity log. | Stage 3 log summarizes page, locale, terminal, contact, and repository-audit work. | Stage 3 test/build record and repository audit. Outcome summary, not a full assistant transcript. |
| EX-03 | Refactor / localization regression. Prompt verbatim in the Stage 3 activity log. | Stage 3 log records the static-copy proposal and implementation; assistant reply is summarized. | Cross-locale tagline test and Stage 3 test/build record. Outcome summary, not a full assistant transcript. |
| EX-04 | Testing, security, privacy, accessibility. Prompt copied verbatim from the preserved conversation record; interaction date not separately recorded. | Stage 4 activity log summarizes test, review, and `.htaccess` correction work. | Stage 4 quality record and traceability sources. Work summary, not a full assistant transcript. Stage 6 owner/reviewer outcomes are recorded separately. |
| EX-05 | One-page refactor / time-limited verification. Prompt copied verbatim from the preserved conversation; Stage 4.5 implementation log is dated 2026-12-06. | Stage 4.5 log summarizes one-page navigation and visual updates. | Log records build success and explicitly says browser review/test suite were skipped for that update. Not a full assistant transcript. |
| EX-06 | Test/debug and final verification. Prompt copied verbatim from the preserved conversation; date/model not recorded in its result artifact. | Previous-stage report and current source summarize test repairs, project/link corrections, and README edit. | Prior stage reported 72/72, typecheck, build, and diff check passed. Assistant response transcript is unavailable. |
| EX-07 | Current evidence-preparation task. Prompt verbatim in this conversation. | This register, source-level review, evidence table, and report update. | `git diff --check` is run for the documentation changes; this is not counted among the six historical implementation interactions. |
| DR-01 | Kinetic Text recommendation/owner decision. Recommendation is summarized from the owner's conversation record; rejection is verbatim. | Owner rejected the extra animation; Kinetic Text was not implemented. | Current Hero source and dependency manifest support the non-implementation result; original assistant response/date/model unavailable. |

Detailed entries, dates where recorded, tool/model visibility, changed files, and results are in the [register](ai-interaction-register.md).

## 3. Prompting and context engineering

Context engineering is evidenced directly in the preserved prompts: the user named the implementation plan/design as source of truth, selected React/Vite/TypeScript, specified BrowserRouter and four locales, constrained publication to verified facts, required repository audits, gave accessibility and privacy constraints, set test commands, and prohibited deployment or Git changes in several stages. Later instructions narrowed scope and corrected direction when the implementation changed, including the one-page navigation, removal of Hero ASCII, and strict quick-verification limits. This gave the assistant concrete repository constraints and acceptance checks rather than an open-ended request.

For EX-01–EX-03, the prompt and work summary are contemporaneous log entries. EX-04–EX-06 prompts were copied from preserved conversation messages; the associated logs/reports summarize work rather than preserving full assistant answers. No response summary is labeled as a verbatim assistant message.

## 4. Human verification and decision-making

Project descriptions were bounded by the repository audit; two repositories were selected and others held for privacy, security, scope, contribution, or data concerns. The simulated terminal was checked against a fixed command allowlist. Locale keys, project visibility, safe link attributes, static taglines, and local technology-icon paths have automated assertions. The latest confirmed automated result is 72/72 tests, typecheck passed, and production build passed, as recorded after the previous Stage 1 task and summarized in the [traceability matrix](../testing/traceability-matrix.md). These checks do not substitute for hosted or manual review.

The [agentic code review](agentic-code-review.md) documents current code evidence and the decisions supportable from project records. It distinguishes logged assistant implementation decisions from direct user requirements and from design alternatives whose AI authorship is not established. “Accepted” means implemented and retained in the project records/source; explicit owner approval wording is not preserved for every implementation choice.

## T7 evidence coverage and status

| Assignment requirement | Existing source and verified evidence | Limitation | Status |
| --- | --- | --- | --- |
| T7.1 — Six meaningful AI interactions with prompts, outputs, and explanations | Six historical records EX-01–EX-06 in the [register](ai-interaction-register.md), linked to Stage 2–4.5 logs, conversation prompts, source changes, and historical test results. Each entry explains the problem, AI use, implementation/result, and verification. | Prompts are verbatim in logs or copied from preserved user messages. Assistant outputs are work/result summaries; full assistant-response transcripts are not preserved. | **PARTIALLY EVIDENCED** — six interaction records exist, but the output record is summary-level. |
| T7.2 — Context engineering | Stage 2/3 prompts and the Stage 4/4.5 conversation prompts specify source documents, stack, factuality, repository audit, locale, accessibility, privacy, test, and scope constraints. See register EX-01–EX-06 and §3 above. | Some later conversation prompts are preserved here but not in contemporaneous AI logs; model/tool data is unavailable for some exchanges. | **EVIDENCED** |
| T7.3 — Three accepted, one corrected, one rejected recommendation | The [decision table](agentic-code-review.md#suggestion-and-decision-evidence) maps three retained implementation decisions to logs, code, and tests; one corrected one-page direction to source/logs; and the rejected Kinetic Text decision to the owner-preserved response and current Hero implementation. | Exact assistant wording is not preserved for accepted items A–C or the corrected suggestion. Kinetic Text's recommendation is a summary supplied by the owner; only the owner's rejection is verbatim. | **PARTIALLY EVIDENCED** — the corrected suggestion cannot be verified without its original AI recommendation. |
| Human decision and verification evidence | Owner constraints/rejections in preserved prompts and the Kinetic Text decision record; current source and historical tests/build results support implementation outcomes. Stage 6 records owner tests and the independent reviewer's overall “all passes” confirmation. | Accepted implementation choices are not accompanied by a separate owner approval statement in every case. Reviewer gave no per-test detail; those results do not substantiate AI decision records. | **PARTIALLY EVIDENCED** |

**Overall T7 status: NOT COMPLETE.** The corrected-suggestion requirement is partial, and historical assistant outputs are preserved as summaries rather than transcripts. Do not mark T7 complete unless the original corrected AI suggestion is recovered and either the missing assistant response records are supplied or the assignment owner confirms that the current summary-level output evidence meets T7.1.

## 5. Agentic Code Review

The source-level review covers assignment requirements, security/privacy, accessibility, maintainability, responsiveness, localization, links, assets, and deployment configuration. It finds no demonstrated broken local icon path in automated coverage but cannot confirm external link availability, every viewport behavior, translation quality, or live hosting. Owner checks and the independent reviewer's overall confirmation are recorded in Stage 6; the reviewer did not provide test-by-test observations. The owner now reports the site is deployed and HTTPS opens. The current evidence covers selected section hashes, Projects/Contact, RU/KK/ZH screenshots, and a reviewer-confirmed mobile visual review; exhaustive live-host checks remain incomplete.

The records support three accepted AI implementation decisions, with summary-level recommendation records and source/test evidence, plus one rejected Magic UI Kinetic Text recommendation. The recommendation wording is owner-supplied summary; the owner's response is verbatim: **“не так критично и без кинетического.”** Kinetic Text was not implemented. One corrected implementation direction is recorded, but its original AI suggestion is missing; therefore T7.3 remains **PARTIALLY EVIDENCED** and overall T7 is **NOT COMPLETE**.

## 6. Limitations and lessons learned

- Six historical exchanges have prompt records, meaningful result summaries, explanations, and implementation/verification references, but not full assistant response transcripts.
- The corrected-suggestion part of T7.3 remains incomplete because the original AI suggestion is not preserved. The rejected Kinetic Text decision is recorded from the owner-provided conversation history; its assistant wording is summary-only, and date/model are unavailable.
- The agentic code review is a source-level AI review, not an independent review. The separate reviewer reported “all passes” for REV-01–REV-05 but did not supply detailed observations, screenshots, device/viewport, or assistive technology. Deployment is reported complete, but live-host checks are only partially evidenced. An independent fetch attempt in this audit was inconclusive because available clients did not return page content.
- Owner confirmation is still needed for personal details intended for publication. Completed subjects, future plans, extracurricular activities, and achievements remain absent unless verified source material is provided.
- **Owner action for T7:** first, recover and provide the original AI suggestion that was later corrected (the route-based versus one-page direction). Second, if available, provide the saved assistant responses for EX-01–EX-06; otherwise ask the instructor whether the documented implementation/result summaries satisfy T7.1. If the corrected suggestion cannot be recovered, leave T7.3 marked partial. Do not reconstruct missing dialogue.

This Markdown file is prepared for later PDF export. **No PDF was generated in this stage.**
