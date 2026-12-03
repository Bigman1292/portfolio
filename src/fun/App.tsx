import { useEffect } from 'react'
import About from './components/About'
import Certifications from './components/Certifications'
import ClickSparkles from './components/ClickSparkles'
import CodeBackdrop from './components/CodeBackdrop'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import SkyDecor from './components/SkyDecor'
import { Changelog, StatusWidget, TerminalWidget } from './components/Widgets'
import { flashSection } from './flash'

// 2000s homepage layout: one framed page over a sky, with a left rail, the main column, and a right rail.
// DOM order is main, left rail, right rail, so phones and screen readers get the main content first;
// the grid places the rails beside it on large screens.
function App() {
  // Highlight the section window a link jumps to (and the one in the URL when the page opens).
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest?.('a[href^="#"]')
      if (link) flashSection(link.getAttribute('href')!.slice(1))
    }
    if (location.hash) flashSection(location.hash.slice(1))
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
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
        <Header />
        <div className="grid gap-5 p-3 md:p-5 lg:grid-cols-[15rem_minmax(0,1fr)_15rem]">
          <main id="main" className="space-y-5 lg:col-start-2 lg:row-start-1">
            <Hero />
            <About />
            <Projects />
            <Experience />
          </main>
          <aside aria-label="Contact and credentials" className="space-y-5 lg:col-start-1 lg:row-start-1">
            <Contact />
            <Certifications />
          </aside>
          <aside aria-label="Status and skills" className="space-y-5 lg:col-start-3 lg:row-start-1">
            <StatusWidget />
            <TerminalWidget />
            <Skills />
            <Changelog />
          </aside>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default App
