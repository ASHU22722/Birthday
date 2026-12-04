import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import CakeSection from './components/CakeSection'
import ConfettiBurst from './components/effects/ConfettiBurst'
import Confetti from './components/effects/Confetti'
import GlowingHearts from './components/effects/GlowingHearts'
import Fireworks from './components/effects/Fireworks'
import FinalSection from './components/FinalSection'
import GallerySection from './components/GallerySection'
import Hero from './components/Hero'
import MessageSection from './components/MessageSection'
import MusicPlayer from './components/MusicPlayer'
import Navbar from './components/Navbar'
import VideoSection from './components/VideoSection'
import WelcomeScreen from './components/WelcomeScreen'
import { useBirthdayMusic } from './hooks/useBirthdayMusic'

export default function App() {
  const music = useBirthdayMusic()
  const [opened, setOpened] = useState(false)
  const [burst, setBurst] = useState(0)
  const [fireworks, setFireworks] = useState(false)
  const [finalCelebration, setFinalCelebration] = useState(false)
  const fireworksTimer = useRef(null)
  const finaleTimer = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('scroll-locked', !opened)
    return () => document.body.classList.remove('scroll-locked')
  }, [opened])

  useEffect(() => () => {
    window.clearTimeout(fireworksTimer.current)
    window.clearTimeout(finaleTimer.current)
  }, [])

  const triggerFireworks = useCallback((duration = 6500) => {
    window.clearTimeout(fireworksTimer.current)
    setFireworks(false)
    window.requestAnimationFrame(() => {
      setFireworks(true)
      fireworksTimer.current = window.setTimeout(() => setFireworks(false), duration)
    })
  }, [])

  const handleStart = useCallback(() => { music.play() }, [music])
  const handleReveal = useCallback(() => {
    setOpened(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleWish = useCallback(() => {
    setBurst((value) => value + 1)
    triggerFireworks(7000)
  }, [triggerFireworks])

  const celebrateAgain = useCallback(() => {
    setBurst((value) => value + 1)
    setFinalCelebration(true)
    triggerFireworks(8000)
    window.clearTimeout(finaleTimer.current)
    finaleTimer.current = window.setTimeout(() => setFinalCelebration(false), 5200)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [triggerFireworks])

  return (
    <>
      <div className="app-bg" aria-hidden="true">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="aurora aurora-c" />
      </div>
      <div className="grain" aria-hidden="true" />

      <AnimatePresence>
        {!opened && <WelcomeScreen onOpen={handleStart} onReveal={handleReveal} />}
      </AnimatePresence>

      <Navbar />

      <main className="relative z-[2]">
        <Hero />
        <GallerySection />
        <VideoSection />
        <MessageSection />
        <CakeSection onWish={handleWish} />
        <FinalSection onCelebrate={celebrateAgain} />
      </main>

      <MusicPlayer playing={music.playing} muted={music.muted} onToggle={music.toggle} onMute={music.toggleMute} />

      <ConfettiBurst trigger={burst} />
      <Fireworks active={fireworks} duration={6500} />

      <AnimatePresence>
        {finalCelebration && (
          <motion.div className="pointer-events-none fixed inset-0 z-[65] flex items-center justify-center overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true">
            <GlowingHearts count={28} seed={101} className="!fixed" />
            <Confetti count={90} seed={103} fixed />
            <div className="absolute inset-0 bg-gradient-to-b from-[#ff2e7e]/20 via-transparent to-[#a80f4d]/20" />
            <motion.div initial={{ scale: 0.4, opacity: 0, rotate: -12 }} animate={{ scale: [0.4, 1.15, 1], opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 170, damping: 12 }} className="relative z-10 text-center">
              <p className="font-script text-6xl gradient-text drop-shadow-[0_0_30px_rgba(255,46,126,.8)] sm:text-8xl">YAY!</p>
              <p className="mt-2 text-lg font-semibold text-white sm:text-2xl">Happy Birthday again! 🎉</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
