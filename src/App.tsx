import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-20 focus:border-3 focus:border-foreground focus:bg-highlight focus:px-4 focus:py-2 focus:font-bold focus:text-highlight-foreground focus:uppercase"
      >
        Skip to content
      </a>
      <Header />
      {/* Thick side borders frame the content column on wider screens: brutalism's visible structure. */}
      <main id="main" className="mx-auto max-w-5xl border-foreground px-6 md:border-x-4">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
