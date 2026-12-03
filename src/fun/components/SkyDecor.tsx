import jet from '../../assets/lowpoly/jet.webp'
import satelliteSpin from '../../assets/lowpoly/satellite-spin.webp'

// Each render fills the sky margin beside the 72rem frame (minus a gap), so it never hides behind the page.
const margin = 'w-[calc((100vw-72rem)/2-2rem)] max-w-[420px]'

// Sky decorations around the framed page, fixed behind it. The sun and moon show once the side margins
// are wide enough (1340px); the big 3D renders need more room (2xl, 1536px).
// loading="lazy": while an image is hidden, it is never downloaded.
function SkyDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden min-[1340px]:block"
    >
      <div className="celestial celestial-sun" />
      <div className="celestial celestial-moon" />
      <img
        src={jet}
        alt=""
        width={1000}
        height={553}
        loading="lazy"
        decoding="async"
        className={`sky-float absolute top-[16%] left-4 hidden -rotate-6 2xl:block ${margin}`}
      />
      {/* Float on the wrapper, slow spin on the strip inside. */}
      <div className={`sky-float absolute top-[55%] right-4 hidden [animation-delay:-3s] 2xl:block ${margin}`}>
        <div className="spin-sprite spin-slow">
          <img src={satelliteSpin} alt="" width={11520} height={227} loading="lazy" decoding="async" />
        </div>
      </div>
    </div>
  )
}

export default SkyDecor
