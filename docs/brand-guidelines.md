# Ayoub Belyamane — Brand Guidelines

Source of truth for the personal portfolio at `belyamaneayoub.vercel.app`.
Implementation source of truth for color and type tokens: `tailwind.config.js`.

## 1. Brand core

| Item | Value |
|---|---|
| Brand name | Ayoub Belyamane |
| Short name | Ayoub |
| Role | Full-stack and applied AI engineer |
| Location | Rabat, Morocco |
| Core promise | I build scalable microservices and large language model (LLM) workflows with measurable outcomes. |
| Primary audience | Recruiters, engineering leads, and technical collaborators |

### Positioning

1 person, 2 views. Recruiters see impact and experience first. Engineers see
technologies and architecture first. Both views share a single brand: direct,
evidence-led, and technically specific.

## 2. Logo and mark

The mark is a rounded-square monogram: a white "A" with an accent crossbar on Primary 600.

| Asset | Path |
|---|---|
| Mark (SVG) | `public/brand/mark.svg` |
| Browser icon | `app/icon.svg`, `app/favicon.ico` |
| Apple touch icon | `app/apple-icon.png` |

Rules:

- Keep the mark at 24 px or larger. Keep its shape, colors, and effects unchanged.
- Keep clear space of at least half the mark's width on every side.
- Keep the Primary 600 tile on dark surfaces.
- Set the wordmark in Atkinson Hyperlegible bold. Use "Ayoub Belyamane" at `sm` and above, and "Ayoub" below that.
- Use the current mark and wordmark. Retire the old `cajty` wordmark and the SVGRepo icon.

## 3. Color

Tailwind token families are authoritative. Use these tokens in new interfaces.
Prefer them over raw Tailwind `blue`, `gray`, `cyan`, `emerald`, `amber`, or
`red` utilities.

| Label | Hex |
|---|---|
| Primary Color | #2563EB |
| Secondary Color | #06B6D4 |
| Accent Color | #67E8F9 |

### Primary Colors

| Token | Hex | Use |
|---|---|---|
| `primary-50` | `#EFF6FF` | Tinted surfaces |
| `primary-100` | `#DBEAFE` | Subtle fills |
| `primary-300` | `#93C5FD` | Accents on dark |
| `primary-400` | `#60A5FA` | Text/icons on dark |
| `primary-500` | `#3B82F6` | Decorative accents |
| `primary-600` | `#2563EB` | Brand base, focus rings |
| `primary-700` | `#1D4ED8` | Solid buttons, links, emphasis |
| `primary-800` | `#1E40AF` | Button hover |
| `primary-950` | `#172554` | Deep tinted surfaces |

### Secondary Colors

| Token | Hex | Use |
|---|---|---|
| `accent-300` | `#67E8F9` | Mark detail, small highlights |
| `accent-500` | `#06B6D4` | Gradient mid-stop |
| `accent-700` | `#0E7490` | Gradient end under white text |

Accent is a support color. Keep accent off light-surface body text and off
solid buttons with white text.

### Neutral Colors

The neutral ramp is a warm, low-glare paper palette. The CSS variables in
`app/globals.css` define it, so the reader toolbar can retint surfaces. Use warm
paper colors, and keep pure black text off pure white backgrounds.

| Token | Hex | Use |
|---|---|---|
| `neutral-50` | `#FAF8F5` | Raised paper: cards, toolbar, header |
| `neutral-100` | `#F4F1EA` | Page paper |
| `neutral-200` | `#E2DBD0` | Borders, dividers |
| `neutral-300` | `#C5BCAF` | Strong borders |
| `neutral-400` | `#9A9185` | Decorative icons only; not body text |
| `neutral-500` | `#6D655A` | Secondary text |
| `neutral-600` | `#4F4A42` | Body text |
| `neutral-700` | `#443E36` | Dark-mode borders |
| `neutral-800` | `#2E2A25` | Dark-mode panels |
| `neutral-900` | `#1E1C19` | Headings, dark-mode page |
| `neutral-950` | `#171512` | Dark-mode deepest surface |

Dark mode uses the same ramp in reverse: page `#1B1916`, raised panels `#26231E`,
text `#F4F1EA`, and secondary text `#B0A697`.

The reader toolbar offers three tints for the light theme. They only change the
surface variables, never the text variables:

| Tint | Page | Raised |
|---|---|---|
| Cream (default) | `#F4F1EA` | `#FAF8F5` |
| Soft yellow | `#FBF6DF` | `#FFFCF0` |
| Soft blue | `#EEF3F8` | `#FAFCFF` |

### Semantic Colors

| Role | Token family | Source |
|---|---|---|
| Success | `success-*` | Emerald scale |
| Warning / award | `warning-*` | Amber scale |
| Error / destructive | `danger-*` | Red scale |

### Surfaces

- Keep body text on flat, solid warm surfaces. Place gradients, background images,
  textures, and busy patterns outside text areas.
- Place project images and certificates beside or above copy.
- Keep gradients behind non-text ornament. Check contrast before you add one.

## 4. Typography

The site follows British Dyslexia Association (BDA) guidance and Web Content
Accessibility Guidelines (WCAG) 2.2 text spacing rules. The site uses a single,
evenly spaced sans-serif family for headings and body copy.

| Role | Family | Source | Usage |
|---|---|---|---|
| Body and headings | Atkinson Hyperlegible (400/700) | Google Fonts, SIL Open Font License 1.1 | Everything |
| Reader fallback | Verdana → Tahoma → Arial | System | Optional override in the reader toolbar |
| Mono | System monospace stack | Platform | Code only; uses platform fonts |

### Font Stack

- **Body and headings:** 'Atkinson Hyperlegible', Verdana, Tahoma, Arial, sans-serif
- **Mono:** ui-monospace, SFMono-Regular, Menlo, monospace

The site loads fonts with `next/font/local` from `app/fonts/`. Use
`font-heading`, `font-sans`, or `font-mono` in new code. Keep the family names
inside the font setup.

Rules:

- Keep body size at `1rem` or larger (16 px). Use `1.125rem` (18 px) for lead
  paragraphs.
- Make headings at least 20% larger than body text. Use `font-weight: 700` and
  line-height 1.2–1.3. Use bold for emphasis, keep sentence case, and reserve
  underlines for links.
- Keep body line-height at `1.6`, letter-spacing at `0.05em`, and word-spacing at
  `0.18em`. Keep word-spacing at 3.5× the letter-spacing or more.
- Use at least `1.5em` between paragraphs.
- Constrain prose to `65ch` (`max-w-prose` / `.prose-readable`).
- Align text left. Keep justification off.
- Use `text-neutral-600` on light and `text-neutral-300` on dark.
- Keep emoji out of body copy. The hero greeting may include 1 emoji when the
  copy explicitly includes it.

## 5. Voice and terminology

Write in the first person for your own work. Address the reader as "you" in
prompts and instructions. Keep sentences short and active.

### Brand personality

| Trait | Expression |
|---|---|
| **Direct** | Say the thing plainly. Lead with the outcome. |
| **Evidence-led** | Put a number, a system, or a shipped artifact behind every claim. |
| **Calm** | Use facts, not hype. |
| **Technical** | Name the technology, the constraint, and the trade-off. |
| **Human** | Use first person and contractions. Add 1 warm greeting. |

### Plain-language rules

- **Use active voice:** Write "I built the dashboard", not "The dashboard was built".
- **Keep sentences short:** Use 15–20 words maximum. Give each sentence 1 idea.
- **Lead with the point:** Put the action, answer, or result first.
- **Choose everyday words:** Use "use", "start", and "help". Prefer them over "utilize", "commence", and "facilitate".
- **Use 1 name:** Call each feature by the same name everywhere.
- **Explain acronyms:** Spell out each abbreviation on first use. Avoid an abbreviation when it appears fewer than 3 times.
- **Stay literal:** Keep idioms, sarcasm, and metaphors out of copy.
- **Use digits:** Write 2, 15, and 24 as digits.
- **Write full dates:** Write "30 November 2026", not "30/11/26".
- **Start instructions with a verb:** Write "Click Save", "Select your plan", or "Check your inbox".
- **Use positive phrasing:** Write "Enter your email to continue", not "Do not proceed unless you enter an email".
- **Add bold anchors:** Bold the first 2–4 words of each bullet. Use bold for emphasis, and keep italics and all-caps emphasis off.
- **Use lists:** Use vertical bullets for 3 or more items. Use numbers only for steps.
- **Keep paragraphs short:** Limit each paragraph to 3–4 lines and 40–60 words.

### Terminology

| Use | Avoid |
|---|---|
| Full-stack | Full Stack, fullstack |
| Frontend | Front-end, front end |
| Backend | Back-end, back end |
| CV | Resume, résumé |
| Applied AI | AI-powered everything |
| Case study | Portfolio piece |
| Live demo | Live preview, demo link |
| large language model (LLM) | LLM without an explanation |
| artificial intelligence (AI) | AI without an explanation |

- English and French are first-class. Keep both versions in `src/i18n/translations.ts`. The `Copy` type enforces key parity.
- Address the reader directly ("you") in prompts and forms. Describe your work in the first person ("I built").
- Use sentence case for body copy and headings.
- Keep emoji out of facts, cards, buttons, and metadata. The hero greeting may include 1 emoji when the copy explicitly includes it.
- Localize number separators: `2,500` in English and `2 500` in French.

## 6. Imagery and assets

### Naming

- Use kebab-case and descriptive names. Keep vendor suffixes and dates out of runtime asset names.
- The bundled `validate-asset.cjs` checker expects marketing-campaign names (`type_campaign_description_YYYYMMDD`). Use the rules below for runtime web assets.
- `public/skills/` — technology icons, named after the technology (`nextjs.svg`, `scikit-learn.svg`).
- `public/companies/` — `<company>-logo.webp`.
- `public/projects/` — `<project>-cover.png`, `<project>-certificate.png`, `<project>-certificate.pdf`.
- `public/brand/` — brand-owned assets (`mark.svg`, `og-image.jpg`).
- `public/documents/` — downloadable documents (`ayoub-belyamane-cv.pdf`).

### Formats

- Logos: SVG first; otherwise WebP/PNG at 2× the largest rendered size.
- Photos: WebP, 2× the largest rendered size.
- Certificates: PDF as the full-resolution source; WebP as the on-page preview.
- Open Graph: 1200 × 630 JPEG/PNG, under 300 KB, brand mark + name + role + site URL.

### Manifest

Register every asset under `public/` in `.assets/manifest.json`. Add the path, type, format, dimensions, tags, and approval status. Add new entries when assets change.

## 7. Accessibility

The site targets BDA dyslexia-friendly design guidance and WCAG 2.2 AA.

- Use at least 4.5:1 contrast for normal text and 3:1 for large text (24 px or
  more, or 18.66 px bold or more).
- Use the warm paper palette above. Keep pure `#000000` off `#FFFFFF`.
- Use `primary-700` with white text for solid primary buttons, and `primary-800`
  on hover. Use `primary-700` links on light and `primary-300` links on dark.
- Use a `primary-600` / `primary-400` focus ring with a 2 px offset on the
  surface color.
- Pair state with more than color. Use `aria-pressed` with a visible check icon,
  and give every pressed filter a text label.
- Keep interaction targets at 44 × 44 px or larger (`min-h-11`).
- Open dialogs only after a user action. The audience chooser opens from the
  header control. Keep video, carousels, and animation paused until the user
  starts them.
- Keep body copy left-aligned, single-column, and at `65ch` or less. Keep
  paragraphs short and scannable.
- Give every form control a visible `<label>` or `<legend>` text. Use placeholder
  text as a hint, not as the only label.
- Respect `prefers-reduced-motion`. Reduce or remove motion on request.

### Reader toolbar

Every page includes a visible reading toolbar (`#reading-options`) that lets
visitors:

- Scale text to 100%, 112.5%, or 125%.
- Choose a cream, soft-yellow, or soft-blue background tint.
- Switch between Atkinson Hyperlegible and a Verdana system stack.

The site saves preferences in `localStorage` (`portfolio-reader-options`). A small
inline script in `app/layout.tsx` applies them before first paint.

## 8. Localization

- Use 1 URL per page. The site stores the language preference in the `portfolio-language` cookie and localStorage.
- The server renders `<html lang>` from the cookie. A pre-hydration script provides a fallback.
- The default language is English. Translate every string into French.
- Publish `og:locale:alternate` after French routes exist.

## 9. Implementation map

| Concern | File |
|---|---|
| Color, type, spacing tokens | `tailwind.config.js` |
| Warm surface variables, tints, reader font-size steps | `app/globals.css` |
| Reader toolbar and preferences | `src/components/reader/ReaderToolbar.tsx`, `ReaderProvider.tsx` |
| Non-Tailwind colors (email, metadata) | `src/lib/brand.ts` |
| Fonts | `app/fonts/` + `app/layout.tsx` |
| Logo | `public/brand/mark.svg` + `src/components/layout/BrandMark.tsx` |
| Copy and terminology | `src/i18n/translations.ts` |
| Asset registry | `.assets/manifest.json` |

## 10. Approval checklist

- [ ] Uses only tokenized colors and font utilities
- [ ] Logo and wordmark match this document
- [ ] Copy follows the terminology table and plain-language rules
- [ ] Both English and French updated
- [ ] Contrast passes AA and keeps pure black off pure white
- [ ] Body copy is left-aligned, single-column, and at `65ch` or less
- [ ] Bold marks emphasis; italics, all-caps sentences, and non-link underlines stay off
- [ ] Reader toolbar scales text, changes tint and font, and persists
- [ ] Dialogs open only after a user action; autoplay and infinite animation stay off
- [ ] Asset paths follow the naming rules and appear in the manifest
- [ ] Open Graph image and favicon match the current mark
