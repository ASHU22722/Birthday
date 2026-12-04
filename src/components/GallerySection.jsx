import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart, Images, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { CONFIG } from '../config'

const GROUPS = [
  { key: 'memories', data: CONFIG.gallery.memories },
  { key: 'moments', data: CONFIG.gallery.moments },
  { key: 'unforgettable', data: CONFIG.gallery.unforgettable },
]

function PhotoTile({ photo, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`photo-card group block w-full text-left ${className}`}
      aria-label={`Open photo: ${photo.title}`}
    >
      {photo.src ? (
        <img src={photo.src} alt={photo.title} loading="lazy" />
      ) : (
        <div className={`photo-placeholder bg-gradient-to-br ${photo.gradient}`}>
          <span className="relative text-4xl drop-shadow-lg">{photo.icon}</span>
          <span className="relative max-w-full truncate text-sm font-semibold text-white drop-shadow">{photo.title}</span>
          <span className="relative rounded-full border border-white/35 bg-white/15 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/85">
            your photo here
          </span>
        </div>
      )}
      <div className="photo-caption">
        <p className="truncate text-sm font-semibold text-white">{photo.title}</p>
        <p className="truncate text-xs text-white/70">{photo.caption}</p>
      </div>
      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
        <Images size={15} />
      </span>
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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0b0419]/95 px-4 py-16 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/25 sm:right-7 sm:top-7"
        aria-label="Close photo viewer"
      >
        <X size={20} />
      </button>

      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        className="relative flex max-h-full w-full max-w-3xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-card ${photo.src ? '' : `bg-gradient-to-br ${photo.gradient}`}`}>
          {photo.src ? (
            <img src={photo.src} alt={photo.title} className="h-full w-full object-contain" />
          ) : (
            <div className="photo-placeholder">
              <span className="relative text-6xl">{photo.icon}</span>
              <span className="relative mt-3 text-lg font-semibold">{photo.title}</span>
              <span className="relative mt-1 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[10px] uppercase tracking-widest">
                Add your photo in src/config.js
              </span>
            </div>
          )}
        </div>
        <div className="mt-5 text-center">
          <p className="font-serif text-2xl text-white">{photo.title}</p>
          <p className="mt-1 text-sm text-white/60">{photo.caption}</p>
          <p className="mt-3 text-xs tracking-widest text-blush/70">{index + 1} / {photos.length}</p>
        </div>
      </motion.div>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); onPrev() }}
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/25 sm:left-7"
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); onNext() }}
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/25 sm:right-7"
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}
    </motion.div>
  )
}

export default function GallerySection() {
  const [active, setActive] = useState(null)

  const close = useCallback(() => setActive(null), [])
  const next = useCallback(() => {
    setActive((current) => {
      if (!current) return current
      const photos = GROUPS.find((group) => group.key === current.key)?.data.photos ?? []
      return { ...current, index: (current.index + 1) % photos.length }
    })
  }, [])
  const prev = useCallback(() => {
    setActive((current) => {
      if (!current) return current
      const photos = GROUPS.find((group) => group.key === current.key)?.data.photos ?? []
      return { ...current, index: (current.index - 1 + photos.length) % photos.length }
    })
  }, [])

  const activeGroup = active ? GROUPS.find((group) => group.key === active.key) : null

  return (
    <section id="memories" className="section-shell relative scroll-mt-24 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="eyebrow"><Images size={13} className="text-butter" /> Our little archive</span>
        <h2 className="mt-5 font-serif text-4xl font-bold sm:text-5xl">
          <span className="gradient-text">The Photos</span>
        </h2>
        <p className="mt-4 text-sm text-white/60 sm:text-base">
          Every picture here is a place-holder waiting for your favorite moments. Swap them in <span className="text-blush">src/config.js</span>.
        </p>
      </motion.div>

      <div className="mt-16 space-y-20 sm:space-y-24">
        {GROUPS.map(({ key, data }, groupIndex) => (
          <motion.div
            key={key}
            id={`gallery-${key}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-blush/70">{data.eyebrow}</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">{data.title}</h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-white/50 sm:text-right sm:text-sm">{data.description}</p>
            </div>

            {key === 'memories' && (
              <div className="columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
                {data.photos.map((photo, index) => (
                  <div key={photo.title} className="break-inside-avoid">
                    <PhotoTile
                      photo={photo}
                      onClick={() => setActive({ key, index })}
                      className={index % 3 === 0 ? 'h-56 sm:h-72' : index % 3 === 1 ? 'h-72 sm:h-60' : 'h-60 sm:h-80'}
                    />
                  </div>
                ))}
              </div>
            )}

            {key === 'moments' && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {data.photos.map((photo, index) => (
                  <PhotoTile
                    key={photo.title}
                    photo={photo}
                    onClick={() => setActive({ key, index })}
                    className="aspect-[4/5]"
                  />
                ))}
              </div>
            )}

            {key === 'unforgettable' && (
              <div className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 sm:mx-0 sm:px-0">
                {data.photos.map((photo, index) => (
                  <div
                    key={photo.title}
                    className="polaroid w-[220px] flex-none snap-center sm:w-[250px]"
                    style={{ transform: `rotate(${[-4, 3, -2, 4, -3][index % 5]}deg)` }}
                  >
                    <div className="photo-inner aspect-square">
                      <PhotoTile photo={photo} onClick={() => setActive({ key, index })} className="h-full rounded-[3px] border-0" />
                    </div>
                    <p className="mt-3 truncate text-center font-script text-xl">{photo.title}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && activeGroup && (
          <Lightbox
            photos={activeGroup.data.photos}
            index={active.index}
            onClose={close}
            onNext={next}
            onPrev={prev}
          />
        )}
      </AnimatePresence>

      <p className="mt-12 flex items-center justify-center gap-2 text-xs text-white/35">
        <Heart size={13} fill="currentColor" className="text-rose" /> Click any card to see it up close
      </p>
    </section>
  )
}
