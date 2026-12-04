import { motion } from 'framer-motion'
import { Gift, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../config'
import Balloons from './effects/Balloons'
import Confetti from './effects/Confetti'
import FloatingHearts from './effects/FloatingHearts'
import SparklesLayer from './effects/Sparkles'
import GiftBox from './GiftBox'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 26, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
}

export default function WelcomeScreen({ onOpen, onReveal }) {
  const [opening, setOpening] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleOpen = () => {
    if (opening) return
    onOpen() // start music on the real user gesture (autoplay policies)
    setOpening(true)
    timerRef.current = window.setTimeout(onReveal, 950)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-5"
      style={{
        background:
          'radial-gradient(ellipse 70% 55% at 50% 38%, rgba(255,130,200,.24), transparent 62%), radial-gradient(ellipse 60% 50% at 10% 90%, rgba(130,110,255,.22), transparent 60%), linear-gradient(160deg,#1b0e35 0%,#2b1249 55%,#150a29 100%)',
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* ambient particles */}
      <Balloons count={11} seed={3} className="!absolute" />
      <Confetti count={34} seed={11} className="!absolute" />
      <SparklesLayer count={26} seed={17} />
      <FloatingHearts count={6} seed={23} />

      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-rose/20 blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-lilac/20 blur-[90px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center"
      >
        <motion.span variants={item} className="eyebrow">
          <Sparkles size={13} className="text-butter" /> A surprise, just for you
        </motion.span>

        <motion.h1 variants={item} className="mt-6 font-script text-5xl leading-tight gradient-text sm:text-7xl">
          {CONFIG.welcome.line1} <span className="not-italic">❤️</span>
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-2 max-w-xl text-balance text-xl font-light tracking-wide text-white/85 sm:text-3xl"
        >
          {CONFIG.welcome.line2}
        </motion.p>

        <motion.div variants={item} className="mt-9 mb-2">
          <GiftBox opened={opening} />
        </motion.div>

        <motion.div variants={item} className="mt-7 flex flex-col items-center gap-4">
          <button type="button" className="btn btn-primary text-base sm:text-lg" onClick={handleOpen} disabled={opening}>
            <Gift size={20} strokeWidth={2.2} />
            {opening ? 'Opening...' : CONFIG.welcome.button}
            <Sparkles size={18} strokeWidth={2.2} />
          </button>
          <p className="text-xs tracking-wider text-white/45">psst... a little music starts when you open it 🔊</p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
