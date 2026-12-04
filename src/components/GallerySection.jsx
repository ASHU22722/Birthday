import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { CONFIG } from '../config'
import GlowingHearts from './effects/GlowingHearts'

function Polaroid({ photo, index, onClick }) {
  const tilt = [-4, 3, -3, 4, -2][index % 5]
  return (
    <button
      type="button"
      onClick={onClick}
      className="polaroid block w-full text-left"
      style={{ transform: `rotate(${tilt}deg)` }}
      aria-label={`Open ${photo.title}`}
    >
      <span className="tape" style={{ left: '50%', transform: `translateX(-50%) rotate(${tilt / 2}deg)` }} />
      <div className="photo-inner aspect-[4/5]">
        {photo.src ? (
          <img src={photo.src} alt={photo.title} loading="lazy" />
        ) : (
          <div className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${photo.gradient}`}>
            <span className="text-4xl drop-shadow-lg">{photo.icon}</span>
            <span className="px-2 text-center text-[10px] font-semibold uppercase tracking-widest text-white/80">your photo here</span>
          </div>
        )}
      </div>
      <p className="polaroid-caption truncate">{photo.title}</p>
    </button>
  )
}

function Lightbox({ photos, index, onClose, onNext, onPrev }) {
  const photo = photos[index]

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNext()
      if (event.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', handleKey)
    document.body.classList.add('scroll-locked')
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.classList.remove('scroll-locked')
    }
  }, [onClose, onNext, onPrev])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#08030a]/95 px-4 py-16 backdrop-blur-xl"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label="Photo viewer"
    >
      <button type="button" onClick={onClose} className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#ff6ba4]/30 bg-[#2a0a1e]/70 text-white transition hover:bg-[#ff2e7e]/40 sm:right-7 sm:top-7" aria-label="Close photo viewer">
        <X size={20} />
      </button>
      <motion.div key={index} initial={{ opacity: 0, scale: 0.92, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }} className="relative w-full max-w-lg" onClick={(event) => event.stopPropagation()}>
        <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#ff6ba4]/25 shadow-[0_30px_90px_rgba(0,0,0,.8)] ${photo.src ? '' : `bg-gradient-to-br ${photo.gradient}`}`}>
          {photo.src ? (
            <img src={photo.src} alt={photo.title} className="h-full w-full object-contain" />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3">
              <span className="text-6xl">{photo.icon}</span>
              <p className="font-serif text-xl italic text-white">{photo.title}</p>
              <p className="text-xs text-white/60">Add your photo in src/config.js</p>
            </div>
          )}
        </div>
        <p className="mt-4 text-center font-serif text-lg italic text-white">{photo.title}</p>
        <p className="mt-1 text-center text-xs text-white/50">{index + 1} / {photos.length}</p>
      </motion.div>
      {photos.length > 1 && (
        <>
          <button type="button" onClick={(event) => { event.stopPropagation(); onPrev() }} className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#ff6ba4]/30 bg-[#2a0a1e]/70 text-white transition hover:bg-[#ff2e7e]/40 sm:left-7" aria-label="Previous photo"><ChevronLeft size={22} /></button>
          <button type="button" onClick={(event) => { event.stopPropagation(); onNext() }} className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#ff6ba4]/30 bg-[#2a0a1e]/70 text-white transition hover:bg-[#ff2e7e]/40 sm:right-7" aria-label="Next photo"><ChevronRight size={22} /></button>
        </>
      )}
    </motion.div>
  )
}

/** Screen 3 — "Our Precious Memories" polaroid wall. */
export default function GallerySection() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])
  const next = useCallback(() => setActive((i) => (i === null ? i : (i + 1) % CONFIG.photos.length)), [])
  const prev = useCallback(() => setActive((i) => (i === null ? i : (i - 1 + CONFIG.photos.length) % CONFIG.photos.length)), [])

  return (
    <section id="memories" className="section-shell relative scroll-mt-24 py-24 sm:py-32">
      <GlowingHearts count={9} seed={19} />

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="relative z-10 text-center">
        <p className="eyebrow justify-center"><Heart size={13} fill="currentColor" /> {CONFIG.memories.eyebrow} <Heart size={13} fill="currentColor" /></p>
        <h2 className="section-title mt-4">{CONFIG.memories.eyebrow}</h2>
        <p className="mt-2 text-[11px] tracking-wide text-[#ffb6d4]/70">{CONFIG.memories.subtitle}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.75 }}
        className="relative z-10 mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 sm:gap-x-7"
      >
        {CONFIG.photos.map((photo, index) => (
          <Polaroid key={photo.title} photo={photo} index={index} onClick={() => setActive(index)} />
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="relative z-10 mt-14 flex justify-center">
        <a href="#video" className="btn-rose">{CONFIG.memories.button} <span className="text-base">▷</span></a>
      </motion.div>

      <AnimatePresence>
        {active !== null && (
          <Lightbox photos={CONFIG.photos} index={active} onClose={close} onNext={next} onPrev={prev} />
        )}
      </AnimatePresence>
    </section>
  )
}
