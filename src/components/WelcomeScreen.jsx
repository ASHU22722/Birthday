import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Eye, EyeOff, Lock, Sparkles, User } from 'lucide-react'
import { useState } from 'react'
import { CONFIG } from '../config'
import Confetti from './effects/Confetti'
import GlowingHearts from './effects/GlowingHearts'
import SparklesLayer from './effects/Sparkles'

/** Screen 1 — "Access Our World" lock screen from the reference. */
export default function WelcomeScreen({ onOpen, onReveal }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [unlocking, setUnlocking] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError(true)
      window.setTimeout(() => setError(false), 1800)
      return
    }
    onOpen() // start music on the real user gesture
    setUnlocking(true)
    window.setTimeout(onReveal, 900)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-5"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(12px)' }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      <GlowingHearts count={16} seed={3} />
      <Confetti count={30} seed={11} />
      <SparklesLayer count={20} seed={17} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e0d47]/25 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-sm text-center"
      >
        <div className="lock-icon mx-auto">
          <AnimatePresence mode="wait" initial={false}>
            {unlocking ? (
              <motion.span key="open" initial={{ rotate: -90, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: 0.5 }}>
                <Sparkles size={26} />
              </motion.span>
            ) : (
              <motion.span key="closed" exit={{ rotate: 90, scale: 0.5 }}>
                <Lock size={26} strokeWidth={2.4} />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <h1 className="mt-7 font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
          {CONFIG.lock.eyebrow}
        </h1>
        <p className="mt-2 text-xs tracking-wide text-[#ffb6d4]/75">{CONFIG.lock.subtitle}</p>

        <form onSubmit={handleSubmit} className="panel mt-8 rounded-3xl p-6 text-left sm:p-7">
          <label className="mb-4 block">
            <span className="mb-2 block text-[11px] font-medium tracking-wide text-[#ffc8df]/85">{CONFIG.lock.usernameLabel}</span>
            <span className="relative block">
              <User size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#ff9ec4]/70" />
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder={CONFIG.lock.username}
                className="input-rose pl-10"
                autoComplete="off"
                aria-label={CONFIG.lock.usernameLabel}
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-2 block text-[11px] font-medium tracking-wide text-[#ffc8df]/85">{CONFIG.lock.passwordLabel}</span>
            <span className="relative block">
              <Lock size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#ff9ec4]/70" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••••"
                className="input-rose px-10"
                autoComplete="off"
                aria-label={CONFIG.lock.passwordLabel}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ff9ec4]/75 transition hover:text-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </span>
          </label>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 text-xs text-[#ffb3c8]"
              >
                Please fill in both fields to unlock. ♥
              </motion.p>
            )}
          </AnimatePresence>

          <button type="submit" className="btn-rose mt-6 w-full" disabled={unlocking}>
            {unlocking ? 'Unlocking...' : CONFIG.lock.button}
            <ArrowRight size={17} />
          </button>
        </form>

        <p className="mt-8 text-[11px] tracking-wide text-[#ffb6d4]/55">{CONFIG.lock.footer}</p>
      </motion.div>
    </motion.div>
  )
}
