import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import type { ProjectImage } from '../projects'
import { ArrowLeftIcon } from './icons'

// Project photos plus a lightbox built on the native <dialog>: it traps focus, closes on Esc,
// and returns focus to the thumbnail. The open/close animation is CSS (.lightbox in index.css).
function Gallery({ images }: { images: ProjectImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState<ProjectImage | null>(null)
  // Several images: uniform 4:3 grid. A single image: shown larger at its own shape, so nothing is cropped.
  const grid = images.length > 1

  // The browser or phone back button closes the lightbox instead of leaving the page.
  useEffect(() => {
    const onPop = () => dialogRef.current?.close()
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  function open(event: MouseEvent<HTMLAnchorElement>, image: ProjectImage) {
    // Let Ctrl/Cmd/Shift/middle clicks open the image in a new tab as a normal link.
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    flushSync(() => setCurrent(image)) // render the image before the dialog opens, so it animates in with content
    dialogRef.current?.showModal()
    history.pushState({ lightbox: true }, '')
  }

  // Closed by the Back button, Esc, or a backdrop click: drop the history entry pushed on open.
  function onClose() {
    if (history.state?.lightbox) history.back()
  }

  return (
    <>
      <ul className={grid ? 'mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4' : 'mt-6 max-w-xl'}>
        {images.map((image) => (
          <li key={image.full}>
            <figure>
              <a
                href={image.full}
                aria-haspopup="dialog"
                onClick={(event) => open(event, image)}
                className="group block cursor-zoom-in overflow-hidden rounded-2xl border-2 border-(--panel-border) shadow-[0_10px_24px_-12px_var(--neon-violet)] transition hover:shadow-[0_0_26px_var(--neon-blue)] motion-safe:hover:-translate-y-1"
              >
                <img
                  src={image.thumb}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-full transition duration-300 motion-safe:group-hover:scale-105 ${grid ? 'aspect-4/3 object-cover' : 'h-auto'}`}
                />
              </a>
              <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current?.caption}
        onClose={onClose}
        // The content fills the dialog, so a click whose target is the dialog itself landed on the backdrop.
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
      >
        {current && (
          <div className="subpanel bg-background p-3 text-foreground md:p-4">
            <div className="mb-4 flex items-center justify-between gap-4">
              <button type="button" onClick={() => dialogRef.current?.close()} className="y2k-button min-h-11">
                <ArrowLeftIcon />
                Back
              </button>
              <p className="text-right font-display text-xs font-bold tracking-wider uppercase">{current.caption}</p>
            </div>
            <img
              src={current.full}
              alt={current.alt}
              width={current.width}
              height={current.height}
              decoding="async" // decode the big image off the main thread so the open animation stays smooth
              className="mx-auto block rounded-2xl"
            />
          </div>
        )}
      </dialog>
    </>
  )
}

export default Gallery
