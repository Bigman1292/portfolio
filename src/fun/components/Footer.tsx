import { ArrowUpIcon } from './icons'

const year = new Date().getFullYear()

// CC BY 3.0 asks for the title, author, source, license, and a note of changes. Keep in sync with
// scripts/models/CREDITS.md.
const models = [
  { title: 'Drone', author: 'NateGazzard', href: 'https://poly.pizza/m/DNbUoMtG3H' },
  { title: 'Satellite', author: 'AroniaStudios', href: 'https://poly.pizza/m/K7kE2DCBY8' },
  { title: 'Server rack', author: 'Jeremy Eyring', href: 'https://poly.pizza/m/6ijQclm8jxw' },
]

// mainHref: the same page in the main version.
function Footer({ mainHref = '/' }: { mainHref?: string }) {
  return (
    <footer className="border-t-3 border-(--win-border) bg-(--title-bg) text-(--title-text)">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 pt-4 text-sm">
        <p className="font-display text-xs font-bold tracking-wider uppercase">
          © {year} Nicholas Hernandez · Last updated {__BUILD_DATE__}
        </p>
        <div className="flex items-center gap-6 font-bold">
          {/* Repo gets this name in Phase 2. */}
          <a href={mainHref} className="link-underline">
            Main version
          </a>
          <a href="https://github.com/Bigman1292/portfolio" className="link-underline">
            Source code
          </a>
          <a href="#top" aria-label="Back to top" className="icon-button">
            <ArrowUpIcon />
          </a>
        </div>
      </div>
      <p className="px-5 pt-2 pb-4 text-xs leading-relaxed">
        3D models via Poly Pizza, licensed{' '}
        <a href="https://creativecommons.org/licenses/by/3.0/" className="link-underline">
          CC BY 3.0
        </a>
        , re-rendered for this site:{' '}
        {models.map((model, i) => (
          <span key={model.href}>
            <a href={model.href} className="link-underline">
              {model.title}
            </a>{' '}
            by {model.author}
            {i < models.length - 1 ? ' · ' : ''}
          </span>
        ))}{' '}
        (logo removed from the rack).
      </p>
    </footer>
  )
}

export default Footer
