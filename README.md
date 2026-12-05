# Nicholas Hernandez — Portfolio

My personal site: projects, certifications, experience, and contact links. I'm an Information Technology
student at George Mason University (Cybersecurity concentration).

**Live site:** https://nicholashernandez.dev

## Stack

- **Site:** Vite + React + TypeScript + Tailwind CSS. It builds to static files, so there is no server code to attack.
- **Hosting:** private S3 bucket behind CloudFront with Origin Access Control, AWS WAF, and an ACM certificate.
  DNS is at Cloudflare (DNS only, no proxy). The bucket is never public.
- **Deploys:** GitHub Actions signs in to AWS with OIDC, so no long-lived AWS keys exist anywhere.

## Run it locally

Needs Node.js 20.19+ or 22.12+.

```sh
npm ci           # install exact dependency versions from package-lock.json
npm run dev      # dev server at http://localhost:5173
npm run build    # type-check, then build to dist/
npm run lint
```

## Writing a blog post

1. Add `posts/<lowercase-name-with-dashes>.md`. The file name becomes the address: `/blog/<name>.html`, and `/secret/blog/<name>.html` in the silver look.
2. Start it with a header block:

   ```md
   ---
   title: My post title
   date: 2026-12-04
   description: One sentence, shown in the post list and in link previews.
   ---
   ```

3. Write the post in Markdown below it. `npm run dev` shows it at http://localhost:5173/blog.html.
4. Push to `main` to publish. Posts are public as soon as they deploy, so review them first.

## Layout

| Path | What it holds |
|------|---------------|
| `src/components/` | Page sections of the main version |
| `src/fun/` | The fun version: type `secret` in the site's terminal |
| `src/content.ts`, `src/projects.ts` | Text shared by both versions |
| `posts/` | Blog posts in Markdown; `blog.ts` turns them into `/blog.html` and `/blog/<name>.html` at build time, plus the same pages in the silver look under `/secret/` |
| `public/` | Files served as-is: résumé PDF, theme script, cursor |
| `scripts/render_models.py` | Renders the 3D decorations to WebP images (dev only; needs Python with numpy and Pillow) |
| `DESIGN.md` | Design system and decisions |

## Credits

The drone, satellite, and server-rack models are CC BY 3.0 from Poly Pizza; see
[`scripts/models/CREDITS.md`](scripts/models/CREDITS.md). They appear in the fun version and are credited in its footer.

CompTIA logos are trademarks of CompTIA, shown for certifications I hold.
