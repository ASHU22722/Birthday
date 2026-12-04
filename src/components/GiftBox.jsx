import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'
import { seededRandom } from './effects/random'

export default function GiftBox({ opened }) {
  const sparks = useMemo(() => {
    const rng = seededRandom(5)
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      x: (rng() - 0.5) * 210,
      y: -70 - rng() * 170,
      size: 5 + rng() * 9,
      color: ['#ffe6a8', '#ffb4d8', '#d9c0ff', '#bfe1ff'][i % 4],
      delay: rng() * 0.3,
    }))
  }, [])

  return (
    <div className="gift-scene" aria-hidden="true">
      <div className="gift-glow" />

      <AnimatePresence>
        {opened && (
          <motion.div
            className="gift-rays"
            initial={{ opacity: 0, scale: 0.25, rotate: 0 }}
            animate={{ opacity: [0, 0.9, 0.7, 0], scale: [0.25, 1.3, 1.7], rotate: 80 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="gift-box"
        animate={opened ? { y: [0, -16, -4, -8], scale: [1, 1.06, 1.02, 1.03] } : {}}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className="gift-base" />

        <motion.div
          className="gift-lid"
          style={{ transformOrigin: '18% 85%' }}
          initial={{ y: 0, rotate: 0, x: 0, opacity: 1 }}
          animate={opened ? { y: -100, x: -26, rotate: -24, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 0.85, 0.3, 1] }}
        >
          <div className="gift-bow">
            <span className="bow-loop left" />
            <span className="bow-loop right" />
            <span className="bow-knot" />
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {opened && (
          <>
            <motion.div
              className="absolute left-1/2 top-6 text-4xl"
              initial={{ y: 20, opacity: 0, scale: 0.4 }}
              animate={{ y: -70, opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1] }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
              style={{ x: '-50%' }}
            >
              ❤️
            </motion.div>
            {sparks.map((spark) => (
              <motion.span
                key={spark.id}
                className="absolute left-1/2 top-16 block rounded-full"
                style={{ width: spark.size, height: spark.size, background: spark.color, boxShadow: `0 0 12px ${spark.color}` }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{ x: spark.x, y: spark.y, opacity: [0, 1, 0], scale: [0, 1.3, 0.4] }}
                transition={{ duration: 1.4, delay: spark.delay, ease: 'easeOut' }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
