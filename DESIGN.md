# Design System: Nicholas's Portfolio

The site has two versions. They share their text (`src/content.ts`, `src/projects.ts`) and the terminal (`src/components/Terminal.tsx`).

- **Main version** (`index.html`, `src/components/`, `src/index.css`): Exaggerated Minimalism, described here.
- **Fun version** (`secret.html`, `src/fun/`): the silver Y2K design. Typing `secret` in the terminal opens it, and goes back. It is `noindex`, and the main version loads none of its files. Everything below "Fun version" describes it.

## Main version: Exaggerated Minimalism (2026-12-03)

Chosen by the user from ui-ux-pro-max (style ID `exaggerated-minimalism`), toned down so recruiters can skim it: headings about a third smaller, less empty space, certs right after About, a résumé button on the first screen.

- **Color:** black, white, and one blue accent. Light: `#000000` on `#FFFFFF`, muted `#595959` (7.0:1), accent `#0033FF` (7.2:1). Dark: `#FFFFFF` on `#000000`, muted `#A6A6A6` (8.6:1), accent `#4070FF` (5.0:1). Contact is the one solid block: white on `#0033FF` (7.2:1) in both themes.
- **Type:** Archivo Variable (self-hosted, OFL). `giant` (the name and 404), `display` (section headings), `title` (projects, certs, jobs): weight 900, -0.05em tracking. `lead`: weight 600.
- **Page:** text menu (stays at the top from 768px), name, About + terminal, Certs and awards, Projects, Skills, Experience, Contact.
- **No decorations:** no boxes, pills, shadows, icons, gradients, or looping animation. Links are always underlined; hover makes the line thicker.
- **CompTIA logos:** same rules as below (unaltered, white square, 60px or wider).

# Fun version

This file is the single source of truth for how the site looks. Components follow it; changes to it are deliberate.

**Chosen style (2026-12-01):** the user picked this Neocities-style Y2K design over Brutalism, and `main` now holds it. Earlier versions stay in git: tag `style-brutalism` (Brutalism) and branch `style-y2k` (single-column blue Y2K). This design keeps the blue Y2K palette and turns the page into a 2000s Neocities-style homepage, at the user's request, using a personal Neocities site they showed as a reference for the *genre* (sky background, framed page, chunky logo banner, ticker, glossy nav pills, side columns, big low-poly 3D decorations). Nothing is copied from that site: all art and code here are original. The reference's palm tree and characters are replaced with low-poly renders related to defense, cyber, and electronics.

**3D models (2026-12-01):** the first hand-made renders were replaced, at the user's request, with four free models the user picked from Poly Pizza (all CC BY 3.0): a fighter jet, a quadcopter drone, a satellite, and a server rack. Later the same day the Poly Pizza jet was replaced with the user's own F-16-style model (4,996 triangles), painted per part: steel-blue top, pale blue-grey belly, cobalt tail, gold canopy, dark nose cone, white missiles; no markings or text. Credits are in the site footer and `scripts/models/CREDITS.md`.

**Silver frames (2026-12-02):** the user supplied a chrome frame image (made with Gemini) and asked for its silver only. One clean corner was mirrored four ways; the background, neon line, and stickers were removed. The user then chose matching pieces (buttons, tabs, icon buttons, project numbers, rivets, status plates, divider, corner brackets) and the thinnest of three border sizes. Not used: metal tags, metal title bar, styled scrollbar.

## Where this came from

| Part | Source |
|------|--------|
| **Style: Y2K Aesthetic** | ui-ux-pro-max style database, style ID `y2k-aesthetic`, chosen by the user |
| Palette | Started with the database's neon pink `#FF69B4`, cyan, silver, and purple. **The user then asked for blue instead of hot pink as the main color** (2026-12-01): the main neon is now electric cobalt `#2F6BFF`, with aqua cyan `#00FFFF`, periwinkle `#A9C8FF`, violet `#6C5CE7`, and chrome silver. Pink was removed entirely. Text colors are darker or lighter versions, so they pass contrast |
| Font | Orbitron (display, self-hosted with `@fontsource-variable/orbitron`, OFL license) + Trebuchet MS / Verdana (body, ship with Windows and macOS: the classic early-2000s web fonts) |
| Page pattern | 2000s homepage portal: framed page over a sky, banner + ticker + nav, then three columns (left rail, main, right rail) |
| Decorations | The user's own jet plus Poly Pizza models (CC BY 3.0, credited in the footer) rendered by `scripts/render_models.py` (numpy + Pillow, dev-time only) to transparent WebP |

What Y2K means here (from the database, with blue in place of pink): neon blue and cyan, chrome and metallic gradients, glossy bubble buttons, iridescent gradients, glow, bubble shapes, sparkles, retro-futurism. Requirements it lists, all kept: 4.5:1 text contrast, keyboard access, visible focus, reduced motion.

Full Y2K brought back rounded shapes (pills and the page frame keep them; panels, buttons, and tabs are now square inside silver frames). The no-rounded-corners rule belongs to the Brutalism design on `main`.

## Principles

1. **Content first.** A recruiter scans the page in under a minute. Decoration frames the content; it never hides it.
2. **Professional, not "hacker".** No Matrix green, terminal cosplay, glitch effects, or hooded-figure imagery.
3. **Accessible by default.** WCAG 2.2 AA is the minimum. Neon colors are for glows and decoration; text uses the contrast-checked tokens.
4. **Security shapes the design.** Everything is self-hosted, the page makes no third-party requests, and the HTML has no inline scripts or styles, so a strict Content Security Policy works.

## Page structure

One framed page (`.site-frame`, max-w-6xl) floating over a sky:

1. **Banner** (`header`): blue gradient with radar rings, the server-rack render standing at the bottom right (hidden on phones), and the name as a chunky outlined, extruded, skewed logo (the page's `h1`).
2. **Ticker:** lime bar with scrolling text (internships, certs, InfraSentry). Pauses on hover and focus, and has a "Pause ticker" button (WCAG 2.2.2). Under reduced motion it does not move and the button is hidden.
3. **Nav bar:** lime gel tabs in small silver frames (About, Projects, Skills, Certifications, Experience, Contact, Résumé), aqua on hover, plus the theme toggle. Not sticky (the banner is tall); the old scroll-spy highlight was removed because a non-sticky nav cannot show it.
4. **Three columns** on large screens (`lg:grid-cols-[15rem_minmax(0,1fr)_15rem]`), stacked on phones. DOM order is main, left rail, right rail, so phones and screen readers get the main content first:
   - **Main:** Welcome window (intro + low-poly drone "mascot" + buttons), About, Projects, Experience.
   - **Left rail** (`aside`): Contact, Certs and awards.
   - **Right rail** (`aside`): System status, Skills, Changelog.
5. **Footer** bar inside the frame.

A separate `404.html` (second Vite entry, same CSS) is served by CloudFront for missing paths.
- A "Skip to content" link (highlight pill when focused) is the first focusable element and jumps to `#main`.
- Each section is `<section id="about" aria-labelledby="about-heading">` with one `h2`, drawn as a window panel. The page has exactly one `h1` (the name in the banner).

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
| `signal` / `signal-foreground` | `#1E40AF` / `#FFFFFF` | `#00E5FF` / `#030B24` | Not used since the metal project numbers (2026-12-02) |
| `highlight` / `highlight-foreground` | `#00E5FF` / `#0B1A3A` | `#00E5FF` / `#030B24` | Dates in Experience, skip link |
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

- **Sky (`body`):** blue sky gradient with soft white cloud ellipses (light), night sky with stars and faint blue clouds (dark), fixed while scrolling.
- **`site-frame`:** the framed page: 3px light-blue border, white outer ring, 50% white (light) / navy (dark) glass, 20px radius.
- **`panel` / `panel-title` / `panel-body`:** the 2000s "window": silver frame (`assets/frame/silver.webp`, a 9-slice `border-image`, 11px of metal; sized by `--frame`, `--frame-in`, `--frame-out`), glossy title bar with a hard gel highlight at 50%, Orbitron uppercase title with a sparkle, dashed inner border. Used by every `Section` and widget, so it works in any column.
- **`subpanel`:** lighter inner box inside a window (project entries, certification items, Experience entries, lightbox, 404), with the frame's corners only (`silver-corners.webp`).
- **`banner` / `logo-text`:** blue banner with radar rings; the name in white Orbitron 900 with an 8-direction navy outline and a stepped navy extrusion (text-shadow), skewed 8 degrees. (The gold sticker above the name was removed at the user's request, 2026-12-01.)
- **`ticker`:** lime gel bar; `ticker-track` holds the text twice for a seamless loop (the copy is `aria-hidden`).
- **`navbar` / `nav-pill`:** lime gel tabs in a small silver frame (`silver-sm.webp`), dark text, aqua on hover, 46px tall.
- **Widgets (`Widgets.tsx`):** System status (green "online" light, status, studies, graduation, region), Changelog (real dated entries).
- **3D renders:** `src/assets/lowpoly/{jet,drone,satellite,rack}.webp` (20-44 KB each), rendered from the `.glb` files in `scripts/models/` by `scripts/render_models.py`: flat per-face lighting (key + fill + a little specular) for the faceted low-poly look, a depth buffer, textures sampled per pixel, 3x supersampling, transparent background. `--preview` writes 8-angle turntables for choosing each model's angle. The rack's texture carried a hosting company's logo, which the script paints out. Placement: rack in the banner, drone in the Welcome window, jet (left) and satellite (right) in `SkyDecor.tsx`, sized to the sky margin beside the frame (`calc((100vw - 72rem)/2 - 2rem)`) and shown from `2xl` (1536px) only. Hidden ones use `loading="lazy"`, so phones download only the drone. All decorative: `alt=""` / `aria-hidden`.
- **Model credits (footer):** CC BY 3.0 needs title, author, source, license, and a note of changes; the footer lists all four with links, says they were re-rendered, and notes the removed logo.
- **Code background (`CodeBackdrop.tsx`):** faint fixed layer of this site's own source code, typed out as you scroll down and erased as you scroll up (see the `style-y2k` notes; unchanged here).
- **`y2k-button` (+ `-chrome`):** blue gel or chrome plate in a small silver frame.
- **Metal pieces:** `icon-button` (octagon: theme, pause, back to top), `metal-number` (hexagon project number), `metal-plate` + `led` (In progress, Complete, Online), `rivet` (blue for certifications and jobs, lime for awards), `metal-divider` (`Divider.tsx`). Shapes are clipped on pseudo-elements, never on the element, so focus rings stay whole. Contrast (checked 2026-12-02 with a script, lowest point of each gradient): buttons 7.1, chrome and plates 8.7, tabs 11.5, icons 9.0, numbers 5.6.
- **`cert-logo`:** official CompTIA logos, unaltered. CompTIA's rules: full color, on white or `#F4F4F4` only (so a white square in dark mode too), no circle behind, clear space, at least 5/8in (60px) wide. Remove a logo if its certification lapses.
- **`y2k-pill`, `y2k-line`:** carried over from the Y2K branch (skill/tech pills, the Experience timeline line).
- **Links:** `link-underline`: electric-blue wavy underline, neon glow on hover. Long addresses split at a `<wbr>` (before the @, after the slash) to fit the narrow rail.
- **Architecture diagram:** `<details>` with rounded boxes; built steps glossy with a blue glow, planned steps dashed plus the word "(planned)".
- **Icons:** SVG only, never emoji, inlined in `components/icons.tsx` (Lucide paths, ISC license). Decorative icons get `aria-hidden="true"`.
- **Focus:** 3px solid `accent`, offset 3px.
- **Favicon and link-preview image:** unchanged from `style-y2k`.

**Contrast (checked 2026-12-01 with a script):** light: text on panels 15.2, muted 7.5, links 5.9, title-bar text 6.6, dark text on lime ticker 11.4 and lime pills 13.1, white logo on the banner 4.5 (large, plus a navy outline). Dark: text 13.8, muted 8.7, links 7.2, white title-bar text 6.7.

- **Banner HUD (`Hud` in `Header.tsx`):** a radar beam (`.radar-sweep`, conic gradient) sweeping over the banner's rings, three pulsing blips, white HUD corner brackets, and a coordinate readout "LAT 38.83°N · LON 77.31°W · FAIRFAX, VA" (George Mason's Fairfax campus) on a navy backing (`.hud-readout`, 8:1 or more). All decorative.
- **Spinning models (`.spin-sprite`):** the drone (Welcome window) and satellite (right sky) are 24-frame turntable sprites (`*-spin.webp`, from `SPIN` in `render_models.py`). The strip steps across a one-frame box with CSS `steps(24)`; frame 0 is the chosen angle, shown still under reduced motion. Drone 3s per turn, satellite 9s. Float runs on a wrapper, spin on the strip, so the two transforms never collide.
- **Hazard stripes (`.hazard`):** gold and navy diagonal stripes across the top of in-progress projects, marching sideways.
- **Terminal (`Terminal` in `Widgets.tsx`):** visitors type `help`, `whoami`, `ls`, `projects`, `cd <section>`, `contact`, `resume`, `sudo`, `clear`. Output is plain text rendered by React (never HTML), input capped at 64 characters, history capped at 60 lines. `role="log"` announces output; the input has `aria-label="Terminal command"`. Light text on navy (9:1 or more) with a cyan focus ring.
- **Clock:** System status shows the current Eastern time, updated every 15 seconds.
- **Reticle cursor:** `public/cursor.svg` (cyan crosshair with a navy outline and gold center) for mouse users (`pointer: fine`); links and buttons keep the pointer, inputs the text cursor.
- **Click sparkles (`ClickSparkles.tsx`):** six cyan, blue, and gold stars burst from each mouse click and remove themselves when their 650ms animation ends. Created with CSSOM style writes, which a strict CSP allows. Off for keyboard clicks, under reduced motion, and while animations are paused.
- **Pause animations (`MotionToggle` in `ThemeToggle.tsx`):** button next to the theme toggle; sets `data-motion="off"` on `<html>`, which pauses every looping animation (WCAG 2.2.2) and switches scroll reveals off so nothing stays hidden. Remembered in `localStorage` and applied before first paint by `public/theme.js`. It replaced the ticker's own pause button.
- **Sun and moon (`.celestial`, in `SkyDecor.tsx`):** centered in the right-hand sky margin (shown from 1340px wide). Dark mode shows a subtle pale moon with craters; light mode a glowing sun. Switching themes sets one and raises the other along a curved path (`transform` drifts sideways, `translate` climbs, with separate easings; the rising body starts 0.35s later), and the page cross-fades night to day over 0.8s with the View Transitions API (`document.startViewTransition` in `ThemeToggle`). Timing lives only in the motion-safe CSS, so reduced motion and "Pause animations" swap instantly. Tested 2026-12-01: 7 checks pass.
- **Jump highlight (`src/flash.ts`):** after a jump to a section (nav link, page button, terminal `cd`/`contact`, or opening a `/#section` URL), that section's window gets a 3px outline in the theme's `accent` color that pulses 3 times over 3 seconds (Web Animations API on `outline`, so it never clashes with the panels' CSS animations or box-shadow). Only the latest target highlights; a repeat jump restarts it. Under reduced motion or "Pause animations" it is one steady outline that fades over 3 seconds. The Résumé link opens the PDF, so it has nothing to highlight. Tested 2026-12-01: 17 checks pass.
- **Last updated:** the footer shows the build date, injected by `define: { __BUILD_DATE__ }` in `vite.config.ts` (declared in `src/build-info.d.ts`).

## Motion

All motion is pure CSS in `index.css`: no animation library. Every animation sits behind `prefers-reduced-motion: no-preference`.

- **Ticker:** scrolls left continuously (40s per loop); pauses on hover and with the global "Pause animations" button.
- **Radar sweep** 5s per turn, **blips** pulse, **spinning models**, **hazard stripes** march: all loop, all stop with "Pause animations" and under reduced motion. Tested 2026-12-01 in Edge: 24 checks pass (spin, radar, pause, reload persistence, terminal commands, typed HTML stays text, sparkles clean up, reduced motion, phone overflow).
- **Low-poly renders:** drift slowly up and down (8s).
- **Buttons:** springy lift with a pulsing blue glow while hovered; nav tabs lift 1px.
- **Sparkles:** twinkle 5 times after load, then stay still.
- **Scroll:** windows fade and rise in as they enter the viewport (`reveal`, scroll-driven).
- **Photos:** the lightbox pops open with a springy zoom and reverses on close. The full-size image uses `decoding="async"` so decoding does not stall the animation. Measured 2026-12-01 on this layout: about 128 fps, fully open in about 310ms.
- **Code background:** tied to scroll position; nothing moves on its own.
- **Print:** scroll reveals are switched off so unrevealed windows do not print blank.

## Images

- Project photos live in `src/assets/<project>/` as `name.webp` (long side 1600px) and `name-thumb.webp` (short side 480px), converted with Pillow, which drops all EXIF metadata. Check every photo for faces, addresses, screens, and labels before adding it.
- Several images show as a grid of rounded 4:3 thumbnails; a single image shows uncropped up to `max-w-xl`. Every image records its real `width` and `height` in `projects.ts`.
- Clicking a thumbnail opens the lightbox (`Gallery.tsx`, native `<dialog>`) with a glossy "Back" button. Esc, a backdrop click, and the browser/phone back button also close it. Focus is trapped and returned; the page behind cannot scroll.
- The nav has a "Résumé" link to `public/Nicholas_Hernandez_Resume.pdf`. Only a phone-free version may go there.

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
