import { useMemo } from 'react'
import { pair, seededRandom } from './random'

const FILLS = [
  'linear-gradient(145deg, #ffd9eb, #ff7eb8)',
  'linear-gradient(145deg, #e8dcff, #a884ff)',
  'linear-gradient(145deg, #d9f0ff, #7fb8ff)',
  'linear-gradient(145deg, #fff1cf, #ffc46b)',
  'linear-gradient(145deg, #e5fff3, #79dcbb)',
  'linear-gradient(145deg, #ffe0e0, #ff9a9a)',
]

function Balloon({ left, size, fill, duration, delay, swayDuration }) {
  return (
    <div
      className="balloon-wrap"
      style={{ left, '--size': `${size}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <div className="balloon-sway" style={{ animationDuration: `${swayDuration}s` }}>
        <div className="balloon-body" style={{ '--fill': fill }}>
          <span className="balloon-shine" />
        </div>
        <div className="balloon-string" style={{ '--size': `${size}px` }} />
      </div>
    </div>
  )
}

export default function Balloons({ count = 12, seed = 7, fixed = false, className = '' }) {
  const balloons = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${pair(rng, -2, 96)}%`,
      size: pair(rng, 40, 76),
      fill: FILLS[Math.floor(rng() * FILLS.length)],
      duration: pair(rng, 14, 26),
      delay: -pair(rng, 0, 26),
      swayDuration: pair(rng, 2.4, 4.6),
    }))
  }, [count, seed])

  return (
    <div className={`particle-layer ${fixed ? 'fixed' : ''} ${className}`} aria-hidden="true">
      {balloons.map((b) => (
        <Balloon key={b.id} {...b} />
      ))}
    </div>
  )
}
