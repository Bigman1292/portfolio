# Design System: Nicholas's Portfolio (branch `style-y2k`)

This file is the single source of truth for how the site looks. Components follow it; changes to it are deliberate.

**Branches:** `main` holds the Brutalism version (with its own DESIGN.md). This branch, `style-y2k`, is the Y2K version, started 2026-12-01 at "full Y2K" so the user can decide what to tone down.

## Where this came from

| Part | Source |
|------|--------|
| **Style: Y2K Aesthetic** | ui-ux-pro-max style database, style ID `y2k-aesthetic`, chosen by the user |
| Palette | Started with the database's neon pink `#FF69B4`, cyan, silver, and purple. **The user then asked for blue instead of hot pink as the main color** (2026-12-01): the main neon is now electric cobalt `#2F6BFF`, with aqua cyan `#00FFFF`, periwinkle `#A9C8FF`, violet `#6C5CE7`, and chrome silver. Pink was removed entirely. Text colors are darker or lighter versions, so they pass contrast |
| Font | Orbitron (display, self-hosted with `@fontsource-variable/orbitron`, OFL license) + Trebuchet MS / Verdana (body, ship with Windows and macOS: the classic early-2000s web fonts) |
| Page pattern | Same sections as `main` |

What Y2K means here (from the database, with blue in place of pink): neon blue and cyan, chrome and metallic gradients, glossy bubble buttons, iridescent gradients, glow, bubble shapes, sparkles, retro-futurism. Requirements it lists, all kept: 4.5:1 text contrast, keyboard access, visible focus, reduced motion.

Full Y2K **brings back rounded shapes** (bubble buttons, pills, rounded panels). The no-rounded-corners rule belongs to the Brutalism design on `main`.

## Principles

1. **Content first.** A recruiter scans the page in under a minute. Decoration frames the content; it never hides it.
2. **Professional, not "hacker".** No Matrix green, terminal cosplay, glitch effects, or hooded-figure imagery.
3. **Accessible by default.** WCAG 2.2 AA is the minimum. Neon colors are for glows and decoration; text uses the contrast-checked tokens.
4. **Security shapes the design.** Everything is self-hosted, the page makes no third-party requests, and the HTML has no inline scripts or styles, so a strict Content Security Policy works.

## Page structure

Single page: Hero, About, Projects, Skills, Certifications, Experience, Contact, then a footer. A separate `404.html` (second Vite entry, same CSS) is served by CloudFront for missing paths.

- **Header:** frosted translucent bar (blur) with a small orb logo and Orbitron name. Nav links are pills: soft fill on hover, glowing highlight pill for the current section (`aria-current="location"`). Sticky from `md` up. Chrome bubble theme toggle at the right end.
- A "Skip to content" link (highlight pill when focused) is the first focusable element and jumps to `#main`.
- Each section is `<section id="about" aria-labelledby="about-heading">` with one `h2`. The page has exactly one `h1` (the name).

## Color tokens

Components use semantic tokens through Tailwind utilities (`bg-background`, `text-accent`, `bg-highlight`) or the Y2K classes in `index.css`. No raw hex in components.

The theme starts from the visitor's OS setting; the header toggle overrides it and is saved in `localStorage`. `public/theme.js` sets `data-theme` before the first paint (external file, so the CSP can forbid inline scripts).

| Token | Light ("pastel iridescent") | Dark ("cyber night") | Used for |
|-------|-------|------|----------|
| `background` | `#F2F6FF` | `#030B24` | Base under the iridescent glows (icy white / deep navy) |
| `foreground` | `#0B1A3A` | `#EEF4FF` | Text |
| `muted` / `muted-foreground` | `#E3EBFA` / `#3F4D6B` | `#0E1A3D` / `#B4C3E6` | Hover fills / secondary text |
| `border` | `#C2CDE6` | `#22346B` | Planned-step dashes |
| `accent` | `#1D4ED8` | `#7DB4FF` | Links, "Architecture" toggle, focus ring, list markers |
| `signal` / `signal-foreground` | `#1E40AF` / `#FFFFFF` | `#00E5FF` / `#030B24` | Project number pills |
| `highlight` / `highlight-foreground` | `#00E5FF` / `#0B1A3A` | `#00E5FF` / `#030B24` | Hero sticker, "In progress" pills, dates, current nav item |
| Effects (CSS variables only) | | | `--neon-blue` (`#2F6BFF`), `--neon-cyan`, `--neon-violet`, `--panel`, `--panel-border`, `--blob-*`, `--chrome` |

Buttons and the Contact block are light sky-blue/chrome objects in both themes, so their text is always dark `#0B1A3A` (`--button-ink`).

**Contrast (checked 2026-12-01 with a script, blue palette):** all pass. Light: text 15.9, muted 7.8, blue links 6.2, royal blue 8.1, white on royal blue 8.7, dark ink on sky blue 7.1, on periwinkle 10.1, on aqua 13.8, on silver 9.4, on cyan sticker 11.2, chrome name stops 3.2 and up (large text; one stop was darkened from `#7C93C9`, 2.8:1, to `#7088C0`). Dark: text 17.7, muted 11.0, sky-blue links 9.1, cyan 12.7, dark on cyan 12.7, chrome stops 5.9 and up. Text selection: dark on periwinkle 10.1.

## Typography

| Element | Classes |
|---------|---------|
| Name (`h1`) | `chrome-text font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-wide leading-none` |
| Section heading (`h2`) | `chrome-text font-display text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-wide` |
| Project title (`h3`) | `font-display text-2xl md:text-3xl font-bold uppercase tracking-wide` |
| Body | Trebuchet MS, `text-base leading-relaxed`, `max-w-prose` |
| Labels | `font-display text-xs font-bold uppercase tracking-wider` |

Orbitron is very wide, so heading sizes step up per breakpoint; "HERNANDEZ" and "CERTIFICATIONS" fit a 375px screen. `chrome-text` is a gradient clipped to the text: dark chrome in light mode (readable on pale backgrounds), bright chrome in dark mode. In Windows High Contrast mode it falls back to the system text color.

## Components (classes in `index.css`)

- **Page background:** blue, cyan, and violet radial glows over the base color, fixed while scrolling. Hero adds a faint blue-violet "cyberspace" grid.
- **`y2k-panel`:** frosted glossy plastic: translucent white, 1px white border, inner top highlight, soft blue shadow, background blur, 28px radius. Used for project entries, About, Skills groups, badges, Experience entries, the intro text, the lightbox.
- **`y2k-button`:** glossy bubble pill: sky-to-aqua gradient (sky blue, periwinkle, aqua), white gloss on the top half, electric-blue glow, dark text. `y2k-button-chrome` is the silver version. At least 48px tall.
- **`y2k-pill`:** small glossy tag for tech and skill names.
- **`y2k-orb`:** iridescent sphere: decorative orbs in the Hero and Contact, logo mark, badge icons, timeline markers.
- **`y2k-iridescent`:** the sky-to-aqua gradient block (Contact panel), dark text.
- **`chrome-rule` / `y2k-line`:** chrome-to-neon divider above each section; neon gradient timeline line.
- **Code background (`CodeBackdrop.tsx`):** a fixed, faint layer (blue, 11% opacity light / 17% dark, faded at the top and bottom edges) showing this site's own source code (Header, Gallery, and CodeBackdrop itself, imported as plain text with Vite's `?raw`). Scroll progress decides how much is typed: scrolling down types it out, scrolling up erases it, and the newest line stays in view like a terminal, with a solid block cursor (no blinking). It updates at most once per frame and writes straight to the DOM, so scrolling never re-renders React. `aria-hidden`, ignores clicks, hidden when printing. Under reduced motion it shows the code still.
- **Sparkles:** four-point star SVG (`Sparkle` in `icons.tsx`), decorative, `aria-hidden`.
- **Section header:** chrome rule, the number in a glossy bubble, chrome title, a blue sparkle.
- **Project entry:** `y2k-panel` with a number pill, an "In progress" highlight pill with a sparkle, Orbitron title, description, tech pills, photos, diagram.
- **Certifications and awards:** each item is a frosted badge with a small orb.
- **Experience:** neon gradient line with an orb per job; each job in a `y2k-panel`, dates in a highlight pill.
- **Contact:** big `y2k-iridescent` block with an orb and sparkle; links have dark underlines and a dark focus ring (blue ones would not show on the gradient).
- **Links:** `link-underline`: electric-blue wavy underline, neon glow on hover.
- **Architecture diagram:** `<details>` with rounded boxes; built steps glossy with a blue glow, planned steps dashed plus the word "(planned)".
- **Icons:** SVG only, never emoji, inlined in `components/icons.tsx` (Lucide paths, ISC license). Decorative icons get `aria-hidden="true"`.
- **Focus:** 3px solid `accent`, offset 3px; it follows the rounded shapes.
- **Favicon and link-preview image:** iridescent orb with "NH"; the preview image uses Orbitron, chrome text, orbs, and glossy pills.

## Motion

All motion is pure CSS in `index.css`: no animation library, no JavaScript. Every animation sits behind `prefers-reduced-motion: no-preference`.

- **Buttons:** springy lift and grow on hover with a pulsing electric-blue glow (only while hovered), squish on click.
- **Sparkles:** twinkle 5 times after load, then stay still (no endless blinking).
- **Orbs:** drift slowly up and down (decorative, loops; off under reduced motion).
- **Hero:** children float up one after another with a slight overshoot (`stagger`).
- **Scroll:** sections and panels fade and rise in as they enter the viewport (`reveal`, scroll-driven, no JavaScript). Browsers without support show the content without animation.
- **Photos:** thumbnails lift and zoom slightly on hover; the lightbox pops open with a springy zoom (`@starting-style`, `allow-discrete`) and reverses on close. Measured 2026-12-01: about 140 fps, fully open at 280ms.
- **Code background:** typing is tied to scroll position (down types, up erases); nothing moves on its own. Tested 2026-12-01: 0 chars at the top, 2,295 at 25%, 5,507 at 60%, back to 2,295 when scrolling up, all 9,179 at the bottom.
- **Print:** animations are switched off so unrevealed sections do not print blank.

## Images

- Project photos live in `src/assets/<project>/` as `name.webp` (long side 1600px) and `name-thumb.webp` (short side 480px), converted with Pillow, which drops all EXIF metadata. Check every photo for faces, addresses, screens, and labels before adding it.
- Several images show as a grid of rounded 4:3 thumbnails; a single image shows uncropped up to `max-w-xl`. Every image records its real `width` and `height` in `projects.ts`.
- Clicking a thumbnail opens the lightbox (`Gallery.tsx`, native `<dialog>`) with a glossy "Back" button. Esc, a backdrop click, and the browser/phone back button also close it. Focus is trapped and returned; the page behind cannot scroll.
- The Hero has a "Résumé (PDF)" button linking to `public/Nicholas_Hernandez_Resume.pdf`. Only a phone-free version may go there.

## Security constraints (for the Phase 3 CSP)

- No inline `<script>`, no `onclick=""` attributes, no `style=""` attributes in HTML.
- No `dangerouslySetInnerHTML`.
- No third-party origins: no CDN fonts, icon CDNs, analytics, or embeds. (Orbitron is self-hosted.)
- Contact shows email, LinkedIn, and GitHub only. No phone number, no address.

## Anti-patterns

- Matrix green, terminal or glitch aesthetics, hacker stock imagery.
- Emoji used as icons.
- Electric blue `#2F6BFF` or cyan as body-size text on the light background (fails or is marginal). Pink of any kind (removed at the user's request). Use `accent`, `signal`, or dark text on neon.
- Endless blinking or flashing. Sparkles stop after a few twinkles.
- Raw hex or Tailwind palette classes inside components.
- Skill bars or percentage meters. Carousels or autoplay.

## Pre-delivery checklist

- [ ] Tab through the whole page: focus is always visible and the skip link works.
- [ ] Any new color pair passes the contrast check.
- [ ] Both themes look right.
- [ ] 375, 768, 1024, 1440px: no horizontal scrolling (checked 2026-12-01: 0px at 390 and 1280).
- [ ] Lighthouse accessibility score of 95 or higher.
- [ ] No console errors, and DevTools Network shows no requests to other origins.
