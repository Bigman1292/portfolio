import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import blog from './blog.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), blog()],
  // Build date shown in the footer ("Last updated"). Declared for TypeScript in src/build-info.d.ts.
  define: {
    __BUILD_DATE__: JSON.stringify(
      new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    ),
  },
  build: {
    // Never inline small files as data: URLs: the CSP allows images from this site only.
    assetsInlineLimit: 0,
    // Three pages: the site, the fun version (opened by `secret` in the terminal), and the 404 page CloudFront
    // serves for missing paths (set up in Phase 3). blog.ts adds the blog pages.
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
        secret: resolve(import.meta.dirname, 'secret.html'),
      },
    },
  },
})
