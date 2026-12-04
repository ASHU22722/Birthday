import { useMemo } from 'react'
import { pair, seededRandom } from './random'

const COLORS = ['#ff2e7e', '#ff6ba4', '#ff9ec4', '#a80f4d']

export default function FloatingHearts({ count = 8, seed = 31, className = '' }) {
  const hearts = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: `${pair(rng, 2, 96)}%`,
      size: pair(rng, 12, 30),
      color: COLORS[Math.floor(rng() * COLORS.length)],
      duration: pair(rng, 12, 24),
      delay: -pair(rng, 0, 24),
      drift: `${pair(rng, -90, 90)}px`,
    }))
  }, [count, seed])

  return (
    <div className={`particle-layer ${className}`} aria-hidden="true">
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          className="heart-float"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          style={{
            '--x': heart.x,
            '--s': `${heart.size}px`,
            '--c': heart.color,
            '--dur': `${heart.duration}s`,
            '--delay': `${heart.delay}s`,
            '--drift': heart.drift,
          }}
        >
          <path d="M12 21.2S3.4 16.2 1.2 11.4C-0.8 6.7 2.2 2.8 6.3 2.8c2.3 0 4 1.3 4.9 3 1-1.7 2.6-3 4.9-3 4.1 0 7.1 3.9 5.1 8.6-2.2 4.8-10.8 9.8-10.8 9.8z" />
        </svg>
      ))}
    </div>
  )
}
