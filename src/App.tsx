import About from './components/About'
import Certifications from './components/Certifications'
import CodeBackdrop from './components/CodeBackdrop'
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-20 focus:rounded-full focus:bg-highlight focus:px-5 focus:py-2 focus:font-bold focus:text-highlight-foreground"
      >
        Skip to content
      </a>
      <CodeBackdrop />
      <Header />
      <main id="main" className="mx-auto max-w-5xl px-6">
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
