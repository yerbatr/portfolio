# Sitemap — current one-page implementation

The current site is a single route at `/` with nine in-page sections. The clean paths `/about`, `/education`, `/experience`, `/skills`, `/projects`, `/achievements`, `/beyond-coding`, and `/contact` are compatibility redirects to corresponding hashes; they are not separate content pages. Unknown paths render a not-found page.

```text
Portfolio (/)
├── Header
│   ├── Home brand link
│   └── Language selector: EN / RU / KK / 简体中文
├── Sticky section navigation
│   ├── #home
│   ├── #about
│   ├── #education
│   ├── #experience
│   ├── #skills
│   ├── #projects
│   ├── #achievements
│   ├── #beyond-coding
│   └── #contact
├── Main
│   ├── Home: identity, tagline, actions, Letter Glitch, simulated terminal
│   ├── About: profile summary
│   ├── Education: KBTU, major, study period, previous school
│   ├── Experience: supplied role entries
│   ├── Skills: seven technology groups
│   ├── Projects: two audit-approved repositories
│   ├── Achievements: explicit empty state
│   ├── Beyond Coding: interests, including a restrained Liverpool FC reference
│   └── Contact: email, copy action, and social profiles
└── Footer: exact signature and back-to-top link
```

**Hash navigation:** `/#projects` is a direct link to the Projects section. Scrolling updates the current hash and active tab. Legacy clean section paths redirect to hashes.

Related files: `src/App.tsx`, `src/components/SectionNavigation.tsx`, `src/pages/PortfolioPage.tsx`, `src/layouts/SiteLayout.tsx`.

See the [low-fidelity wireframes](wireframes.md) and [architecture notes](../architecture/architecture.md).
