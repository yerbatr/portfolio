# Two-iteration backlog

This is an evidence-based planning view, not a claim that dated sprints or teacher checkpoints occurred. Iteration labels group the work for the assignment; no historical iteration dates are available. Status reflects current implementation or recorded evidence as of this documentation pass.

See [requirements](../requirements/requirements.md), [user stories](../requirements/user-stories.md), and the [traceability matrix](../testing/traceability-matrix.md).

| Iteration | Priority | Task ID | Work item / expected outcome | Status | Requirements |
| --- | --- | --- | --- | --- | --- |
| 1 | Must | I1-01 | Establish one-page scope, audience, constraints, and requirements baseline. | Done — documented in this pass; earlier approval checkpoint evidence unavailable | FR-01, FR-03, NFR-01–NFR-05 |
| 1 | Must | I1-02 | Define user stories with stable acceptance-criteria IDs. | Done — documented in this pass | FR-01–FR-10, NFR-01–NFR-09 |
| 1 | Must | I1-03 | Audit candidate project repositories and decide what can be linked safely. | Done — audit recorded; not a fresh external re-audit | FR-07, NFR-04, NFR-05 |
| 1 | Must | I1-04 | Specify the one-page sitemap and low-fidelity desktop/mobile layouts. | Done — documented in this pass from current source | FR-01, FR-02, NFR-01–NFR-03 |
| 1 | Must | I1-05 | Model use cases, components, and a key interaction in editable PlantUML. | Done — diagrams added in this pass | FR-02, FR-04, FR-05, NFR-07 |
| 1 | Should | I1-06 | Record content sources, privacy classifications, and asset licenses. | Done — risks and evidence limits are recorded | FR-03, FR-07, NFR-04, NFR-05 |
| 2 | Must | I2-01 | Implement the nine one-page sections and hash navigation. | Done — source and automated tests exist | FR-01, FR-02, FR-10 |
| 2 | Must | I2-02 | Implement four locales and saved language preference. | Done in source/key parity; independent translation review remains pending | FR-04, NFR-08 |
| 2 | Must | I2-03 | Publish factual education/profile content and audit-approved project links. | Partial — current supplied fields and two approved projects are present; missing completed subjects, future plans, and activities await owner evidence | FR-03, FR-07, FR-08 |
| 2 | Should | I2-04 | Add simulated terminal and clipboard email action. | Done — automated behavior covered | FR-05, FR-06, NFR-03, NFR-05 |
| 2 | Must | I2-05 | Run automated tests, typecheck, production build, and maintain traceability. | Done — latest confirmed 72/72 tests, typecheck, and build pass; evidence summarized in matrix | NFR-03, NFR-05–NFR-09 |
| 2 | Must | I2-06 | Complete manual cross-device and accessibility checks with a second person. | Partial - owner checks and REV-01--REV-05 overall review are recorded; REV-07 adds selected mobile visuals; per-test, screen-reader, and full viewport details remain unavailable | NFR-01--NFR-03, NFR-08 |
| 2 | Must | I2-07 | Deploy to the approved host, then independently verify HTTPS, each language, direct section links, and assets; capture launch evidence. | In Progress - owner reports deployment and HTTPS access; selected sections/locales/mobile screenshots are available; exhaustive independent host checks remain | FR-10, NFR-09 |
| 2 | Must | I2-08 | Preserve at least six meaningful AI exchanges and required suggestion evaluations. | In Progress — implementation logs exist, but the required six-exchange complete evidence package and accepted/corrected/rejected suggestion ledger are not established | NFR-07 |
| 2 | Must | I2-09 | Prepare submission PDFs, demo file, final release identifier, and 400-600-word reflection. | In Progress - four submission items and a 400-600-word reflection are prepared; final release identifier/date and complete T7 evidence remain | NFR-07, NFR-09 |

Teacher checkpoints: their required subjects are listed in the assignment PDF, but no checkpoint approvals or feedback records were found in the repository materials inspected. They remain unavailable; this backlog does not invent them.
