const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t-3 border-(--win-border) bg-(--title-bg) text-(--title-text)">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 text-sm">
        <p className="font-display text-xs font-bold tracking-wider uppercase">© {year} Nicholas Hernandez</p>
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
