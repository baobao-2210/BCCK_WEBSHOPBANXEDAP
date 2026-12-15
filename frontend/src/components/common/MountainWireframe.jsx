import { useMemo } from 'react'

/**
 * 3D Perspective Quad-Grid Mountain Terrain Wireframe (lightweight static SVG).
 * Projects a regular (x, z) grid with smooth twin mountain peaks onto 2D screen space,
 * matching the crisp architectural mesh behind the Hero copy in the reference image.
 */
export default function MountainWireframe() {
  const { hPaths, vPaths } = useMemo(() => {
    const cols = 30
    const rows = 20

    // Deterministic smooth twin-peak mountain height field h(u, v) in [0..1]
    const heightAt = (u, v) => {
      // Primary ridge peak on left-center (u ~ 0.28, v ~ 0.62)
      const dx1 = (u - 0.28) / 0.22
      const dz1 = (v - 0.62) / 0.26
      const p1 = Math.exp(-(dx1 * dx1 + dz1 * dz1)) * 1.15

      // Secondary ridge peak sloping toward right-middle (u ~ 0.54, v ~ 0.48)
      const dx2 = (u - 0.54) / 0.2
      const dz2 = (v - 0.48) / 0.22
      const p2 = Math.exp(-(dx2 * dx2 + dz2 * dz2)) * 0.68

      // Left shoulder ridge (u ~ 0.08, v ~ 0.42)
      const dx3 = (u - 0.08) / 0.18
      const dz3 = (v - 0.42) / 0.2
      const p3 = Math.exp(-(dx3 * dx3 + dz3 * dz3)) * 0.52

      // Gentle foothills ripple
      const ripple =
        0.06 * Math.sin(u * 13.0 + v * 6.0) * Math.exp(-Math.pow((v - 0.5) / 0.35, 2))

      // Taper smoothly to flat ground along foreground (v -> 0) and right edge (u -> 1)
      const edgeFade = Math.min(1, v * 3.2) * Math.max(0, 1 - Math.pow(Math.max(0, u - 0.72) / 0.32, 2))
      return Math.max(0, (p1 + p2 + p3 + ripple) * edgeFade)
    }

    // Project grid point (u in [0..1], v in [0..1] where v=0 is foreground, v=1 is horizon)
    const project = (u, v) => {
      const h = heightAt(u, v)
      // Mild perspective foreshortening
      const depth = 1 + v * 0.72
      const worldX = (u - 0.38) * 920
      const sx = 290 + worldX / depth + v * 58
      const baseY = 475 - v * 210
      const sy = baseY - (h * 215) / depth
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
      viewBox="0 0 820 480"
      preserveAspectRatio="xMinYMax slice"
      fill="none"
      className="pointer-events-none absolute bottom-0 left-0 h-[84%] w-[68%] select-none"
    >
      <defs>
        <linearGradient id="meshFadeX" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#111214" stopOpacity="0.16" />
          <stop offset="68%" stopColor="#111214" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#111214" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#meshFadeX)" strokeWidth="0.75">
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
