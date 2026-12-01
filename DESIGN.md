# Design System: Nicholas's Portfolio

This file is the single source of truth for how the site looks. Components follow it; changes to it are deliberate.

## Where this came from

Built with the ui-ux-pro-max skill (v2.15.0), then changed several times at the user's request on 2026-12-01.

| Part | Source |
|------|--------|
| **Style: Brutalism** (current) | ui-ux-pro-max style database, style ID `brutalism`, chosen by the user. Replaced, in order: Minimalism & Swiss (database), then a "Swiss poster" variant |
| Palette | Brutalism's stark black and white. The database's pure red/blue/yellow were **replaced by George Mason colors** at the user's request: green `#005239` (Pantone 357C) and gold `#FFCC33` |
| Font | System default (brutalism: "default fonts"). Replaced Inter, which is no longer installed |
| Page pattern | Database suggestions rejected (product landing page, scroll storytelling). The section list below replaces them |
| Motion | Brutalism says "no smooth transitions". The user had asked for animations, so motion stays but moves in hard `steps()` instead of gliding, and hovers are instant. See Motion |

What Brutalism means here (from the database): raw and stark, high contrast, sharp 0px corners, bold 700+ type, visible 2-4px borders, visible grid, large blocks, intentional asymmetry. Requirements it lists, all kept: 4.5:1 text contrast, keyboard access, visible focus, reduced motion.

## Principles

1. **Content first.** A recruiter scans the page in under a minute. Loud styling frames the content; it never replaces it.
2. **Professional, not "hacker".** No Matrix green, terminal cosplay, glitch effects, or hooded-figure imagery.
3. **Accessible by default.** WCAG 2.2 AA is the minimum.
4. **Security shapes the design.** Everything is self-hosted, the page makes no third-party requests, and the HTML has no inline scripts or styles, so a strict Content Security Policy works.

## Page structure

Single page, in this order: Hero, About, Projects, Skills, Certifications, Experience, Contact, then a footer (copyright, link to the site's source on GitHub, "Back to top"). A separate `404.html` (second Vite entry, same CSS) is served by CloudFront for missing paths.

- **Header:** 4px black bottom rule, solid background. Name in mono bold uppercase with a green square; nav links in mono bold uppercase. Hover inverts to black instantly; the current section's link is a solid green block (`aria-current="location"`, set by a small scroll listener in `Header.tsx`). Sticky from `md` up only (on phones the links wrap and a tall sticky bar would cover too much). Theme toggle at the right end.
- **Frame:** on `md` and up, the content column has 4px black side borders (`main`), and each section's 4px top rule runs into them.
- A "Skip to content" link (gold block when focused) is the first focusable element and jumps to `#main`.
- Each section is `<section id="about" aria-labelledby="about-heading">` with one `h2`. The page has exactly one `h1` (the name).

## Color tokens

Components use semantic tokens only, through Tailwind utilities such as `bg-background`, `text-muted-foreground`, `bg-signal`. Never raw hex values or palette classes like `text-blue-600` in components.

The theme starts from the visitor's OS setting (`prefers-color-scheme`). The header toggle overrides it, and the choice is saved in `localStorage`. `public/theme.js` sets `data-theme` on `<html>` before the first paint, so the page never flashes the wrong theme. It is an external file rather than an inline script, so the CSP can still forbid inline scripts. Dark tokens live under `:root[data-theme="dark"]` in `index.css`.

| Token | Light | Dark | Used for |
|-------|-------|------|----------|
| `background` | `#FFFFFF` | `#000000` | Page background |
| `foreground` | `#000000` | `#FFFFFF` | Text, rules, borders, hard shadows |
| `muted` | `#EDEDED` | `#1F1F1F` | Rare subtle fills |
| `muted-foreground` | `#3D3D3D` | `#C2C2C2` | Secondary text: locations, captions, diagram details |
| `border` | `#000000` | `#FFFFFF` | Rules between entries (same as foreground: borders are meant to be seen) |
| `primary` / `primary-foreground` | `#000000` / `#FFFFFF` | `#FFFFFF` / `#000000` | Reserved |
| `accent` | `#005239` | `#33A673` | Link text, "Architecture" toggle, focus ring |
| `status-progress` | `#005239` | `#33A673` | Reserved for status text |
| `signal` | `#005239` | `#33A673` | GMU green blocks: project numbers, current nav item, primary button, bars, markers, Contact panel |
| `signal-foreground` | `#FFFFFF` | `#000000` | Text on `signal` |
| `highlight` | `#FFCC33` | `#FFCC33` | GMU gold: hero sticker, "In progress" stickers, Experience dates, Back button, secondary button hover, text selection |
| `highlight-foreground` | `#000000` | `#000000` | Text on `highlight` |

GMU green is too dark to read on black, so dark mode uses a lighter tint of it (`#33A673`).

**Contrast (checked 2026-12-01 with a script):** all pairs pass in both themes. Light: black/white 21, muted text/white 10.9, green/white 9.3, white on green 9.3, black on gold 13.9. Dark: white/black 21, muted text/black 11.8, green/black 6.8, black on green 6.8, black on gold 13.9. Re-run the check before changing any value.

## Typography

- **Sans:** the system default stack (Tailwind's `font-sans`: Segoe UI on Windows, San Francisco on Apple). No web font, so nothing to download and no third-party request.
- **Mono:** the system monospace stack (`font-mono`) for nav, labels, numbers, tech lists, captions, and exam codes such as `SY0-701`.

| Element | Classes |
|---------|---------|
| Name (`h1`) | `text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none` |
| Section heading (`h2`) | `text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-none` |
| Project title (`h3`) | `text-2xl md:text-3xl font-black uppercase tracking-tight` |
| Body | `text-base leading-relaxed`, paragraphs capped at `max-w-prose`. Body text stays sentence case for readability |
| Labels and metadata | `font-mono text-sm font-bold`, often `uppercase` |

Heading sizes step up per breakpoint so the longest words ("HERNANDEZ", "CERTIFICATIONS") never overflow a 375px screen. Nothing smaller than `text-xs` (12px), and `text-xs` only for diagram details.

## Layout and spacing

- Container: `mx-auto max-w-5xl px-6`, with `md:border-x-4` as the frame.
- Sections: `py-12 md:py-16`, separated by 4px black rules (`border-t-4`).
- Index grid (Projects, Skills, Certifications): `grid gap-x-10 md:grid-cols-4`, label column on the left, content in `md:col-span-3`, 2px black rules between rows. Stacks to one column on phones.
- Mobile-first. Check 375, 768, 1024, and 1440px widths. No horizontal scrolling (checked 2026-12-01: 0px overflow at 390 and 1280).
- Tailwind's spacing scale only; no arbitrary values like `mt-[13px]`.

## Components

- **Corners:** square everywhere. No `rounded-*` classes (also the user's earlier call).
- **No soft cards or pill tags** (the user rejected them as generic and AI-made). Content sits in ruled rows; solid blocks are used only where they carry meaning (numbers, stickers, the Contact panel).
- **Section header:** the number in a solid black block (`bg-foreground text-background font-mono`, from a CSS counter, hidden from screen readers), then the huge uppercase `h2`.
- **Hero:** visible grid background (`bg-grid`, lines at 12% of the text color), a tilted gold sticker "Open to Summer 2027 internships" with a hard shadow, the name huge and uppercase on two lines ending in a green square, a green bar, the intro with a 4px green left border, then the buttons.
- **Buttons:** 3px black border, bold uppercase, at least 48px tall (`min-h-12 px-5`), hard 5px offset shadow (`brutal-shadow`). On hover they press 2px into the shadow; on click they press flat (`brutal-press`). Instant, no transition. Primary is green (`bg-signal`); secondary is white and turns gold on hover.
- **Project entry:** left column has the number in a green block and an "In progress" gold sticker; right column has the uppercase title, description, a bold mono tech list, photos, and the diagram.
- **Status label:** the words "In progress" on a gold sticker. The word carries the meaning; color is never the only signal.
- **Links:** `link-underline`: always underlined (2px), and inverted (black block, white text) on hover. External links open in the same tab.
- **Skills:** one ruled row per group: group name (`font-black uppercase`) on the left, skills in mono on the right. No bars or percentages.
- **Certifications and awards:** label on the left, ruled list on the right; each row has the name in bold, with issuer or detail in mono uppercase on the far right.
- **Timeline (Experience):** 4px black line with 16px green squares (black border) on it; role and org in `font-black uppercase`; dates on a gold block.
- **Contact panel:** the one big solid block: green, 4px black border, hard shadow, huge uppercase statement, contact links underlined. Links inside use a `signal-foreground` focus ring, since the green ring would not show on green.
- **Architecture diagram:** a native `<details>` disclosure ("Architecture", mono uppercase, underlined) containing an ordered list of boxes joined by down arrows. Built steps: 2px black border with an 8px green left edge. Planned steps: dashed black border plus the word "(planned)", never style alone. Real text, so it is accessible and follows the theme.
- **Icons:** SVG only, never emoji, inlined in `components/icons.tsx` (Lucide paths, ISC license; no icon package or CDN). Decorative icons get `aria-hidden="true"`, and every link keeps a visible text label.
- **Focus:** never removed. One global `:focus-visible` style: 3px solid `accent`, offset 3px.
- **Favicon and link-preview image:** same palette, square; the preview image uses the system font.

## Motion

All motion is pure CSS in `index.css`: no animation library, no JavaScript.

- **Hover and click:** instant (no transitions), per brutalism. Buttons and photo thumbnails press into their hard shadow; links and nav items invert to black.
- **Page load:** the Hero's children drop in one after another in 4 hard steps (`stagger`: `steps(4)`, 400ms, 100ms apart).
- **Scroll:** section headings and items appear in 4 hard steps as they enter the viewport (`reveal`). This uses CSS scroll-driven animations (`animation-timeline: view()`), tied to scroll position. Browsers without support (Firefox as of 2026) show the content without animation.
- **Lightbox:** snaps open in 3 steps (fade + zoom from 92%, 180ms) with the backdrop darkening, and reverses on close (`@starting-style` plus `transition-behavior: allow-discrete`). Browsers without support open and close instantly.
- **Reduced motion:** every animation sits behind `prefers-reduced-motion: no-preference`. With reduced motion on, content appears instantly.
- **Print:** animations are switched off for print, or unrevealed sections would print blank (verified 2026-12-01).
- Animate only `opacity` and `transform`. No parallax, no autoplay, nothing that loops.
- Smooth scrolling for anchor links only under `motion-safe`.

## Images

If you add a headshot or screenshots: WebP or AVIF, explicit `width` and `height` (prevents layout shift), `loading="lazy"` below the fold, and meaningful `alt` text.

- Project photos live in `src/assets/<project>/` as `name.webp` (long side 1600px) and `name-thumb.webp` (short side 480px). They are converted with Pillow, which re-encodes them and drops all EXIF metadata (GPS, device, timestamps). Check every photo for faces, addresses, screens, and labels before adding it.
- In a project entry, several images show as a 2-column (4 from `sm`) grid of 4:3 thumbnails with a 3px black border, a hard shadow, and mono captions. A single image shows uncropped at its own shape, up to `max-w-xl`. Every image records its real `width` and `height` in `projects.ts`.
- Clicking a thumbnail opens a lightbox (`Gallery.tsx`, native `<dialog>`): a 4px-bordered panel with a gold "Back" button and the caption. Esc, a click on the dark backdrop, and the browser/phone back button also close it (opening pushes a history entry). Focus is trapped while open and returns to the thumbnail after; the page behind cannot scroll. Ctrl/Cmd/middle-click still opens the raw image in a new tab.
- The Hero has a "Résumé (PDF)" button linking to `public/Nicholas_Hernandez_Resume.pdf`. Only a phone-free version may go there.

## Security constraints (for the Phase 3 CSP)

- No inline `<script>`, no `onclick=""` attributes, no `style=""` attributes in HTML.
- No `dangerouslySetInnerHTML`.
- No third-party origins: no CDN fonts, icon CDNs, analytics, or embeds.
- Contact shows email, LinkedIn, and GitHub only. No phone number, no address.

## Anti-patterns

- Matrix green, terminal or glitch aesthetics, hacker stock imagery.
- Emoji used as icons.
- Soft rounded cards, pill-shaped tags, rounded corners, blurred or soft shadows.
- Smooth "gliding" transitions (brutalism: instant, or hard steps).
- Raw hex or Tailwind palette classes inside components.
- Skill bars or percentage meters ("Python 80%"). They mean nothing to a recruiter.
- Carousels or anything that plays automatically.

## Pre-delivery checklist

- [ ] Tab through the whole page: focus is always visible and the skip link works.
- [ ] Any new color pair passes the contrast check.
- [ ] Both themes (light and dark) look right.
- [ ] 375, 768, 1024, 1440px: no horizontal scrolling.
- [ ] Lighthouse accessibility score of 95 or higher.
- [ ] No console errors, and DevTools Network shows no requests to other origins.
