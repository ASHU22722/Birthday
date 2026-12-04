import { useMemo } from 'react'
import { pair, seededRandom } from './random'

const COLORS = ['#ffe9a8', '#ffcf6b', '#ff9ec4', '#ffffff', '#ff6aa2']

export default function Sparkles({ count = 24, seed = 13, className = '' }) {
  const stars = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: `${pair(rng, 2, 98)}%`,
      y: `${pair(rng, 3, 96)}%`,
      size: pair(rng, 7, 18),
      color: COLORS[Math.floor(rng() * COLORS.length)],
      duration: pair(rng, 2.2, 5),
      delay: -pair(rng, 0, 5),
    }))
  }, [count, seed])

  return (
    <div className={`particle-layer ${className}`} aria-hidden="true">
      {stars.map((star) => (
        <svg
          key={star.id}
          className="sparkle"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          style={{
            '--x': star.x,
            '--y': star.y,
            '--s': `${star.size}px`,
            '--c': star.color,
            '--dur': `${star.duration}s`,
            '--delay': `${star.delay}s`,
          }}
        >
          <path d="M12 0c.7 7.2 4.1 10.6 12 12-7.9 1.4-11.3 4.8-12 12-.7-7.2-4.1-10.6-12-12C7.9 10.6 11.3 7.2 12 0z" />
        </svg>
      ))}
    </div>
  )
}
