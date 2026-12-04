import { AnimatePresence, motion } from 'framer-motion'
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { CONFIG } from '../config'
import { seededRandom } from './effects/random'

const SPRINKLE_COLORS = ['#ffffff', '#ffd98a', '#b7f0dc', '#ffb3d9', '#c9b6ff', '#a9c9ff']
const CANDLE_COUNT = 5

function Sprinkles({ seed, count }) {
  const items = useMemo(() => {
    const rng = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${5 + rng() * 90}%`,
      top: `${28 + rng() * 62}%`,
      color: SPRINKLE_COLORS[Math.floor(rng() * SPRINKLE_COLORS.length)],
      rotate: `${rng() * 180}deg`,
    }))
  }, [seed, count])
  return items.map((s) => (
    <span
      key={s.id}
      className="cake-sprinkle"
      style={{ left: s.left, top: s.top, background: s.color, '--r': s.rotate }}
    />
  ))
}

function Candle({ index, lit, onBlow, smokeKey }) {
  const tilt = [-6, -3, 0, 3, 6][index] || 0
  return (
    <button
      type="button"
      className="candle"
      style={{ transform: `rotate(${tilt}deg)` }}
      onClick={onBlow}
      aria-label={lit ? `Blow out candle ${index + 1}` : `Candle ${index + 1} is blown out`}
      title={lit ? 'Tap to blow me out 💨' : 'Blown out'}
    >
      <span className="candle-wick" />
      {lit ? (
        <span className="candle-flame">
          <svg viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 1.5c3.1 6.9 8.6 10.6 8.6 17.1C20.6 25.2 16.8 30 12 30S3.4 25.2 3.4 18.6C3.4 12.1 8.9 8.4 12 1.5z" fill="#ff9b3d" />
            <path d="M12 10c2.2 4.3 5.3 6.9 5.3 10.6 0 3.3-2.3 5.8-5.3 5.8s-5.3-2.5-5.3-5.8C6.7 16.9 9.8 14.3 12 10z" fill="#ffd45e" />
            <path d="M12 18c1.2 2.3 2.6 3.6 2.6 5.5 0 1.8-1.2 3-2.6 3s-2.6-1.2-2.6-3c0-1.9 1.4-3.2 2.6-5.5z" fill="#fff7cc" />
          </svg>
        </span>
      ) : (
        <span key={smokeKey} className="smoke-wisp" style={{ animationDelay: `${index * 0.12}s` }} />
      )}
    </button>
  )
}

export default function CakeSection({ onWish }) {
  const [lit, setLit] = useState(() => Array(CANDLE_COUNT).fill(true))
  const [smokeKey, setSmokeKey] = useState(0)
  const wished = lit.every((value) => !value)

  useEffect(() => {
    if (wished) onWish?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wished])

  const blowOne = (index) => {
    if (!lit[index]) return
    setLit((previous) => previous.map((value, i) => (i === index ? false : value)))
    setSmokeKey((value) => value + 1)
  }

  const blowAll = () => {
    if (wished) return
    setLit(Array(CANDLE_COUNT).fill(false))
    setSmokeKey((value) => value + 1)
  }

  const relight = () => {
    setLit(Array(CANDLE_COUNT).fill(true))
    setSmokeKey((value) => value + 1)
  }

  return (
    <section id="cake" className="section-shell relative scroll-mt-24 py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="text-center lg:text-left"
        >
          <span className="eyebrow">
            <Flame size={13} className="text-butter" /> {CONFIG.cake.eyebrow}
          </span>
          <h2 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            <span className="gradient-text">{CONFIG.cake.title}</span>
            <span className="font-script text-5xl font-normal text-blush sm:text-6xl"> ✨</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/65 sm:text-base lg:mx-0">
            Close your eyes, think of something wonderful, and blow out the candles. {CONFIG.cake.hint}
          </p>

          <div className="mt-8 flex min-h-[56px] flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start">
            <AnimatePresence mode="wait">
              {!wished ? (
                <motion.button
                  key="wish"
                  type="button"
                  className="btn btn-primary"
                  onClick={blowAll}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Sparkles size={19} /> {CONFIG.cake.wishButton} ✨
                </motion.button>
              ) : (
                <motion.button
                  key="relight"
                  type="button"
                  className="btn btn-ghost"
                  onClick={relight}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <RotateCcw size={18} /> {CONFIG.cake.relightButton}
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {wished && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="glass mt-6 rounded-2xl px-6 py-5 text-center lg:text-left"
              >
                <p className="font-script text-2xl gradient-text-warm sm:text-3xl">{CONFIG.cake.wishMessage} ❤️</p>
                <p className="mt-2 text-xs text-white/50">It's already on its way. ✨</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="glass relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[2rem] px-3 py-8"
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-rose/15 to-transparent" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lilac/20 blur-3xl" />

          <div className="cake-scene">
            <div className="cake-halo" />
            <div className="cake-plate" />

            <div className="cake-tier bottom">
              <div className="cake-drip" />
              <Sprinkles seed={44} count={24} />
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className="cake-pearl" style={{ left: `${6 + i * 11}%` }} />
              ))}
            </div>
            <div className="cake-cap bottom-cap" />

            <div className="cake-tier top">
              <div className="cake-drip" />
              <Sprinkles seed={88} count={16} />
            </div>
            <div className="cake-cap top-cap" />

            <div className="candles-row">
              {lit.map((isLit, index) => (
                <Candle key={index} index={index} lit={isLit} smokeKey={smokeKey} onBlow={() => blowOne(index)} />
              ))}
            </div>
          </div>

          <span className="absolute bottom-4 right-5 flex items-center gap-1.5 text-[11px] text-white/35">
            <Wind size={13} /> tap the candles
          </span>
        </motion.div>
      </div>
    </section>
  )
}
