import { useMemo } from 'react'
import { pair, seededRandom } from './random'

/* Gold + rose confetti, matching the reference image's warm sparkle. */
const COLORS = ['#ffcf6b', '#ff9a3c', '#ff2e7e', '#ff7eb0', '#ffe9a8', '#ffffff']

export default function FallingConfetti({ count = 46, seed = 21, fixed = false, className = '' }) {
  const pieces = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => {
      const isRibbon = rng() > 0.6
      return {
        id: i,
        x: `${pair(rng, -2, 100)}%`,
        w: isRibbon ? pair(rng, 4, 7) : pair(rng, 7, 12),
        h: isRibbon ? pair(rng, 14, 22) : pair(rng, 6, 10),
        c: COLORS[Math.floor(rng() * COLORS.length)],
        dur: pair(rng, 10, 22),
        delay: -pair(rng, 0, 22),
        drift: `${pair(rng, -120, 120)}px`,
        rot: `${Math.round(pair(rng, 360, 1200))}deg`,
      }
    })
  }, [count, seed])

  return (
    <div className={`particle-layer ${fixed ? 'fixed' : ''} ${className}`} aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            '--x': p.x,
            '--w': `${p.w}px`,
            '--h': `${p.h}px`,
            '--c': p.c,
            '--dur': `${p.dur}s`,
            '--delay': `${p.delay}s`,
            '--drift': p.drift,
            '--rot': p.rot,
            borderRadius: p.w < 9 ? '2px' : '50%',
          }}
        />
      ))}
    </div>
  )
}
