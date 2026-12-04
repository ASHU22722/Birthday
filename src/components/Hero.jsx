import { motion } from 'framer-motion'
import { CakeSlice, ChevronDown, PartyPopper, Sparkles } from 'lucide-react'
import { CONFIG } from '../config'
import Balloons from './effects/Balloons'
import Confetti from './effects/Confetti'
import FloatingHearts from './effects/FloatingHearts'
import SparklesLayer from './effects/Sparkles'

const reveal = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] } },
}

export default function Hero({ onPop }) {
  return (
    <section id="celebrate" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-24 pt-32">
      <Balloons count={12} seed={1} />
      <Confetti count={42} seed={9} />
      <SparklesLayer count={22} seed={2} />
      <FloatingHearts count={7} seed={4} />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
        className="relative z-10 flex max-w-4xl flex-col items-center text-center"
      >
        <motion.span variants={reveal} className="eyebrow">
          <Sparkles size={13} className="text-butter" /> {CONFIG.hero.eyebrow}
        </motion.span>

        <motion.h1 variants={reveal} className="mt-6 text-balance text-4xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="gradient-text block">{CONFIG.hero.titlePrefix}</span>
          <span className="mt-1 block font-script text-6xl font-bold normal-case tracking-normal gradient-text-warm sm:text-8xl lg:text-9xl">
            {CONFIG.friendName}!
          </span>
        </motion.h1>

        <motion.p variants={reveal} className="mt-6 max-w-xl text-balance text-base leading-relaxed text-white/70 sm:text-lg">
          {CONFIG.hero.subtitle}
        </motion.p>

        <motion.div variants={reveal} className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <button type="button" className="btn btn-primary w-full sm:w-auto" onClick={onPop}>
            <PartyPopper size={19} /> {CONFIG.hero.confettiButton} 🎊
          </button>
          <a href="#cake" className="btn btn-ghost w-full sm:w-auto">
            <CakeSlice size={19} /> Blow the candles
          </a>
        </motion.div>
      </motion.div>

      <a
        href="#cake"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/40 transition hover:text-white/80"
        aria-label="Scroll to the cake"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  )
}
