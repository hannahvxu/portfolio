// A tiny line chart drawn with SVG (Scalable Vector Graphics: shapes
// described with code instead of pixels). The points are made up from
// the `seed` text, so each project gets its own wiggle that never changes.
function pointsFrom(seed, n = 10) {
  let h = 0
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  const pts = []
  for (let i = 0; i < n; i++) {
    h = (h * 1103515245 + 12345) >>> 0
    const trend = 36 - (i / (n - 1)) * 26 // rises from left to right
    const noise = ((h >>> 16) % 13) - 6 // a random wiggle of up to ±6
    pts.push([(i / (n - 1)) * 240, Math.min(40, Math.max(4, trend + noise))])
  }
  return pts
}

export default function Sparkline({ seed, className = '' }) {
  const pts = pointsFrom(seed)
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const [lx, ly] = pts[pts.length - 1]
  return (
    <svg className={`spark ${className}`} viewBox="-4 0 248 44" aria-hidden>
      {/* pathLength="1" lets CSS animate the line from 0% to 100% drawn */}
      <path d={`${d} L240,44 L0,44 Z`} className="spark__area" />
      <path d={d} pathLength="1" className="spark__line" />
      <circle cx={lx} cy={ly} r="3" className="spark__dot" />
    </svg>
  )
}
