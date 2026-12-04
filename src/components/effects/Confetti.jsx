import { useMemo } from 'react'
import { pair, seededRandom } from './random'

const COLORS = ['#ff9ecb', '#ffd98a', '#c9a2ff', '#a9c9ff', '#ffffff', '#ffb3a7', '#b7f0dc']

export default function FallingConfetti({ count = 38, seed = 21, fixed = false, className = '' }) {
  const pieces = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => {
      const isRibbon = rng() > 0.55
      return {
        id: i,
        x: `${pair(rng, -2, 100)}%`,
        w: isRibbon ? pair(rng, 5, 8) : pair(rng, 8, 14),
        h: isRibbon ? pair(rng, 16, 26) : pair(rng, 7, 12),
        c: COLORS[Math.floor(rng() * COLORS.length)],
        dur: pair(rng, 9, 19),
        delay: -pair(rng, 0, 20),
        drift: `${pair(rng, -140, 140)}px`,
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
