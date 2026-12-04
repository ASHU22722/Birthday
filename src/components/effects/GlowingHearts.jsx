import { useMemo } from 'react'
import { pair, seededRandom } from './random'

const PALETTE = ['#ff1f6d', '#ff5a9a', '#a80f4d', '#ff8fbc', '#e0115f']

/**
 * The reference design's signature element: large, soft, glowing red hearts
 * scattered across the background (bokeh-style), drifting slowly.
 */
export default function GlowingHearts({ count = 12, seed = 7, className = '' }) {
  const hearts = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: `${pair(rng, -3, 97)}%`,
      y: `${pair(rng, 2, 96)}%`,
      size: pair(rng, 34, 120),
      color: PALETTE[Math.floor(rng() * PALETTE.length)],
      opacity: pair(rng, 0.18, 0.62),
      dx: `${pair(rng, -40, 40)}px`,
      dy: `${pair(rng, -45, 45)}px`,
      dur: pair(rng, 7, 16),
      delay: -pair(rng, 0, 16),
    }))
  }, [count, seed])

  return (
    <div className={`particle-layer ${className}`} aria-hidden="true">
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          className="bokeh-heart"
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{
            '--x': heart.x,
            '--y': heart.y,
            '--s': `${heart.size}px`,
            '--c': heart.color,
            '--o': heart.opacity,
            '--dx': heart.dx,
            '--dy': heart.dy,
            '--dur': `${heart.dur}s`,
            '--delay': `${heart.delay}s`,
          }}
        >
          <path d="M12 21.2S3.4 16.2 1.2 11.4C-0.8 6.7 2.2 2.8 6.3 2.8c2.3 0 4 1.3 4.9 3 1-1.7 2.6-3 4.9-3 4.1 0 7.1 3.9 5.1 8.6-2.2 4.8-10.8 9.8-10.8 9.8z" />
        </svg>
      ))}
    </div>
  )
}
