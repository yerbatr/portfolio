# Repository audit for Stage 3 project content

**Audit date:** 2026-12-06  
**Method:** Read public repository READMEs, tracked source/configuration, representative tests, and available commit histories. Repository clones are in the system temporary folder only; no external repository was modified, built, or deployed. Findings below describe source inspection, not independently executed project tests.

## Selected public project cards

### Smart Campus Room Availability Checker

**Source:** <https://github.com/yerbatr/room-availability-checker>  
**Audited HEAD:** `1336c67` (`Merge pull request #3 from yerbatr/fix/duration-feedback`; 36 commits inspected).

The README and React/TypeScript source support these claims: users choose a room and time range; the app validates the request, caps a booking check at 120 minutes, detects overlapping bookings and blocked rooms, and filters rooms by capacity and equipment. The UI uses fictional room schedules. Tests exist for the booking rules, filters, and check flow. Technologies: React, TypeScript, Vite, Tailwind CSS, Vitest.

**Portfolio decision:** Include a link to the public repository. Do not claim a real campus deployment or production booking service.

### PostgreSQL API with blue-green deployment

**Source:** <https://gitlab.com/yerbatr/devops-assignments/-/tree/main/assignment-3>  
**Parent repository:** <https://gitlab.com/yerbatr/devops-assignments>  
**Audited HEAD:** `4512e7b` (`Fix rollback verif again`; 14 commits inspected).

The `assignment-3` README and source describe a FastAPI health/readiness API with PostgreSQL checks, Docker Compose deployment, a small Python router, GitLab CI/CD image build/push, blue-green candidate verification, route switching, and rollback checks. This is clearly identified as an assignment; no pipeline run or live deployment was independently verified. The only environment file tracked for this assignment is `.env.example`, which labels credentials as local-only examples; no `.env`, private key, or credential file was tracked in the audited tree.

**Portfolio decision:** Include it as coursework with source link and factual scope. Do not claim successful production deployment or pipeline execution.

## Excluded or held pending

### `machine_learning`

**Source:** <https://github.com/yerbatr/machine_learning>  
**Audited HEAD:** `ef9198f` (`final`; 3 commits inspected).

The repository contains machine-learning coursework and a math-grade regression notebook comparing Linear Regression, Decision Tree, KNN, and SVM/SVR approaches, with preprocessing and train/test evaluation code. It also contains multiple personal coursework PDFs, and the notebook identifies student contributors with student IDs.

**Decision:** Do not expose a portfolio link or repeat notebook identifiers until those files and identifiers are removed or the user confirms a reviewed, safe public project copy.

### `web-dev-project`

**Source:** <https://github.com/yerbatr/web-dev-project>  
**Audited HEAD:** `9d0e662` (`fix bugs`; 4 commits inspected).

The README calls it Campus Marketplace and lists Angular/Django REST Framework. The current frontend route table instead contains event browsing/detail, orders, login/registration, notifications, settings, and event-management routes; backend source has both marketplace and tickets/events modules, while some frontend listing types appear stale.

**Decision:** Do not describe or link it until the repository's final product name/scope and Yerbatyr's contribution are confirmed.

### GitLab `devops-api`

**Source:** <https://gitlab.com/yerbatr/devops-api>  
**Audited HEAD:** `2c9fb94`.

Source is a small FastAPI service that reads configuration from environment variables and connects to Vault. Its `/secret/database` GET route returns secret data and has no authentication/authorization in the inspected code.

**Decision:** Do not link it in a public portfolio until the endpoint is secured and reviewed. No secret value is reproduced here.

### GitHub `oop_project`

**Source:** <https://github.com/yerbatr/oop_project>  
**Audited HEAD:** `f507f1d`.

This is a Java command-line Research-Oriented University System with user/course/research modules and persisted demo records. Its tracked data includes users, marks, messages, and requests; the audit did not establish that all records are synthetic.

**Decision:** Hold the repository link until demo records are verified and cleaned.

### Other profile repositories

- GitHub `database`, `PP2`, and `Web-Dev` are collections of course labs/exercises rather than a single verified portfolio project; omit from project cards.
- GitHub `te-amo-` is a small static “Date” page and is not included as a professional project.
- GitLab `devops` has the default GitLab starter README and no application source at its inspected HEAD; omit.
- The repository link named `portfolio` is this current portfolio project, not a prior project.

## Content gates

- Public project cards in this stage use only the two selected entries above.
- Do not repeat student identifiers, private coursework PDFs, credentials, deployment claims, or unverified contributions.
- The excluded project findings are implementation review notes; they are not shown as warnings in the public UI.
