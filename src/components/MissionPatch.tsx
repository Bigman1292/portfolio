import type { Patch, PatchIcon } from '../projects'

// Icon strokes in a 24x24 box, drawn for these patches.
const icons: Record<PatchIcon, string> = {
  shield: 'M12 2.5 4.5 5.5v5.8c0 4.6 3.2 8.6 7.5 10.2 4.3-1.6 7.5-5.6 7.5-10.2V5.5Z M8.6 12l2.4 2.4 4.4-4.6',
  cloud: 'M7.5 18.5h9.8a4.2 4.2 0 0 0 .4-8.4 5.8 5.8 0 0 0-11.2 1.2 3.6 3.6 0 0 0 1 7.2Z M12 11v5 M9.8 13.5 12 11l2.2 2.5',
  server: 'M4.5 3.5h15v7h-15Z M4.5 13.5h15v7h-15Z M8 7h.01 M8 17h.01 M12 7h4 M12 17h4',
  target: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17 M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7 M12 1v5 M12 18v5 M1 12h5 M18 12h5',
  network: 'M12 2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5 M5 16.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5 M19 16.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5 M12 7.5V12 M12 12l-5.4 4.8 M12 12l5.4 4.8',
}

// Embroidered-style mission patch: gold rim, stitched ring, name over the top, motto under the bottom.
// Decorative (the project title is the real heading), so it is hidden from screen readers.
function MissionPatch({ patch, className = '' }: { patch: Patch; className?: string }) {
  const top = `patch-${patch.icon}-top`
  const bottom = `patch-${patch.icon}-bottom`
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={className}>
      <defs>
        {/* Text arcs: the top one runs clockwise over the top, the bottom one counter-clockwise under it,
            so both read left to right and upright. */}
        {/* Both text bands sit between the two stitched rings (r 31 to 51). */}
        <path id={top} d="M21 60a39 39 0 0 1 78 0" />
        <path id={bottom} d="M14 60a46 46 0 0 0 92 0" />
      </defs>
      <circle cx="60" cy="60" r="57" className="patch-bg" />
      <circle cx="60" cy="60" r="56" strokeWidth="4" className="patch-rim" />
      <circle cx="60" cy="60" r="51" strokeWidth="1.2" className="patch-stitch" />
      <circle cx="60" cy="60" r="31" strokeWidth="1.2" className="patch-stitch" />
      <text fontSize="9" className="patch-text">
        <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">
          {patch.name.toUpperCase()}
        </textPath>
      </text>
      <text fontSize="7" className="patch-text">
        <textPath href={`#${bottom}`} startOffset="50%" textAnchor="middle">
          {patch.motto.toUpperCase()}
        </textPath>
      </text>
      <path d={icons[patch.icon]} transform="translate(42 42) scale(1.5)" strokeWidth="1.6" className="patch-icon" />
    </svg>
  )
}

export default MissionPatch
