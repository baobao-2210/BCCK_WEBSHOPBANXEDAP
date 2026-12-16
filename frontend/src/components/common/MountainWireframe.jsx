import { useMemo } from 'react'

/**
 * 3D Perspective Quad-Grid Alpine Mountain Wireframe (lightweight static SVG).
 * Uses sharp conical/cusp height fields (exp(-r)) instead of rounded Gaussians
 * so the peaks rise cleanly with crisp angular crests behind the hero bicycle.
 */
export default function MountainWireframe() {
  const { hPaths, vPaths } = useMemo(() => {
    const cols = 34
    const rows = 18

    // Sharp alpine cusp peak helper: pointed apex at (cx, cz)
    const sharpPeak = (u, v, cx, cz, rx, rz, amp, sharpness = 2.05) => {
      const dist = Math.hypot((u - cx) / rx, (v - cz) / rz)
      return Math.exp(-dist * sharpness) * amp
    }

    const heightAt = (u, v) => {
      // Main tall pointed alpine summit behind center-left of bike
      const p1 = sharpPeak(u, v, 0.36, 0.62, 0.19, 0.24, 1.48, 2.2)

      // Sharp twin peak rising toward center-right
      const p2 = sharpPeak(u, v, 0.62, 0.56, 0.16, 0.22, 1.12, 2.35)

      // Left jagged spur peak
      const p3 = sharpPeak(u, v, 0.15, 0.48, 0.13, 0.19, 0.78, 2.25)

      // Right distant sharp crest
      const p4 = sharpPeak(u, v, 0.83, 0.5, 0.14, 0.2, 0.74, 2.3)

      // Subtle angular ridge serration (triangle-wave fold for crisp alpine facet lines)
      const ridgeFacet =
        0.07 * (1 - Math.abs(((u * 9 + v * 3) % 2) - 1)) * Math.exp(-Math.pow((v - 0.54) / 0.32, 2))

      // Taper cleanly to flat ground near foreground (v -> 0) and far edges
      const edgeFade =
        Math.min(1, v * 3.4) * Math.min(1, (1 - Math.abs(u - 0.5) * 1.85) * 2.2 + 0.15)
      return Math.max(0, (p1 + p2 + p3 + p4 + ridgeFacet) * Math.max(0, edgeFade))
    }

    const project = (u, v) => {
      const h = heightAt(u, v)
      const depth = 1 + v * 0.65
      const worldX = (u - 0.5) * 1440
      const sx = 600 + worldX / depth
      const baseY = 505 - v * 175
      const sy = baseY - (h * 250) / depth
      return [Number(sx.toFixed(1)), Number(sy.toFixed(1))]
    }

    const grid = []
    for (let r = 0; r <= rows; r++) {
      const row = []
      const v = r / rows
      for (let c = 0; c <= cols; c++) {
        const u = c / cols
        row.push(project(u, v))
      }
      grid.push(row)
    }

    const horiz = grid.map((row) =>
      row.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x} ${y}`).join(' '),
    )

    const vert = []
    for (let c = 0; c <= cols; c++) {
      let d = ''
      for (let r = 0; r <= rows; r++) {
        const [x, y] = grid[r][c]
        d += `${r === 0 ? 'M' : 'L'}${x} ${y} `
      }
      vert.push(d.trim())
    }

    return { hPaths: horiz, vPaths: vert }
  }, [])

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 520"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[88%] w-full select-none"
    >
      <defs>
        <linearGradient id="alpineMeshStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#141519" stopOpacity="0.04" />
          <stop offset="22%" stopColor="#141519" stopOpacity="0.18" />
          <stop offset="52%" stopColor="#141519" stopOpacity="0.22" />
          <stop offset="80%" stopColor="#262A56" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#262A56" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <g stroke="url(#alpineMeshStroke)" strokeWidth="0.9" vectorEffect="non-scaling-stroke">
        {hPaths.map((d, i) => (
          <path key={`h-${i}`} d={d} />
        ))}
        {vPaths.map((d, i) => (
          <path key={`v-${i}`} d={d} />
        ))}
      </g>
    </svg>
  )
}
