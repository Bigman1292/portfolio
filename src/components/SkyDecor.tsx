import jet from '../assets/lowpoly/jet.webp'
import satellite from '../assets/lowpoly/satellite.webp'

// Each render fills the sky margin beside the 72rem frame (minus a gap), so it never hides behind the page.
const margin = 'w-[calc((100vw-72rem)/2-2rem)] max-w-[420px]'

// Big low-poly renders flying around the framed page, like 2000s homepage decorations.
// Fixed behind the frame; only from 2xl (1536px), where the margins are wide enough to show them.
// loading="lazy": while the container is hidden, the images are never downloaded.
function SkyDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden 2xl:block">
      <img
        src={jet}
        alt=""
        width={1000}
        height={456}
        loading="lazy"
        decoding="async"
        className={`sky-float absolute top-[16%] left-4 -rotate-6 ${margin}`}
      />
      <img
        src={satellite}
        alt=""
        width={900}
        height={403}
        loading="lazy"
        decoding="async"
        className={`sky-float absolute top-[55%] right-4 rotate-6 [animation-delay:-3s] ${margin}`}
      />
    </div>
  )
}

export default SkyDecor
