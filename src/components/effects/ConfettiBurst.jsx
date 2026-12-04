import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { seededRandom } from './random'

const COLORS = ['#ff9ecb', '#ffd98a', '#c9a2ff', '#a9c9ff', '#ffffff', '#ffb3a7', '#b7f0dc']

/** A one-shot confetti explosion from the centre of the screen. */
export default function ConfettiBurst({ trigger }) {
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!trigger) return undefined
    setActive(true)
    const timer = window.setTimeout(() => setActive(false), 2800)
    return () => window.clearTimeout(timer)
  }, [trigger])

  const pieces = useMemo(() => {
    const rng = seededRandom(trigger + 99)
    return Array.from({ length: 90 }, (_, i) => {
      const angle = rng() * Math.PI * 2
      const power = 180 + rng() * 520
      return {
        id: i,
        x: Math.cos(angle) * power,
        y: Math.sin(angle) * power - 120,
        rotate: (rng() - 0.5) * 1200,
        color: COLORS[Math.floor(rng() * COLORS.length)],
        size: 6 + rng() * 10,
        delay: rng() * 0.18,
        duration: 1.5 + rng() * 1.1,
        round: rng() > 0.6,
      }
    })
  }, [trigger])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden="true"
        >
          {pieces.map((piece) => (
            <motion.span
              key={piece.id}
              className="absolute left-1/2 top-1/2 block"
              style={{
                width: piece.size,
                height: piece.round ? piece.size : piece.size * 1.8,
                borderRadius: piece.round ? '50%' : 2,
                background: piece.color,
                boxShadow: `0 0 12px ${piece.color}66`,
              }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.3, rotate: 0 }}
              animate={{
                x: piece.x,
                y: [0, piece.y, piece.y + 180, piece.y + 520],
                opacity: [0, 1, 1, 0],
                scale: [0.3, 1, 1, 0.8],
                rotate: piece.rotate,
              }}
              transition={{ duration: piece.duration, delay: piece.delay, ease: [0.16, 1, 0.3, 1], times: [0, 0.12, 0.7, 1] }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
