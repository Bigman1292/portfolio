# 3D model credits

The site's low-poly decorations are rendered from these models by `scripts/render_models.py`. All four are
licensed **Creative Commons Attribution 3.0** (https://creativecommons.org/licenses/by/3.0/), downloaded from
Poly Pizza on 2026-12-01. The same credits appear in the site footer (`src/components/Footer.tsx`).

| File | Title | Author | Source |
|------|-------|--------|--------|
| `jet.glb` | Jet | jeremy | https://poly.pizza/m/6fyLMORhgGK |
| `drone.glb` | Drone | NateGazzard | https://poly.pizza/m/DNbUoMtG3H |
| `satellite.glb` | Satellite | AroniaStudios | https://poly.pizza/m/K7kE2DCBY8 |
| `rack.glb` | server rack | Jeremy Eyring | https://poly.pizza/m/6ijQclm8jxw |

**Changes made (as CC BY asks):** each model is re-rendered with flat-shaded lighting to a transparent WebP image.
The server rack's side panels carried a hosting company's logo, which is painted out of its texture at render time
(`remove_logo` in `render_models.py`), so no brand appears on the site.
