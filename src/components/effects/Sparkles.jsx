import { useMemo } from 'react'
import { pair, seededRandom } from './random'

const COLORS = ['#fff4cf', '#ffd0ea', '#d8c4ff', '#cfe9ff']

function Star({ x, y, size, color, duration, delay }) {
  return (
    <svg className="sparkle" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"
      style={{ '--x': x, '--y': y, '--s': `${size}px`, '--c': color, '--dur': `${duration}s`, '--delay': `${delay}s` }}>
      <path d="M12 0c.7 7.2 4.1 10.6 12 12-7.9 1.4-11.3 4.8-12 12-.7-7.2-4.1-10.6-12-12C7.9 10.6 11.3 7.2 12 0z" />
    </svg>
  )
}

export default function Sparkles({ count = 20, seed = 13, className = '' }) {
  const stars = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: `${pair(rng, 2, 98)}%`,
      y: `${pair(rng, 3, 96)}%`,
      size: pair(rng, 8, 22),
      color: COLORS[Math.floor(rng() * COLORS.length)],
      duration: pair(rng, 2.2, 5),
      delay: -pair(rng, 0, 5),
    }))
  }, [count, seed])

  return (
    <div className={`particle-layer ${className}`} aria-hidden="true">
      {stars.map((s) => <Star key={s.id} {...s} />)}
    </div>
  )
}
