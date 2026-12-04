import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'celebrate', label: 'Birthday' },
  { id: 'memories', label: 'Memories' },
  { id: 'video', label: 'Video' },
  { id: 'letter', label: 'Letter' },
  { id: 'cake', label: 'Cake' },
  { id: 'finale', label: 'Finale' },
]

/** Minimal, unobtrusive dot navigation matching the dark reference. */
export default function Navbar() {
  const [active, setActive] = useState('celebrate')

  useEffect(() => {
    const sections = SECTIONS.map((section) => document.getElementById(section.id)).filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed right-2 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex" aria-label="Section navigation">
      {SECTIONS.map((section) => (
        <a key={section.id} href={`#${section.id}`} aria-label={section.label} title={section.label} className="group relative flex h-6 w-6 items-center justify-center">
          {active === section.id ? (
            <motion.span layoutId="nav-dot" className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff2e7e] shadow-[0_0_18px_rgba(255,46,126,.8)]">
              <Heart size={11} fill="white" className="text-white" />
            </motion.span>
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-white/30 transition group-hover:scale-150 group-hover:bg-[#ff8fbc]" />
          )}
        </a>
      ))}
    </nav>
  )
}
