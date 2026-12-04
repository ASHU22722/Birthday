import { motion, useInView } from 'framer-motion'
import { Heart, Quote, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { CONFIG } from '../config'
import { useTypewriter } from '../hooks/useTypewriter'
import FloatingHearts from './effects/FloatingHearts'
import SparklesLayer from './effects/Sparkles'

export default function MessageSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const { text, done, skip } = useTypewriter(CONFIG.letter.paragraphs, { start: inView, speed: 14 })
  const paragraphs = text.split('\n\n')

  return (
    <section id="letter" className="section-shell relative scroll-mt-24 py-24 sm:py-32">
      <div ref={ref} className="relative mx-auto max-w-3xl">
        <SparklesLayer count={12} seed={61} />
        <FloatingHearts count={5} seed={67} />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
          className="glass relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-12 sm:py-14"
        >
          <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-rose/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-12 h-56 w-56 rounded-full bg-lilac/20 blur-3xl" />

          <div className="relative text-center">
            <span className="eyebrow"><Heart size={13} className="text-rose" /> {CONFIG.letter.eyebrow}</span>
            <h2 className="mt-5 font-script text-5xl gradient-text sm:text-6xl">{CONFIG.letter.title}</h2>
            <Quote size={26} className="mx-auto mt-6 rotate-180 text-white/20" fill="currentColor" />
          </div>

          <div className="relative mt-6 min-h-[300px] space-y-5 text-center sm:min-h-[330px] sm:space-y-6 sm:text-left">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-[15px] leading-[1.9] text-white/85 sm:text-lg ${
                  index === 0 ? 'font-serif text-xl font-semibold text-white sm:text-2xl' : ''
                }`}
              >
                {paragraph}
                {index === paragraphs.length - 1 && !done && <span className="type-cursor" />}
              </p>
            ))}
          </div>

          <div className="relative mt-8 flex min-h-[44px] items-center justify-center gap-3 sm:justify-start">
            {!done ? (
              <button
                type="button"
                onClick={skip}
                className="text-xs tracking-wider text-white/40 underline-offset-4 transition hover:text-white/80 hover:underline"
              >
                skip the typing ⏭
              </button>
            ) : (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="font-script text-2xl gradient-text-warm sm:text-3xl"
              >
                {CONFIG.letter.signature}
              </motion.p>
            )}
          </div>

          {done && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative mt-6 flex justify-center gap-2 text-xl text-rose"
            >
              <Sparkles size={18} /> <Heart size={18} fill="currentColor" /> <Sparkles size={18} />
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
