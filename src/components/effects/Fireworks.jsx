import { useEffect, useRef } from 'react'

const COLORS = ['#ff2e7e', '#ffcf6b', '#ff8fbc', '#ff9a3c', '#ffffff', '#e0115f', '#ffe9a8']

/** Lightweight canvas fireworks that run for a limited time after being activated. */
export default function Fireworks({ active, duration = 7000 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = () => window.innerWidth
    const height = () => window.innerHeight

    const resize = () => {
      canvas.width = width() * dpr
      canvas.height = height() * dpr
      canvas.style.width = `${width()}px`
      canvas.style.height = `${height()}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    let rockets = []
    let particles = []
    let raf = 0
    let running = true
    let launchTimer = 0

    const launch = () => {
      rockets.push({
        x: width() * (0.08 + Math.random() * 0.84),
        y: height() + 10,
        targetY: height() * (0.1 + Math.random() * 0.34),
        vy: -(9 + Math.random() * 4),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        trail: [],
      })
    }

    const explode = (x, y, color) => {
      const count = 38
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.25
        const speed = 2 + Math.random() * 4.6
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.008 + Math.random() * 0.011,
          color,
          size: 1.4 + Math.random() * 2,
        })
      }
    }

    const loop = () => {
      if (!running) return
      ctx.clearRect(0, 0, width(), height())
      ctx.globalCompositeOperation = 'lighter'

      rockets = rockets.filter((rocket) => {
        rocket.y += rocket.vy
        rocket.vy += 0.09
        rocket.trail.push({ x: rocket.x, y: rocket.y })
        if (rocket.trail.length > 10) rocket.trail.shift()
        rocket.trail.forEach((point, index) => {
          ctx.globalAlpha = ((index + 1) / rocket.trail.length) * 0.65
          ctx.fillStyle = rocket.color
          ctx.beginPath()
          ctx.arc(point.x, point.y, 2, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 1
        if (rocket.y <= rocket.targetY || rocket.vy >= 0) {
          explode(rocket.x, rocket.y, rocket.color)
          return false
        }
        return true
      })

      particles = particles.filter((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vx *= 0.985
        particle.vy = particle.vy * 0.985 + 0.05
        particle.life -= particle.decay
        if (particle.life <= 0) return false
        ctx.globalAlpha = Math.max(particle.life, 0)
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * particle.life, 0, Math.PI * 2)
        ctx.fill()
        return true
      })

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      raf = window.requestAnimationFrame(loop)
    }

    launch()
    launchTimer = window.setInterval(launch, 520)
    const stopLaunching = window.setTimeout(() => {
      window.clearInterval(launchTimer)
    }, Math.max(0, duration - 1600))
    const finish = window.setTimeout(() => {
      running = false
      window.cancelAnimationFrame(raf)
    }, duration)
    loop()

    return () => {
      running = false
      window.cancelAnimationFrame(raf)
      window.clearInterval(launchTimer)
      window.clearTimeout(stopLaunching)
      window.clearTimeout(finish)
      window.removeEventListener('resize', resize)
    }
  }, [active, duration])

  if (!active) return null
  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />
}
