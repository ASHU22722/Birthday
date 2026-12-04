import { AnimatePresence, motion } from 'framer-motion'
import { Flame, Heart, Infinity as InfinityIcon, RotateCcw, Sparkles, Wind } from 'lucide-react'
import { useMemo, useState } from 'react'
import { CONFIG } from '../config'
import { seededRandom } from './effects/random'

const CANDLE_COUNT = 5
const PEARLS = Array.from({ length: 9 }, (_, i) => 6 + i * 11)

function Candle({ index, lit, onBlow, smokeKey }) {
  const tilt = [-6, -3, 0, 3, 6][index] || 0
  return (
    <button
      type="button"
      className="candle"
      style={{ transform: `rotate(${tilt}deg)` }}
      onClick={onBlow}
      aria-label={lit ? `Blow out candle ${index + 1}` : `Candle ${index + 1} blown out`}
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

function RailIcon({ name }) {
  if (name === 'rose') return <Heart size={22} />
  if (name === 'infinity') return <InfinityIcon size={24} />
  if (name === 'sparkle') return <Sparkles size={22} />
  return <Heart size={22} fill="currentColor" />
}

/** Screen 6 — cake, fireworks, thank-you note and icon rail. */
export default function CakeSection({ onWish }) {
  const [lit, setLit] = useState(() => Array(CANDLE_COUNT).fill(true))
  const [smokeKey, setSmokeKey] = useState(0)
  const wished = lit.every((value) => !value)

  const sprinkles = useMemo(() => {
    const rng = seededRandom(44)
    return Array.from({ length: 26 }, (_, i) => ({
      id: i,
      left: `${5 + rng() * 90}%`,
      top: `${30 + rng() * 60}%`,
      rotate: `${rng() * 180}deg`,
      color: ['#ffffff', '#ffcf6b', '#ffb3d9', '#ff5a9a'][i % 4],
    }))
  }, [])

  const blowOne = (index) => {
    if (!lit[index]) return
    setLit((previous) => previous.map((value, i) => (i === index ? false : value)))
    setSmokeKey((value) => value + 1)
  }

  const blowAll = () => {
    if (wished) return
    setLit(Array(CANDLE_COUNT).fill(false))
    setSmokeKey((value) => value + 1)
    onWish?.()
  }

  const relight = () => {
    setLit(Array(CANDLE_COUNT).fill(true))
    setSmokeKey((value) => value + 1)
  }

  return (
    <section id="cake" className="section-shell relative scroll-mt-24 py-20 sm:py-28">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="text-center">
        <h2 className="font-serif text-3xl font-semibold text-white sm:text-5xl">{CONFIG.cake.title}</h2>
        <p className="mt-1 font-script text-5xl font-bold gradient-text sm:text-7xl">{CONFIG.cake.scriptName} <Heart size={32} fill="currentColor" className="inline text-[#ff2e7e]" /></p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 40, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8 }} className="relative mt-10 flex flex-col items-center">
        <div className="cake-scene">
          <div className="cake-halo" />
          <div className="cake-plate" />

          <div className="cake-tier bottom">
            <div className="cake-drip" />
            {sprinkles.map((s) => (
              <span key={s.id} className="cake-sprinkle" style={{ left: s.left, top: s.top, background: s.color, transform: `rotate(${s.rotate})`, width: 7, height: 3, borderRadius: 2, position: 'absolute' }} />
            ))}
            {PEARLS.map((left, i) => <span key={i} className="cake-pearl" style={{ left: `${left}%` }} />)}
          </div>
          <div className="cake-cap bottom-cap" />

          <div className="cake-tier top">
            <div className="cake-drip" />
            {sprinkles.slice(0, 14).map((s) => (
              <span key={s.id} className="cake-sprinkle" style={{ left: s.left, top: s.top, background: s.color, transform: `rotate(${s.rotate})`, width: 7, height: 3, borderRadius: 2, position: 'absolute' }} />
            ))}
          </div>
          <div className="cake-cap top-cap" />

          <div className="candles-row">
            {lit.map((isLit, index) => (
              <Candle key={index} index={index} lit={isLit} smokeKey={smokeKey} onBlow={() => blowOne(index)} />
            ))}
          </div>
        </div>

        <div className="mt-6 flex min-h-[48px] justify-center">
          <AnimatePresence mode="wait">
            {!wished ? (
              <motion.button key="blow" type="button" className="btn-rose" onClick={blowAll} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <Wind size={17} /> {CONFIG.cake.wishButton}
              </motion.button>
            ) : (
              <motion.button key="relight" type="button" className="btn-outline" onClick={relight} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <RotateCcw size={16} /> {CONFIG.cake.relightButton}
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {wished && (
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="mt-5 max-w-md text-center font-script text-2xl gradient-text sm:text-3xl">
              {CONFIG.cake.wishMessage}
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-4 flex items-center gap-1.5 text-[11px] text-[#ffb6d4]/50"><Flame size={12} /> {CONFIG.cake.hint}</p>
      </motion.div>

      {/* Bottom icon rail */}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.6 }} className="relative z-10 mx-auto mt-16 flex max-w-2xl flex-wrap items-center justify-center gap-6 border-t border-[#ff6ba4]/15 pt-8 sm:gap-12">
        {CONFIG.cake.rail.map((item, index) => (
          <a key={item.label} href={index === 0 ? '#memories' : index === 1 ? '#letter' : index === 2 ? '#cake' : '#finale'} className="group flex flex-col items-center gap-2 text-[#ff9ec4]/70 transition hover:text-[#ff2e7e]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ff6ba4]/25 bg-[#ff2e7e]/[0.06] transition group-hover:border-[#ff2e7e]/70 group-hover:bg-[#ff2e7e]/15 group-hover:shadow-[0_0_20px_rgba(255,46,126,.3)]">
              <RailIcon name={item.icon} />
            </span>
            <span className="text-[11px] tracking-wide">{item.label}</span>
          </a>
        ))}
      </motion.div>
    </section>
  )
}
