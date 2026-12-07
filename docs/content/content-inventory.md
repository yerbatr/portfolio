# Content inventory

This inventory covers the required English, Russian, and Kazakh versions and records Simplified Chinese as an additional supported locale. User-facing translations are stored in `src/i18n/locales/{en,ru,kk,zh-CN}.json`; structured personal data is in `src/data/portfolio.ts`. Exact invariant copy is in `src/data/siteCopy.ts`. Translation key parity is tested, but key parity does not prove native-language quality.

Related records: [repository audit](../projects/repository-audit.md), [privacy assessment](../privacy/privacy-assessment.md), and [third-party notices](../third-party-notices.md).

| Content | English | Russian | Kazakh | Simplified Chinese | Source / owner | Publication note |
| --- | --- | --- | --- | --- | --- | --- |
| Name, role, short profile | Present | Present | Present | Present | Owner-supplied identity/profile in project specification and locale resources | Public portfolio identity; owner to confirm final wording. |
| Education: KBTU, major, dates, prior school | Present | Present | Present | Present | `src/data/portfolio.ts`, localized major and labels | Current code shows Software Engineering and “Computer Systems and Software”; confirm official major wording, study dates, and school naming before submission. GPA and private records omitted. |
| Completed subjects / learning portfolio | Not listed | Not listed | Not listed | Not listed | No verified content source found; spec marks subjects for follow-up | Pending owner-supplied list; do not infer subjects from project technologies. |
| Work experience | Present | Present | Present | Present | Two organization/role records in `src/data/portfolio.ts` and translations | The repo contains no employment letters or other supporting documents; publish only if owner confirms names, roles, and periods. |
| Projects | Two selected entries | Same two entries | Same two entries | Same two entries | `docs/projects/repository-audit.md` plus linked public repositories | Room checker and PostgreSQL API coursework only. Project descriptions must not claim real deployment or successful pipeline runs. |
| Held projects / achievements | Explicit empty-state message; held projects not shown | Present | Present | Present | Repository audit and locale JSON | No awards/results are listed; held repositories are omitted for documented privacy, scope, contribution, data, or security concerns. |
| Interests / extracurricular activities | Interests present; no separate activity record | Present | Present | Present | Owner-provided interest labels in portfolio data/translations | Includes travel, drawing, music, cultures, and Liverpool FC interest. Liverpool reference is confined to Beyond Coding. Separate extracurricular details are unavailable. |
| Future plans | Not listed | Not listed | Not listed | Not listed | No verified source found; design spec calls for follow-up | Pending owner input. |
| Contact details | Email and university email; GitHub, GitLab, LinkedIn | Labels localized | Labels localized | Labels localized | `src/data/portfolio.ts` | Public personal email and university email are exposed by design. Owner must confirm permission to keep both addresses public. No phone or postal address. |
| Exact tagline and footer signature | Exact static text | Same static text | Same static text | Same static text | `src/data/siteCopy.ts` | `I make it happen.` and `Built with code, coffee & a little bit of football. YNWA.` are language-independent invariants. |
| Fonts | Latin/Cyrillic subsets | Shared fonts | Shared fonts | System CJK fallback | `src/assets/fonts/`; full notices in `docs/third-party-notices.md` | Inter and JetBrains Mono are self-hosted OFL assets; Simplified Chinese uses system fallback. |
| Technology logos | SVG technology marks | Same non-translated marks | Same non-translated marks | Same non-translated marks | Local files in `public/tech-icons/`, sourced from Simple Icons | `docs/third-party-notices.md` records CC0 source/terms. Marks correspond to data and project technologies; trademarks remain with owners. |
| Letter Glitch component | Visual component | Locale-independent | Locale-independent | Locale-independent | Upstream React Bits source adapted locally; `src/components/vendor/LICENSE-letter-glitch.md` | Use the checked-in license notice; decorative canvas is not content. |

## Personal information classification

| Detail | Classification | Current handling |
| --- | --- | --- |
| Name, university, major, school, study period, experience, email, professional profile URLs | Public by site intent; owner confirmation still required for accuracy/continued publication | Displayed in portfolio. Do not add supporting private documents. |
| GPA, phone, home address, student numbers/IDs, private coursework PDFs, credentials | Private / omitted | Not intended for the public site. The repository audit specifically identifies student IDs and personal coursework PDFs in a held ML repository. |
| Achievements, completed subjects, future plans, separate extracurricular history | Unverified / not listed | Require owner-supplied supporting facts before publication. |
| Other people's photos or personal details | Not present | No permission evidence found; do not add without permission. |

## Third-party content and ownership

- No profile photograph, certificate image, or third-party person's photograph is currently included in the inventory inspected.
- Font licenses and Simple Icons attribution/license notes are recorded in `docs/third-party-notices.md`.
- The official Letter Glitch source has a checked-in license file. The exact upstream attribution is represented in source/notices; confirm all required notices remain in any source package.
- Project descriptions are derived from the repository audit, not from undocumented project claims.
