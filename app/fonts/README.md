# Brand fonts

## Active fonts

| File | Family | Weights | Source |
|---|---|---|---|
| `atkinson-hyperlegible-400.woff2` | Atkinson Hyperlegible | 400 | Google Fonts |
| `atkinson-hyperlegible-700.woff2` | Atkinson Hyperlegible | 700 | Google Fonts |

Atkinson Hyperlegible comes from the Braille Institute. It helps readers with
dyslexia and low vision. It uses the
[SIL Open Font License 1.1](https://openfontlicense.org/).

The site loads these files with `next/font/local` in `app/layout.tsx`. The
reader toolbar can switch the page to a Verdana system stack. That option
downloads no extra font files.

## Legacy files

| File | Family | Status |
|---|---|---|
| `cabinet-grotesk-variable.woff2` | Cabinet Grotesk | Archived |
| `clash-display-variable.woff2` | Clash Display | Archived |

These families came from the Fontshare CDN. The
[Fontshare Free Font License](https://www.fontshare.com/licenses/ffl) covers them.
The site no longer loads them for body copy. The BDA typography rules favour
a single, evenly spaced, dyslexia-friendly sans-serif.

Use these font files only in this project.
