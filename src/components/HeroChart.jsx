// The big chart in the header: "my skills over time", drawn in on page load.
// It's decoration, so screen readers skip it (aria-hidden).
const W = 520
const H = 320
const data = [12, 14, 13, 18, 17, 24, 23, 31, 36, 34, 45, 52, 58, 71] // made-up, always going up

export default function HeroChart() {
  const step = W / (data.length - 1)
  const pts = data.map((v, i) => [i * step, H - (v / 80) * H])
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
  const area = `${line} L${W},${H} L0,${H} Z`
  const [lx, ly] = pts[pts.length - 1]

  return (
    <figure className="hero-chart" aria-hidden>
      <svg viewBox={`-40 -30 ${W + 80} ${H + 70}`}>
        {/* axes */}
        <line x1="0" y1={H} x2={W} y2={H} className="axis" />
        <line x1="0" y1="0" x2="0" y2={H} className="axis" />
        {[0, 1, 2, 3].map((i) => (
          <text key={i} x={(i * W) / 3} y={H + 24} className="tick" textAnchor="middle">
            {2024 + i}
          </text>
        ))}
        <path d={area} className="hero-chart__area" />
        <path d={line} pathLength="1" className="hero-chart__line" />
        <circle cx={lx} cy={ly} r="7" className="hero-chart__dot" />
        <circle cx={lx} cy={ly} r="7" className="hero-chart__pulse" />
      </svg>
      <figcaption className="scribble hero-chart__note">you are here ↗</figcaption>
      <span className="hero-chart__label mono">fig. 0 · skills, cumulative (index)</span>
    </figure>
  )
}
