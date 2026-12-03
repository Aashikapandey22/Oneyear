import React, { useEffect, useRef, useState } from 'react'
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react'

/**
 * Custom accessible HTML5 video player:
 * - Custom thumbnail poster
 * - Play / pause, timeline scrub, mute / unmute, fullscreen button
 * - Strictly no autoplay with sound (never autoplays)
 */
export function VideoMemoryPlayer({ src, poster, title }) {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setIsPlaying(false)
    setProgress(0)
    setHasError(false)
  }, [src])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {})
    } else {
      v.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setIsMuted(v.muted)
  }

  const handleFullscreen = () => {
    const el = containerRef.current || videoRef.current
    if (!el) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {})
    }
  }

  const handleSeek = (e) => {
    const v = videoRef.current
    if (!v || !duration) return
    const nextPct = Number(e.target.value)
    v.currentTime = (nextPct / 100) * duration
    setProgress(nextPct)
  }

  const formatTime = (secs) => {
    if (!secs || Number.isNaN(secs)) return '0:00'
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60)
    return `${m}:${String(s).padStart(2, '0')}`
  }

  if (hasError) {
    return (
      <div
        style={{
          padding: '2.5rem 1.5rem',
          textAlign: 'center',
          background: 'var(--wine-dark)',
          color: 'var(--cream-warm)',
          border: '1px dashed rgba(244,232,217,0.35)',
        }}
      >
        <p style={{ fontFamily: 'var(--font-editorial)', fontSize: '1.3rem', margin: 0 }}>
          Video Memory Unavailable
        </p>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', opacity: 0.78, marginTop: 8 }}>
          Place the video file inside <code>public/videos/</code> to play it here.
        </p>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        background: '#171313',
        borderRadius: 4,
        overflow: 'hidden',
        border: '1px solid rgba(244, 232, 217, 0.2)',
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        aria-label={title || 'Memory video'}
        onTimeUpdate={() => {
          const v = videoRef.current
          if (v && v.duration) {
            setProgress((v.currentTime / v.duration) * 100)
          }
        }}
        onLoadedMetadata={() => {
          if (videoRef.current) setDuration(videoRef.current.duration)
        }}
        onEnded={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
        onClick={togglePlay}
        style={{
          width: '100%',
          maxHeight: '65vh',
          display: 'block',
          objectFit: 'contain',
          background: '#171313',
        }}
      />

      {/* Custom Vintage Control Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.65rem 0.9rem',
          background: 'rgba(23, 19, 19, 0.92)',
          color: 'var(--offwhite)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
        }}
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          style={{
            background: 'var(--burgundy-deep)',
            color: 'var(--offwhite)',
            border: 'none',
            borderRadius: '50%',
            width: 32,
            height: 32,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>

        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          aria-label="Seek video timeline"
          style={{ flex: 1, accentColor: '#b66a69' }}
        />

        <span style={{ opacity: 0.8 }}>{formatTime((progress / 100) * duration)} / {formatTime(duration)}</span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          style={{ background: 'transparent', border: 'none', color: 'inherit', padding: 4 }}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Toggle fullscreen video"
          style={{ background: 'transparent', border: 'none', color: 'inherit', padding: 4 }}
        >
          <Maximize2 size={15} />
        </button>
      </div>
    </div>
  )
}
