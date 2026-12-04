import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { CONFIG } from '../config'

export default function MusicPlayer({ playing, muted, onToggle, onMute }) {
  return (
    <div className="fixed bottom-3 right-3 z-[45] sm:bottom-6 sm:right-6">
      <div className="glass flex items-center gap-2 rounded-full py-2 pl-2.5 pr-2 shadow-card sm:gap-3 sm:pl-3">
        <span
          className={`flex h-9 w-9 flex-none items-center justify-center rounded-full bg-gradient-to-br from-rose via-lilac to-periwinkle text-ink shadow-glow ${playing ? 'icon-spin' : ''}`}
        >
          <Music2 size={17} strokeWidth={2.4} />
        </span>

        <div className="hidden leading-tight sm:block">
          <p className="max-w-[150px] truncate text-xs font-semibold text-white">{CONFIG.music.title}</p>
          <p className="text-[10px] text-white/50">{CONFIG.music.artist}</p>
        </div>

        <div className={`equalizer hidden text-blush sm:flex ${playing ? '' : 'paused'}`} aria-hidden="true">
          <span /><span /><span /><span />
        </div>

        <button
          type="button"
          onClick={onToggle}
          className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:scale-105 hover:bg-white/25"
          aria-label={playing ? 'Pause music' : 'Play music'}
          title={playing ? 'Pause music' : 'Play music'}
        >
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" className="ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={onMute}
          className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 transition hover:scale-105 hover:bg-white/25 hover:text-white"
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          title={muted ? 'Unmute music' : 'Mute music'}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </div>
  )
}
