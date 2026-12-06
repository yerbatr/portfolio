# Third-party notices

## React Bits — Letter Glitch

- Component: `LetterGlitch-TS-TW`
- Source registry: https://reactbits.dev/r/LetterGlitch-TS-TW.json
- License source: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
- Retrieved: 2026-12-06
- Vendored source SHA-256: `e45a687b8d3632724158e9c74d87c7f32a1cf92b1b9e61bca1792f48e3bdfaae`
- Local source and complete license: `src/components/vendor/LetterGlitch.tsx` and `src/components/vendor/LICENSE-letter-glitch.md`.
- Rendering: WebGL2 with GLSL shaders. Its internal 2D canvas contexts build the glyph atlas and parse color values; they do not render a Canvas 2D fallback.
- Adaptation: the portfolio wrapper provides a restrained monochrome palette, reduced-motion settings, responsive full-hero placement, and an explicit reduced-motion remount when the system preference changes.
- Runtime dependencies: none.

The upstream component is licensed under MIT + Commons Clause. The full upstream copyright, permission, and Commons Clause notice is retained beside the vendored source. The Commons Clause allows use as part of this website and prohibits selling, sublicensing, or redistributing the component itself separately.

## Inter

- Font: Inter variable, normal style, weights 100–900; local Latin, Cyrillic, and Cyrillic Extended WOFF2 subsets.
- Source: Google Fonts CSS API, served from `fonts.gstatic.com` as Inter v20; fetched 2026-12-06.
- Project: https://github.com/rsms/inter
- License: SIL Open Font License 1.1, copyright 2020 The Inter Project Authors.
- Full notice: `src/assets/fonts/OFL-Inter.txt`.

## JetBrains Mono

- Font: JetBrains Mono variable, normal style, weights 100–800; local Latin, Cyrillic, and Cyrillic Extended WOFF2 subsets.
- Source: Google Fonts CSS API, served from `fonts.gstatic.com` as JetBrains Mono v24; fetched 2026-12-06.
- Project: https://github.com/JetBrains/JetBrainsMono
- License: SIL Open Font License 1.1, copyright 2020 The JetBrains Mono Project Authors.
- Full notice: `src/assets/fonts/OFL-JetBrains-Mono.txt`.

Inter and JetBrains Mono use self-hosted files with `font-display: swap`. Simplified Chinese uses the system CJK font fallback, so no full CJK font is bundled.

## Simple Icons

- Technology marks: locally hosted SVG files from Simple Icons.
- Source: https://github.com/simple-icons/simple-icons
- License: CC0 1.0 Universal. The trademarks remain the property of their respective owners.
- Runtime: SVGs are served from `public/tech-icons`; there are no runtime CDN requests.
