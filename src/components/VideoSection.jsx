import { motion } from 'framer-motion'
import { Heart, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../config'
import GlowingHearts from './effects/GlowingHearts'

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '00:00'
  const minutes = Math.floor(seconds / 60)
  const remaining = Math.floor(seconds % 60)
  return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`
}

/** Screen 4 — "Our Special Video" card with a functional player. */
export default function VideoSection() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [current, setCurrent] = useState(0)
  const hasVideo = Boolean(CONFIG.video.src)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !hasVideo) return undefined
    const update = () => {
      setCurrent(video.currentTime)
      setProgress(video.duration ? (video.currentTime / video.duration) * 100 : 0)
    }
    video.addEventListener('timeupdate', update)
    video.addEventListener('loadedmetadata', () => setDuration(video.duration))
    video.addEventListener('ended', () => setPlaying(false))
    return () => video.removeEventListener('timeupdate', update)
  }, [hasVideo])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video || !hasVideo) return
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  const seek = (event) => {
    const video = videoRef.current
    if (!video || !video.duration) return
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
    video.currentTime = ratio * video.duration
  }

  const fullscreen = () => {
    const element = videoRef.current?.parentElement
    if (element?.requestFullscreen) element.requestFullscreen().catch(() => {})
  }

  return (
    <section id="video" className="section-shell relative scroll-mt-24 py-20 sm:py-28">
      <GlowingHearts count={8} seed={29} />

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="relative z-10 text-center">
        <p className="eyebrow justify-center"><Heart size={13} fill="currentColor" /> {CONFIG.video.eyebrow} <Heart size={13} fill="currentColor" /></p>
        <h2 className="section-title mt-4 text-2xl sm:text-4xl">{CONFIG.video.title}</h2>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 40, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.75 }} className="relative z-10 mt-10">
        <div className="video-frame aspect-video w-full">
          {hasVideo ? (
            <video
              ref={videoRef}
              src={CONFIG.video.src}
              poster={CONFIG.video.poster || undefined}
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
              onClick={togglePlay}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-5xl opacity-80">🎬</span>
                <p className="mt-3 text-sm text-white/70">{CONFIG.video.title}</p>
                <p className="mt-1 text-[11px] text-white/45">Add your video in src/config.js</p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={togglePlay}
            className={`absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 ${playing ? 'opacity-0 hover:opacity-100' : 'opacity-100'} transition-opacity`}
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            <span className="play-circle">{playing ? <Pause size={30} fill="currentColor" /> : <Play size={30} fill="currentColor" className="ml-1" />}</span>
          </button>

          <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-3 pt-8 sm:px-6">
            <div className="mb-2 flex items-center gap-3 text-[10px] font-medium text-white/85">
              <button type="button" onClick={togglePlay} className="transition hover:text-[#ff9ec4]" aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
              </button>
              <span>{formatTime(current)} / {hasVideo ? formatTime(duration) : CONFIG.video.duration}</span>
              <div className="relative h-1 flex-1 cursor-pointer rounded-full bg-white/25" onClick={seek} role="progressbar" aria-label="Video progress" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
                <div className="absolute inset-y-0 left-0 rounded-full bg-[#ff2e7e] shadow-[0_0_10px_#ff2e7e]" style={{ width: `${hasVideo ? progress : 12}%` }} />
              </div>
              <button type="button" onClick={toggleMute} className="transition hover:text-[#ff9ec4]" aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
              <button type="button" onClick={fullscreen} className="transition hover:text-[#ff9ec4]" aria-label="Fullscreen">
                <Maximize size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <a href="#letter" className="btn-rose">{CONFIG.video.button} <Heart size={16} fill="currentColor" /></a>
        </div>
      </motion.div>
    </section>
  )
}
