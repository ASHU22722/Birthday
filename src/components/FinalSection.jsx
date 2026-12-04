import { motion } from 'framer-motion'
import { ArrowUp, Heart, PartyPopper, Sparkles } from 'lucide-react'
import { CONFIG } from '../config'
import Balloons from './effects/Balloons'
import Confetti from './effects/Confetti'
import FloatingHearts from './effects/FloatingHearts'
import SparklesLayer from './effects/Sparkles'

export default function FinalSection({ onCelebrate }) {
  return (
    <section id="finale" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-28 pt-28 text-center">
      <Balloons count={10} seed={77} />
      <Confetti count={30} seed={79} />
      <SparklesLayer count={18} seed={83} />
      <FloatingHearts count={6} seed={89} />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: 0.14 } } }}
        className="relative z-10 flex max-w-3xl flex-col items-center"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1 } }}
          className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose to-lilac shadow-[0_0_60px_rgba(255,140,200,.55)]"
        >
          <Heart size={34} fill="white" className="text-white" />
        </motion.div>

        <motion.span
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="eyebrow"
        >
          <Sparkles size={13} className="text-butter" /> {CONFIG.finale.eyebrow}
        </motion.span>

        <motion.h2
          variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
          className="mt-6 text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl"
        >
          <span className="gradient-text">{CONFIG.finale.title}</span>{' '}
          <span className="text-rose">❤️</span>
        </motion.h2>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
          className="mt-6 max-w-xl text-balance text-base leading-relaxed text-white/70 sm:text-lg"
        >
          {CONFIG.finale.subtitle}
        </motion.p>

        <motion.button
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          type="button"
          onClick={onCelebrate}
          className="btn btn-primary mt-10 text-base sm:text-lg"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <PartyPopper size={20} /> {CONFIG.finale.button} 🎉
        </motion.button>
      </motion.div>

      <footer className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-4 px-5 pb-7 text-center">
        <a
          href="#celebrate"
          className="inline-flex items-center gap-2 text-xs text-white/50 transition hover:text-white"
        >
          <ArrowUp size={14} /> Back to the top
        </a>
        <p className="text-[11px] tracking-wide text-white/30">
          Made with ❤️, a little magic, and a whole lot of love — just for you.
        </p>
      </footer>
    </section>
  )
}
