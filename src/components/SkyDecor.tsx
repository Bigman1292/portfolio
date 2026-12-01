import jet from '../assets/lowpoly/jet.svg'
import satellite from '../assets/lowpoly/satellite.svg'

// Big low-poly renders flying around the framed page, like 2000s homepage decorations.
// Fixed behind the frame; only on large screens, where there is sky to show them in.
function SkyDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden lg:block">
      <img
        src={jet}
        alt=""
        width={600}
        height={391}
        className="sky-float absolute top-[14%] left-[1%] w-[21vw] max-w-[440px] -rotate-[18deg]"
      />
      <img
        src={satellite}
        alt=""
        width={600}
        height={209}
        className="sky-float absolute top-[52%] right-[1%] w-[20vw] max-w-[400px] rotate-[8deg] [animation-delay:-3s]"
      />
    </div>
  )
}

export default SkyDecor
