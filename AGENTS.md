
# AGENTS.md

## Project overview

This repository contains the personal portfolio website of Yerbatyr Nursultan.

The project is part of the KBTU Software Engineering TSIS #01 assignment.

The goal is to build an original, responsive, accessible, multilingual developer portfolio and document the engineering process.

## Technology stack

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router
- i18next / react-i18next
- Lucide React

Use the existing project configuration where possible. Do not replace working dependencies or configuration without a clear reason.

## Core rules

1. Inspect existing files before modifying them.
2. Do not overwrite existing work without understanding its purpose.
3. Use TypeScript and maintain strict typing.
4. Prefer reusable components and clear separation of concerns.
5. Keep components small and maintainable.
6. Avoid unnecessary dependencies.
7. Do not use fabricated content, statistics, achievements, or project descriptions.
8. Do not publish private personal information.
9. Do not commit secrets, credentials, or API keys.
10. Do not claim tests or deployment succeeded unless verified.

## Personal information

Use only the personal information supplied in the project specification.

Do not invent:
- Work experience
- Competition results
- Awards
- Project functionality
- Technical proficiency levels
- Education details

If information is missing, mark it as requiring verification instead of making assumptions.

Do not publish GPA, private documents, phone numbers, or home address.
### Footer signature

Use this exact phrase in every language version:

Built with code, coffee & a little bit of football. YNWA.

Do not translate or modify this signature.

## Architecture

Use React Router for the following routes:

- /
- /about
- /education
- /experience
- /skills
- /projects
- /achievements
- /beyond-coding
- /contact

Keep shared components separate from page components.

Recommended structure:

src/
  components/
  pages/
  layouts/
  hooks/
  data/
  i18n/
  styles/
  assets/
  types/

Adjust the structure only when there is a clear architectural reason.

## Internationalization

The website supports exactly four languages:

- English (default)
- Russian
- Kazakh
- Simplified Chinese

Rules:
- Do not hardcode user-facing text inside components.
- Use translation files.
- Keep translation keys consistent across languages.
- Translate navigation, buttons, terminal messages, metadata, and error messages.
- Preserve technical names and repository names where appropriate.
- Save language preference in local storage.
- Use UTF-8 encoding.

## Design system

Visual direction: Modern Premium Developer Portfolio.

- Dark monochrome interface.
- White and grey typography.
- Inter or Manrope for general text.
- JetBrains Mono for technical elements.
- Subtle ASCII accents.
- Letter Glitch effect on the hero only.
- Balanced animations.
- Responsive desktop and mobile layouts.

Avoid:
- Excessive gradients.
- Unnecessary colors.
- Excessive glowing effects.
- Overloaded terminal aesthetics.
- Decorative elements that reduce readability.

Respect prefers-reduced-motion.

## Interactive terminal

The terminal is simulated and must never execute actual operating-system commands.

Supported commands:

- help
- whoami
- about
- skills
- projects
- education
- contact
- clear

Use actual website data for command output.

Support all four languages and provide a helpful response for unknown commands.

## Code quality

- Use semantic HTML.
- Use accessible labels and keyboard navigation.
- Maintain visible focus states.
- Avoid duplicated logic.
- Avoid `any` unless justified.
- Handle errors gracefully.
- Keep styles consistent.
- Remove unused imports and dead code.
- Avoid unnecessary console output.
- Do not introduce linting or TypeScript errors.

## Security and privacy

- Never expose secrets or credentials.
- Do not add fake authentication.
- Do not create a non-functional contact form that claims to send messages.
- Validate external links and use safe link attributes.
- Review dependencies before adding them.
- Do not store sensitive personal information in local storage.

## Testing

Test:
- All routes and navigation.
- Language switching.
- Translation completeness.
- Terminal commands.
- Copy Email.
- Responsive layouts.
- Keyboard accessibility.
- Reduced-motion behavior.
- Broken links and missing assets.
- Production build.
- Static-hosting route behavior.

Never report a test as passed unless it was executed.

Maintain a test traceability document linking requirements to test cases and results.

## UML and documentation

Use PlantUML for all UML diagrams.

Required files:

- docs/uml/use-case-diagram.puml
- docs/uml/component-diagram.puml
- docs/uml/sequence-diagram.puml

Maintain:
- README.md
- AGENTS.md
- Requirements documentation
- Sitemap and wireframes
- Architecture documentation
- Privacy and ethical review
- Testing documentation
- Deployment instructions
- AI evidence

Do not use Mermaid for UML diagrams.

## Git commit workflow

Create regular, meaningful Git commits throughout development.

Identity:
- Author name: Yerbatyr Nursultan
- Use the Git email configured in the repository.
- Never change Git identity without permission.

Commit rules:
1. Commit after each logically completed feature or development milestone.
2. Do not wait until the entire project is finished.
3. Run relevant tests before committing.
4. Review git diff before every commit.
5. Never commit broken or unfinished work unless explicitly requested.
6. Never commit secrets, credentials, generated temporary files, or personal documents.
7. Use clear conventional commit messages.

Examples:
- feat: add responsive home page
- feat: implement interactive terminal
- feat: add multilingual project cards
- feat: add Liverpool football Easter eggs
- fix: preserve static tagline across locales
- test: add language switching tests
- docs: add PlantUML diagrams
- chore: prepare InfinityFree deployment

After each commit:
- Report the commit hash.
- Summarize the changes.
- Report test results.

Do not fabricate commits, backdate commits, or rewrite commit history to simulate activity.
Never push to a remote repository without explicit approval.

## Deployment

The target hosting provider is InfinityFree.

The application must work as a static Vite production build.

Check routing, asset paths, HTTPS, and all four languages.

Document any hosting limitations and required configuration.

Do not claim that the website is deployed until the public URL has been tested.

## Working process

Work in stages:

1. Inspect and plan.
2. Set up the project foundation.
3. Implement the main website.
4. Test and improve quality.
5. Complete documentation and AI evidence.
6. Prepare and verify deployment.

At the end of each stage, report:

- What was completed.
- Files created or modified.
- Tests executed and actual results.
- Remaining issues.
- Next steps.

Do not skip stages or silently ignore assignment requirements.


## Public-facing project presentation

The public GitHub repository must look like a professional personal portfolio project.

Rules:
- Do not mention TSIS, university assignments, coursework, grading, or academic assessment in the public README.
- Do not describe the website as a university assignment.
- Do not include assignment numbers, teacher instructions, grading criteria, or submission details in public-facing documentation.
- Present the project as an independently developed personal portfolio.
- Keep README focused on the product: overview, features, technology stack, project structure, local setup, and deployment.
- Keep assignment-specific evidence, reflections, rubrics, and AI interaction records in the separate documentation required for submission.
- Do not remove or omit documents that are explicitly required by the assignment.
- Before publishing, review README, repository description, commit messages, and public documentation for accidental academic references.


## Stage 2 implementation notes

- The application uses React + Vite + TypeScript, Tailwind CSS, React Router `BrowserRouter`, and i18next.
- Supported locales are `en` (default), `ru`, `kk`, and `zh-CN`; shared navigation and metadata live in locale JSON files under `src/i18n/locales/`.
- Run `npm test`, `npm run typecheck`, and `npm run build` to check the foundation.
- Deploy the generated `dist/` contents to the hosting root. `public/.htaccess` provides the clean-path fallback and preserves direct requests to existing files/directories.
- Keep the exact footer signature in every locale: `Built with code, coffee & a little bit of football. YNWA.`
