const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t-4 border-foreground">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 font-mono text-sm font-bold uppercase">
        <p>© {year} Nicholas Hernandez</p>
        <div className="flex gap-6">
          {/* Repo gets this name in Phase 2. */}
          <a href="https://github.com/Bigman1292/portfolio" className="link-underline">
            Source code
          </a>
          <a href="#top" className="link-underline">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
