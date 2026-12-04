import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { CONFIG } from '../config'
import Confetti from './effects/Confetti'
import FloatingHearts from './effects/FloatingHearts'
import GlowingHearts from './effects/GlowingHearts'
import SparklesLayer from './effects/Sparkles'

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] } },
}

/** Screen 2 — "Happy Birthday Thraveen" hero from the reference. */
export default function Hero() {
  return (
    <section id="celebrate" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-24 pt-28">
      <GlowingHearts count={14} seed={1} />
      <Confetti count={54} seed={9} />
      <SparklesLayer count={26} seed={2} />
      <FloatingHearts count={6} seed={4} />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } } }}
        className="relative z-10 flex max-w-3xl flex-col items-center text-center"
      >
        <motion.p variants={reveal} className="font-serif text-4xl italic tracking-wide text-white sm:text-6xl">
          {CONFIG.hero.eyebrow}
        </motion.p>

        <motion.div variants={reveal} className="mt-1 flex items-start justify-center gap-1 sm:gap-3">
          <h1 className="font-script text-6xl font-bold leading-[1.1] gradient-text sm:text-8xl lg:text-[7.5rem]">
            Birthday
          </h1>
          <motion.span
            className="mt-2 inline-block text-rose sm:mt-5"
            animate={{ scale: [1, 1.12, 1], filter: ['drop-shadow(0 0 6px #ff2e7e)', 'drop-shadow(0 0 22px #ff2e7e)', 'drop-shadow(0 0 6px #ff2e7e)'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart size={38} fill="currentColor" className="sm:h-[56px] sm:w-[56px]" />
          </motion.span>
        </motion.div>

        <motion.p variants={reveal} className="-mt-1 font-script text-5xl font-semibold gradient-text sm:text-7xl">
          {CONFIG.hero.scriptName}
        </motion.p>

        <motion.div variants={reveal} className="mt-7 flex items-center gap-3 text-[#ffcf6b]">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#ffcf6b]/70" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em]">{CONFIG.hero.date}</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#ffcf6b]/70" />
        </motion.div>

        <motion.p variants={reveal} className="mt-5 max-w-md text-balance text-xs leading-relaxed text-white/65 sm:text-sm">
          {CONFIG.hero.subtitle}
        </motion.p>

        <motion.a variants={reveal} href="#memories" className="btn-rose mt-8">
          {CONFIG.hero.button} <Heart size={16} fill="currentColor" />
        </motion.a>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0c040d] to-transparent" />
      <Sparkles size={12} className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-[#ff9ec4]/60" />
    </section>
  )
}
