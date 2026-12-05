// Blog: turns each posts/<name>.md into its own page, blog/<name>.html, plus a list page, blog.html, and the same
// pages in the silver look under secret/.
// Runs at build time only. The pages are plain HTML like the rest of the site, so nothing new reaches visitors
// and the Content Security Policy stays the same (no inline scripts or styles here).
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { marked } from 'marked'
import { normalizePath, type Plugin } from 'vite'

const root = import.meta.dirname
const site = 'https://nicholashernandez.dev'

type Post = { slug: string; title: string; date: string; description: string; body: string }

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const showDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

// Each post starts with a header block:
// ---
// title: ...
// date: 2026-12-04
// description: ... (one sentence: shown in the list and in link previews)
// ---
function readPosts(): Post[] {
  const dir = resolve(root, 'posts')
  return readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const slug = file.slice(0, -3)
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(`posts/${file}: use lowercase-words-with-dashes`)
      const text = readFileSync(resolve(dir, file), 'utf8')
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(text)
      if (!match) throw new Error(`posts/${file}: missing the --- header block`)
      const fields = Object.fromEntries(
        match[1].split(/\r?\n/).map((line) => {
          const i = line.indexOf(':')
          return [line.slice(0, i).trim(), line.slice(i + 1).trim()]
        }),
      )
      for (const key of ['title', 'date', 'description'])
        if (!fields[key]) throw new Error(`posts/${file}: the header block needs "${key}:"`)
      if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date)) throw new Error(`posts/${file}: date must look like 2026-12-04`)
      return { slug, title: fields.title, date: fields.date, description: fields.description, body: match[2] }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

// One blog page in both looks: the main one, and the silver one at /secret/... (the version the site terminal's
// `secret` command opens). Same text, so a post is written once.
type Page = { path: string; title: string; description: string; type: string; main: string; silver: string }

function head(p: Page, silver: boolean) {
  return `<head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon${silver ? '-silver' : ''}.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${escape(p.description)}" />${
      silver
        ? `
    <!-- The fun version. Search engines should show only the main one. -->
    <meta name="robots" content="noindex" />`
        : ''
    }
    <link rel="canonical" href="${site}${p.path}" />
    <title>${escape(p.title)} | Nicholas Hernandez</title>
    <meta property="og:type" content="${p.type}" />
    <meta property="og:title" content="${escape(p.title)}" />
    <meta property="og:description" content="${escape(p.description)}" />
    <meta property="og:url" content="${site}${p.path}" />
    <meta property="og:image" content="${site}/preview.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <script src="/theme.js"></script>
    <script type="module" src="/src/${silver ? 'fun/' : ''}blog.tsx"></script>
  </head>`
}

function mainPage(p: Page) {
  return `<!doctype html>
<html lang="en">
  ${head(p, false)}
  <body class="flex min-h-svh flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:bg-foreground focus:px-5 focus:py-3 focus:font-bold focus:text-background">Skip to content</a>
    <header id="top" class="navbar">
      <nav aria-label="Main" class="wrap flex flex-wrap items-center gap-x-6 py-3 md:gap-x-8">
        <a href="/" class="nav-link">Nicholas Hernandez</a>
        <a href="/blog.html" class="nav-link">Blog</a>
        <a href="/Nicholas_Hernandez_Resume.pdf" class="nav-link">Résumé</a>
        <div id="theme-toggle" class="min-w-12 md:ml-auto"></div>
      </nav>
    </header>
    <main id="main" class="wrap huge-space flex-1">
${p.main}
    </main>
    <footer class="wrap flex flex-wrap items-center justify-between gap-x-8 py-6">
      <p class="small">© ${new Date().getFullYear()} Nicholas Hernandez.</p>
      <a href="#top" class="nav-link">Back to top</a>
    </footer>
  </body>
</html>
`
}

// The silver layout is React (src/fun), so this page carries only the text; src/fun/blog.tsx puts it in a window.
function silverPage(p: Page) {
  return `<!doctype html>
<html lang="en">
  ${head(p, true)}
  <body>
    <div id="root"></div>
    <div id="blog-content" data-title="${escape(p.type === 'article' ? p.title : 'Blog')}" data-main="${p.path}" hidden>
${p.silver}
    </div>
  </body>
</html>
`
}

const date = (p: Post, className: string) =>
  `<p class="${className}"><time datetime="${p.date}">${showDate(p.date)}</time></p>`

function listPage(posts: Post[]): Page {
  const main = posts.map(
    (p) => `        <li class="split border-t-2 pt-8">
          <h2 class="title"><a href="/blog/${p.slug}.html" class="hover:text-accent">${escape(p.title)}</a></h2>
          <div>
            ${date(p, 'font-bold')}
            <p class="mt-3 text-muted-foreground">${escape(p.description)}</p>
          </div>
        </li>`,
  )
  const silver = posts.map(
    (p) => `        <li class="subpanel p-5">
          ${date(p, 'font-display text-xs font-bold tracking-wider uppercase')}
          <h2 class="mt-2 text-xl font-bold"><a href="/secret/blog/${p.slug}.html" class="link-underline text-accent">${escape(p.title)}</a></h2>
          <p class="mt-2 text-muted-foreground">${escape(p.description)}</p>
        </li>`,
  )
  const none = '        <li>No posts yet.</li>'
  return {
    path: '/blog.html',
    title: 'Blog',
    description: 'Notes from Nicholas Hernandez on IT, cybersecurity, and the projects behind this site.',
    type: 'website',
    main: `      <h1 class="display mb-[0.6em]">Blog<span class="text-accent">.</span></h1>
      <ol class="space-y-[clamp(3rem,5vw,5rem)]">
${main.join('\n') || none}
      </ol>`,
    silver: `      <ol class="space-y-5">
${silver.join('\n') || none}
      </ol>`,
  }
}

function postPage(p: Post): Page {
  // Posts are written by the site owner and reviewed before publishing, so the Markdown is trusted as-is.
  const body = marked.parse(p.body, { async: false }) as string
  return {
    path: `/blog/${p.slug}.html`,
    title: p.title,
    description: p.description,
    type: 'article',
    main: `      <article>
        ${date(p, 'font-bold')}
        <h1 class="title mt-5 max-w-5xl">${escape(p.title)}</h1>
        <p class="lead mt-8 max-w-3xl">${escape(p.description)}</p>
        <div class="post mt-12">
${body}
        </div>
      </article>
      <p class="mt-16"><a href="/blog.html" class="link">All posts</a></p>`,
    silver: `      ${date(p, 'font-display text-xs font-bold tracking-wider uppercase')}
      <p class="mt-3 max-w-prose text-lg font-bold">${escape(p.description)}</p>
      <div class="post mt-8">
${body}
      </div>
      <p class="mt-10"><a href="/secret/blog.html" class="link-underline font-bold text-accent">All posts</a></p>`,
  }
}

// Every blog page, keyed by the file path Vite would read it from if it were a real file.
function pages() {
  const file = (path: string) => normalizePath(resolve(root, path.slice(1)))
  const out = new Map<string, string>()
  const posts = readPosts()
  for (const p of [listPage(posts), ...posts.map(postPage)]) {
    out.set(file(p.path), mainPage(p))
    out.set(file(`/secret${p.path}`), silverPage(p))
  }
  return out
}

export default function blog(): Plugin {
  const built = pages()
  return {
    name: 'blog',
    enforce: 'pre',
    config: () => ({
      build: {
        rolldownOptions: {
          input: Object.fromEntries([...built.keys()].map((file) => [file.slice(root.length + 1, -5), file])),
        },
      },
    }),
    resolveId: (id) => (built.has(normalizePath(id)) ? normalizePath(id) : undefined),
    load: (id) => built.get(id),
    // npm run dev: build the page fresh on each request, so edits to a post show up on reload.
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0] ?? ''
        if (!/^(\/secret)?\/blog(\/[a-z0-9-]+)?\.html$/.test(path)) return next()
        const html = pages().get(normalizePath(resolve(root, path.slice(1))))
        if (!html) return next()
        res.setHeader('Content-Type', 'text/html')
        res.end(await server.transformIndexHtml(path, html))
      })
    },
  }
}
