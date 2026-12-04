import { motion, useInView } from 'framer-motion'
import { Heart, Mail, PenLine, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { CONFIG } from '../config'
import { useTypewriter } from '../hooks/useTypewriter'
import GlowingHearts from './effects/GlowingHearts'

/** Screen 5 — "A Letter From Kamali" from the reference. */
export default function MessageSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const allText = [
    CONFIG.letter.opening,
    ...CONFIG.letter.paragraphs,
    CONFIG.letter.closing,
    CONFIG.letter.signature,
  ].join('\n\n')
  const { text, done, skip } = useTypewriter(allText.split('\n\n'), { start: inView, speed: 12 })
  const paragraphs = text.split('\n\n')

  return (
    <section id="letter" className="section-shell relative scroll-mt-24 py-24 sm:py-32">
      <GlowingHearts count={9} seed={37} />

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="relative z-10 text-center">
        <p className="eyebrow justify-center"><Heart size={13} fill="currentColor" /> {CONFIG.letter.eyebrow} <Heart size={13} fill="currentColor" /></p>
        <h2 className="section-title mt-4">{CONFIG.letter.eyebrow}</h2>
        <p className="mt-2 text-[11px] tracking-wide text-[#ffb6d4]/70">{CONFIG.letter.subtitle}</p>
      </motion.div>

      <div ref={ref} className="relative z-10 mx-auto mt-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.75 }}
          className="panel relative overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-12"
        >
          <div className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-[#ff2e7e]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-[#a80f4d]/20 blur-3xl" />

          {/* Decorative envelope + quill */}
          <motion.div className="pointer-events-none absolute bottom-5 left-5 hidden text-[#ff5a9a]/70 sm:block" animate={{ rotate: [-6, -2, -6] }} transition={{ duration: 5, repeat: Infinity }}>
            <Mail size={54} strokeWidth={1} />
          </motion.div>
          <motion.div className="pointer-events-none absolute bottom-6 right-6 hidden text-[#ffb6d4]/60 sm:block" animate={{ rotate: [18, 22, 18], y: [0, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}>
            <PenLine size={44} strokeWidth={1} />
          </motion.div>

          <div className="relative min-h-[320px] space-y-5 text-center sm:min-h-[340px] sm:space-y-6">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`letter-line leading-[1.9] text-[#ffe6f0]/90 ${
                  index === 0 ? 'text-lg italic text-white sm:text-xl' : 'text-sm sm:text-base'
                } ${index === paragraphs.length - 2 ? 'italic text-[#ffc8df]' : ''} ${
                  index === paragraphs.length - 1 ? 'mt-4 font-script text-3xl gradient-text sm:text-4xl' : ''
                }`}
              >
                {paragraph}
                {index === paragraphs.length - 1 && !done && <span className="type-cursor" />}
              </p>
            ))}
          </div>

          <div className="relative mt-6 flex min-h-[32px] justify-center">
            {!done ? (
              <button type="button" onClick={skip} className="text-[11px] tracking-wider text-white/40 underline-offset-4 transition hover:text-white/80 hover:underline">
                skip the typing ⏭
              </button>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 text-[#ff5a9a]">
                <Sparkles size={16} /> <Heart size={16} fill="currentColor" /> <Sparkles size={16} />
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
