// Silver blog pages (built by blog.ts under /secret/). The page carries the post as hidden HTML; this puts it
// in a window inside the same sky, frame, header, and footer as secret.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ClickSparkles from './components/ClickSparkles'
import CodeBackdrop from './components/CodeBackdrop'
import Footer from './components/Footer'
import Header from './components/Header'
import SkyDecor from './components/SkyDecor'
import { Sparkle } from './components/icons'

const source = document.getElementById('blog-content')!
const { title, main } = source.dataset
const html = source.innerHTML // written by blog.ts at build time from the site's own posts, not visitor input
source.remove()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-20 focus:rounded-full focus:bg-highlight focus:px-5 focus:py-2 focus:font-bold focus:text-highlight-foreground"
    >
      Skip to content
    </a>
    <CodeBackdrop />
    <ClickSparkles />
    <SkyDecor />
    <div className="site-frame mx-auto my-4 max-w-6xl md:my-8">
      <Header home="/secret.html" />
      <main id="main" className="p-3 md:p-5">
        <article aria-labelledby="post-title" className="panel">
          <h1 id="post-title" className="panel-title">
            <Sparkle className="size-4 shrink-0" />
            {title}
          </h1>
          <div className="panel-body" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </main>
      <Footer mainHref={main} />
    </div>
  </StrictMode>,
)
