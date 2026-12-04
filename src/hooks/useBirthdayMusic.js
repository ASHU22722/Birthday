import { useCallback, useEffect, useRef, useState } from 'react'
import { CONFIG } from '../config'

/* "Happy Birthday" in C major — [MIDI note, beats]. Loopable and soft. */
const MELODY = [
  [67, 0.5], [67, 0.5], [69, 1], [67, 1], [72, 1], [71, 2],
  [67, 0.5], [67, 0.5], [69, 1], [67, 1], [74, 1], [72, 2],
  [67, 0.5], [67, 0.5], [79, 1], [76, 1], [72, 1], [71, 1], [69, 2],
  [77, 0.5], [77, 0.5], [76, 1], [72, 1], [74, 1], [72, 2],
]
const TEMPO = 108
const MASTER_VOLUME = 0.15
const midiToFreq = (m) => 440 * 2 ** ((m - 69) / 12)
const HAS_FILE = Boolean(CONFIG.music.src)

/**
 * Background music with two modes:
 *  - If CONFIG.music.src is set, it plays that file (looping).
 *  - Otherwise it synthesizes a gentle birthday melody with the Web Audio API,
 *    so the player is always functional with zero external assets.
 * Playback only ever starts from a user gesture.
 */
export function useBirthdayMusic() {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  const audioRef = useRef(null)
  const ctxRef = useRef(null)
  const masterRef = useRef(null)
  const timerRef = useRef(null)
  const nextTimeRef = useRef(0)
  const noteIndexRef = useRef(0)
  const playingRef = useRef(false)
  const mutedRef = useRef(false)

  useEffect(() => {
    playingRef.current = playing
  }, [playing])

  const setPlaybackState = useCallback((value) => {
    playingRef.current = value
    setPlaying(value)
  }, [])

  /* Real audio file mode */
  useEffect(() => {
    if (!HAS_FILE) return undefined
    const audio = new Audio(CONFIG.music.src)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.5
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const scheduleNote = useCallback((ctx, master, midi, time, duration) => {
    const freq = midiToFreq(midi)
    const osc = ctx.createOscillator()
    const harmonic = ctx.createOscillator()
    const gain = ctx.createGain()
    const harmonicGain = ctx.createGain()

    osc.type = 'triangle'
    harmonic.type = 'sine'
    osc.frequency.value = freq
    harmonic.frequency.value = freq * 2
    harmonicGain.gain.value = 0.2

    osc.connect(gain)
    harmonic.connect(harmonicGain)
    harmonicGain.connect(gain)
    gain.connect(master)

    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.exponentialRampToValueAtTime(0.55, time + 0.02)
    gain.gain.setTargetAtTime(0.0001, time + duration * 0.72, 0.09)

    osc.start(time)
    harmonic.start(time)
    osc.stop(time + duration + 0.5)
    harmonic.stop(time + duration + 0.5)
  }, [])

  const schedule = useCallback(() => {
    const ctx = ctxRef.current
    const master = masterRef.current
    if (!ctx || !master) return
    const beat = 60 / TEMPO
    while (nextTimeRef.current < ctx.currentTime + 0.3) {
      const [midi, beats] = MELODY[noteIndexRef.current % MELODY.length]
      const duration = beats * beat
      scheduleNote(ctx, master, midi, nextTimeRef.current, duration)
      nextTimeRef.current += duration
      noteIndexRef.current += 1
    }
  }, [scheduleNote])

  const play = useCallback(async () => {
    setUserPaused(false)
    if (HAS_FILE) {
      const audio = audioRef.current
      if (!audio) return
      try {
        await audio.play()
        setPlaybackState(true)
      } catch {
        setPlaybackState(false)
      }
      return
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    if (!ctxRef.current) {
      const ctx = new AudioContextClass()
      const master = ctx.createGain()
      master.gain.value = 0
      master.connect(ctx.destination)
      ctxRef.current = ctx
      masterRef.current = master
    }
    const ctx = ctxRef.current
    const master = masterRef.current
    try {
      await ctx.resume()
    } catch {
      /* browser may still require another gesture */
    }
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setTargetAtTime(mutedRef.current ? 0 : MASTER_VOLUME, now, 0.15)
    nextTimeRef.current = now + 0.1
    window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(schedule, 60)
    schedule()
    setPlaybackState(true)
  }, [schedule, setPlaybackState])

  const pause = useCallback(() => {
    setUserPaused(true)
    if (HAS_FILE) {
      audioRef.current?.pause()
      setPlaybackState(false)
      return
    }
    window.clearInterval(timerRef.current)
    timerRef.current = null
    if (ctxRef.current && masterRef.current) {
      const now = ctxRef.current.currentTime
      masterRef.current.gain.cancelScheduledValues(now)
      masterRef.current.gain.setTargetAtTime(0, now, 0.04)
    }
    setPlaybackState(false)
  }, [setPlaybackState])

  const toggle = useCallback(() => {
    if (playingRef.current) pause()
    else play()
  }, [pause, play])

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current
    mutedRef.current = next
    setMuted(next)
    if (HAS_FILE && audioRef.current) audioRef.current.muted = next
    if (ctxRef.current && masterRef.current) {
      const now = ctxRef.current.currentTime
      masterRef.current.gain.cancelScheduledValues(now)
      masterRef.current.gain.setTargetAtTime(next ? 0 : playingRef.current ? MASTER_VOLUME : 0, now, 0.06)
    }
  }, [])

  useEffect(
    () => () => {
      window.clearInterval(timerRef.current)
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {})
      }
    },
    [],
  )

  return { playing, muted, userPaused, toggle, toggleMute, play, pause, mode: HAS_FILE ? 'file' : 'synth' }
}
