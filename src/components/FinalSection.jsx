import { motion } from 'framer-motion'
import { ArrowUp, Heart, PartyPopper } from 'lucide-react'
import { CONFIG } from '../config'
import Confetti from './effects/Confetti'
import GlowingHearts from './effects/GlowingHearts'
import SparklesLayer from './effects/Sparkles'

export default function FinalSection({ onCelebrate }) {
  return (
    <section id="finale" className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-24 text-center">
      <GlowingHearts count={13} seed={53} />
      <Confetti count={40} seed={59} />
      <SparklesLayer count={18} seed={61} />

      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={{ show: { transition: { staggerChildren: 0.14 } } }} className="relative z-10 max-w-3xl">
        <motion.div variants={{ hidden: { opacity: 0, scale: 0.5 }, show: { opacity: 1, scale: 1 } }} className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#ff5f9c] to-[#d81460] shadow-[0_0_60px_rgba(255,20,110,.6)]">
          <Heart size={36} fill="white" className="text-white" />
        </motion.div>
        <motion.h2 variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0 } }} className="section-title text-3xl sm:text-5xl">{CONFIG.finale.title} <span className="text-[#ff2e7e]">❤️</span></motion.h2>
        <motion.p variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="mx-auto mt-5 max-w-lg text-sm text-white/65 sm:text-base">{CONFIG.finale.subtitle}</motion.p>
        <motion.button variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} type="button" onClick={onCelebrate} className="btn-rose mt-9" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <PartyPopper size={18} /> {CONFIG.finale.button} 🎉
        </motion.button>
      </motion.div>

      <footer className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-4 px-5 pb-7">
        <a href="#celebrate" className="inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-white"><ArrowUp size={14} /> Back to the top</a>
        <p className="text-[11px] tracking-wide text-white/30">Made with ❤️ by {CONFIG.senderName} — just for you.</p>
      </footer>
    </section>
  )
}
