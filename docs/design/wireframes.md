# Low-fidelity wireframes

These are structural wireframes, not pixel specifications. They show the current one-page layout at a wide desktop and a narrow mobile viewport. Exact content and spacing are defined by the application source.

## Desktop

```text
+------------------------------------------------------------------+
| YN.                                               Language [EN v] |
+------------------------------------------------------------------+
| [Home] [About] [Education] [Experience] [Skills] [Projects] ...  | <- sticky tabs
| ================================================================> | <- scroll progress
+------------------------------------------------------------------+
|                                                                  |
|                         HOME / HERO                              |
|                Yerbatyr Nursultan                                |
|                I make it happen.                                 |
|           Role, short introduction, CTA links                     |
|             [Contact Me]       [View Projects]                    |
|                                                                  |
|       [Simulated terminal: output and command input]              |
+------------------------------------------------------------------+
| ABOUT                    | Education / experience data cards     |
+------------------------------------------------------------------+
| EDUCATION                | KBTU, major, dates; previous school    |
+------------------------------------------------------------------+
| EXPERIENCE               | Supplied roles                         |
+------------------------------------------------------------------+
| SKILLS                   | Seven technology groups                |
+------------------------------------------------------------------+
| PROJECTS                 | [Project card]       [Project card]    |
+------------------------------------------------------------------+
| ACHIEVEMENTS             | Empty state until verified             |
+------------------------------------------------------------------+
| BEYOND CODING            | Interest cards                         |
+------------------------------------------------------------------+
| CONTACT                  | Email / social links                   |
+------------------------------------------------------------------+
| Footer signature                                     [Back to top]|
+------------------------------------------------------------------+
```

## Mobile

```text
+------------------------------+
| YN.              Language v  |
+------------------------------+
| Home About Education ...  ->  | <- horizontally scrollable sticky tabs
| ============================> | <- progress
+------------------------------+
| HOME / HERO                  |
| Yerbatyr Nursultan           |
| I make it happen.            |
| Short introduction           |
| [Contact Me]                 |
| [View Projects]              |
|                              |
| [Simulated terminal]         |
| [command input] [Run]        |
+------------------------------+
| ABOUT                        |
| Profile content              |
+------------------------------+
| EDUCATION                    |
| KBTU / major / dates         |
| Previous school              |
+------------------------------+
| EXPERIENCE                   |
| Role                         |
| Role                         |
+------------------------------+
| SKILLS                       |
| Group card                   |
| Group card                   |
| ...                          |
+------------------------------+
| PROJECTS                     |
| Project card                 |
| Project card                 |
+------------------------------+
| ACHIEVEMENTS                 |
| Empty state                  |
+------------------------------+
| BEYOND CODING                |
| Interest card                |
+------------------------------+
| CONTACT                      |
| Email card                   |
| Social links                 |
+------------------------------+
| Footer signature             |
| Back to top                  |
+------------------------------+
```

Responsive behavior is implemented with CSS/Tailwind breakpoints. Owner checks and reviewer screenshots cover selected desktop/mobile layouts; these low-fidelity wireframes do not replace a full viewport/interaction review.

See the [current sitemap](sitemap.md) and [architecture notes](../architecture/architecture.md).
