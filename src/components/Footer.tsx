const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 py-6">
      <p className="small">
        © {year} Nicholas Hernandez. Last updated {__BUILD_DATE__}.
      </p>
      <div className="flex gap-8">
        <a href="https://github.com/Bigman1292/portfolio" className="nav-link">
          Source code
        </a>
        <a href="#top" className="nav-link">
          Back to top
        </a>
      </div>
    </footer>
  )
}

export default Footer
