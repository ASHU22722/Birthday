import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CONFIG } from '../config'

const LINKS = [
  { href: '#celebrate', label: 'Celebrate' },
  { href: '#cake', label: 'The Cake' },
  { href: '#memories', label: 'Memories' },
  { href: '#letter', label: 'Letter' },
  { href: '#finale', label: 'Finale' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#celebrate')

  useEffect(() => {
    const sections = LINKS.map((link) => document.querySelector(link.href)).filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(`#${visible[0].target.id}`)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6">
        <a href="#celebrate" className="group flex items-center gap-2 text-sm font-semibold tracking-wide sm:text-base">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose to-lilac text-ink shadow-glow transition-transform duration-300 group-hover:scale-110">
            <Heart size={16} fill="currentColor" />
          </span>
          <span className="hidden text-white/90 sm:inline">For you, {CONFIG.nickname}</span>
          <span className="text-white/90 sm:hidden">For you</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all duration-300 sm:text-sm ${
                active === link.href
                  ? 'bg-white/15 text-white shadow-[0_0_20px_rgba(255,160,210,.2)]'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-2 md:hidden"
          >
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active === link.href ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
