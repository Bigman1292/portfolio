const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-(--panel) backdrop-blur-md">
      <div aria-hidden="true" className="chrome-rule" />
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
        <p className="font-display text-xs tracking-wider uppercase">© {year} Nicholas Hernandez</p>
        <div className="flex gap-6 font-bold">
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
