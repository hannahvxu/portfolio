import { useEffect, useRef } from 'react'

// Builds one mountain ridge as an SVG path, using "midpoint displacement":
// start with a straight line, then keep splitting each segment in half and
// nudging the middle point up or down by a shrinking random amount.
// That's how a lot of computer-generated terrain is made.
// The randomness comes from a "seed", so the shape never changes.
function ridge(seed, { base, height, rough = 0.5, width = 1440 }) {
  let h = seed
  const rand = () => ((h = (h * 1103515245 + 12345) >>> 0) >>> 8) / 16777216 // 0..1
  const n = 128 // number of segments (must be a power of 2)
  const ys = new Array(n + 1)
  ys[0] = base - height * rand()
  ys[n] = base - height * rand()
  for (let step = n, amp = height; step > 1; step /= 2, amp *= rough) {
    for (let i = step / 2; i < n; i += step) {
      ys[i] = (ys[i - step / 2] + ys[i + step / 2]) / 2 + (rand() - 0.5) * amp * 1.6
    }
  }
  // Rescale so the ridge always spans exactly from `base` up to `base - height`.
  const lo = Math.min(...ys)
  const hi = Math.max(...ys)
  const pts = ys.map((y, i) => [(i / n) * width, base - ((hi - y) / (hi - lo)) * height])
  const d = `M0,900 ${pts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} L${width},900 Z`
  return { d, pts }
}

// Four layers, back to front. `speed` is how much each one moves while
// you scroll (parallax). Far layers sink faster, so they seem to scroll
// past more slowly than the near ones, which is what makes it feel deep.
const layers = [
  { seed: 7, base: 560, height: 270, rough: 0.55, speed: 0.32 },
  { seed: 21, base: 640, height: 280, rough: 0.55, speed: 0.22 },
  { seed: 99, base: 720, height: 230, rough: 0.5, speed: 0.12 },
  { seed: 1234, base: 760, height: 160, rough: 0.45, speed: 0 },
]

export default function Mountains() {
  const ref = useRef(null)

  // On scroll, write the scroll position into a CSS variable (--y).
  // The stylesheet uses it to slide each layer at its own speed.
  // requestAnimationFrame keeps it smooth by updating once per frame.
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--y', `${window.scrollY}px`)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const front = ridge(layers[3].seed, layers[3])
  // Plant a flag on the tallest peak of the front ridge.
  const [fx, fy] = front.pts.reduce((a, b) => (b[1] < a[1] ? b : a))

  return (
    <div className="mountains" ref={ref} aria-hidden>
      <div className="sun" />
      <svg viewBox="0 220 1440 580" preserveAspectRatio="xMidYMax slice">
        {layers.map((l, i) => (
          <path
            key={l.seed}
            d={(i === 3 ? front : ridge(l.seed, l)).d}
            className={`ridge ridge--${i}`}
            style={{ '--speed': l.speed, animationDelay: `${i * 140}ms` }}
          />
        ))}
        <g className="flag ridge--3" style={{ '--speed': layers[3].speed }}>
          <line x1={fx} y1={fy} x2={fx} y2={fy - 46} />
          <path d={`M${fx},${fy - 46} l30,9 l-30,9 z`} />
        </g>
      </svg>
      <span className="scribble mountains__note" style={{ left: `${(fx / 1440) * 100}%` }}>
        next summit ↓
      </span>
    </div>
  )
}
