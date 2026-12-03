import React, { useEffect, useRef, useState } from 'react'
import { ExternalLink, Music2, X } from 'lucide-react'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'

/**
 * Single-instance Spotify Embed IFrame API player anchored to the navbar speaker button.
 * - Initializes only after the user clicks the speaker button (respects autoplay policies).
 * - Creates at most ONE Spotify EmbedController (never duplicates on repeated clicks).
 * - Gracefully handles browser autoplay blocks or Spotify login requirements with an
 *   explicit fallback message and direct "Open in Spotify" link.
 */
export function NavbarSpotifyPlayer({
  activated,
  desiredPlaying,
  drawerOpen,
  onCloseDrawer,
  onPlaybackStateChange,
}) {
  const hostRef = useRef(null)
  const controllerRef = useRef(null)
  const initStartedRef = useRef(false)
  const desiredRef = useRef(desiredPlaying)
  desiredRef.current = desiredPlaying

  const [isPlaying, setIsPlaying] = useState(false)
  const isPlayingRef = useRef(false)
  isPlayingRef.current = isPlaying
  const [statusMessage, setStatusMessage] = useState(
    'Loading Spotify player…'
  )
  const [fallbackIframe, setFallbackIframe] = useState(false)

  const { uri, trackUrl, embedUrl } = RELATIONSHIP_CONFIG.topbarSong

  // Initialize single Spotify IFrame API controller on first activation
  useEffect(() => {
    if (!activated || initStartedRef.current || !hostRef.current) return
    initStartedRef.current = true

    let cancelled = false
    let apiFallbackTimer = null

    const attachController = (IFrameAPI) => {
      if (cancelled || controllerRef.current || !hostRef.current) return
      clearTimeout(apiFallbackTimer)

      IFrameAPI.createController(
        hostRef.current,
        {
          uri,
          width: '100%',
          height: 80,
        },
        (EmbedController) => {
          if (cancelled) return
          controllerRef.current = EmbedController

          EmbedController.addListener('ready', () => {
            if (cancelled) return
            if (desiredRef.current) {
              try {
                EmbedController.play()
                setStatusMessage(
                  'Starting playback — if paused, tap Play inside Spotify or log in to Spotify.'
                )
              } catch {
                setStatusMessage('Tap Play inside Spotify below to start listening.')
              }
            } else {
              setStatusMessage('Paused — click the speaker button to resume.')
            }
          })

          EmbedController.addListener('playback_update', (e) => {
            if (cancelled) return
            const paused = Boolean(e?.data?.isPaused)
            const playingNow = !paused
            setIsPlaying(playingNow)
            onPlaybackStateChange?.(playingNow)
            if (playingNow) {
              setStatusMessage('Playing our song · click speaker button to pause')
            } else if (desiredRef.current) {
              setStatusMessage(
                'Press Play inside Spotify below (Spotify login may be needed for full track)'
              )
            } else {
              setStatusMessage('Paused — click speaker button to play')
            }
          })
        }
      )
    }

    // Fallback to single standard Spotify iframe if IFrame API doesn't attach in time
    apiFallbackTimer = setTimeout(() => {
      if (!controllerRef.current && !cancelled) {
        setFallbackIframe(true)
        setStatusMessage(
          'Press Play inside Spotify below (or open directly in Spotify)'
        )
      }
    }, 3500)

    if (window.SpotifyIframeApi) {
      attachController(window.SpotifyIframeApi)
    } else {
      const prevReady = window.onSpotifyIframeApiReady
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.SpotifyIframeApi = IFrameAPI
        if (typeof prevReady === 'function') prevReady(IFrameAPI)
        attachController(IFrameAPI)
      }

      if (!document.getElementById('spotify-embed-iframe-api')) {
        const script = document.createElement('script')
        script.id = 'spotify-embed-iframe-api'
        script.src = 'https://open.spotify.com/embed/iframe-api/v1'
        script.async = true
        script.onerror = () => {
          if (!cancelled) {
            clearTimeout(apiFallbackTimer)
            setFallbackIframe(true)
            setStatusMessage('Tap Play inside Spotify or open in the Spotify app.')
          }
        }
        document.body.appendChild(script)
      }
    }

    return () => {
      cancelled = true
      clearTimeout(apiFallbackTimer)
    }
  }, [activated, uri, onPlaybackStateChange])

  // Respond to subsequent speaker clicks using the existing single controller
  useEffect(() => {
    const controller = controllerRef.current
    if (!controller) return
    try {
      if (desiredPlaying) {
        controller.play()
        setStatusMessage(
          isPlayingRef.current
            ? 'Playing our song · click speaker button to pause'
            : 'Tap Play inside Spotify below if playback requires login or tap'
        )
      } else {
        controller.pause()
        setIsPlaying(false)
        onPlaybackStateChange?.(false)
        setStatusMessage('Paused — click speaker button to resume')
      }
    } catch {
      // Ignore controller errors when browser restricts programmatic control
    }
  }, [desiredPlaying, onPlaybackStateChange])

  if (!activated) return null

  return (
    <div
      data-native-cursor="true"
      aria-hidden={!drawerOpen}
      style={{
        position: 'fixed',
        top: 56,
        right: 'clamp(0.75rem, 3vw, 2rem)',
        zIndex: 7600,
        width: 'min(340px, calc(100vw - 1.5rem))',
        background: 'rgba(36, 9, 13, 0.97)',
        border: '1px solid rgba(244, 232, 217, 0.28)',
        boxShadow: '0 18px 42px rgba(0, 0, 0, 0.52)',
        borderRadius: 6,
        padding: '0.75rem',
        color: 'var(--offwhite)',
        transition: 'opacity 0.22s ease, transform 0.22s ease, visibility 0.22s ease',
        opacity: drawerOpen ? 1 : 0,
        visibility: drawerOpen ? 'visible' : 'hidden',
        transform: drawerOpen ? 'translateY(0)' : 'translateY(-8px)',
        pointerEvents: drawerOpen ? 'auto' : 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.45rem',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--rose-blush)',
          }}
        >
          <Music2 size={12} /> Our Song · Spotify
        </span>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
          <a
            href={trackUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              color: 'var(--cream-warm)',
              textDecoration: 'underline',
            }}
          >
            Open in Spotify <ExternalLink size={10} />
          </a>

          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label="Minimize music player"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--cream-warm)',
              padding: 2,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <p
        style={{
          margin: '0 0 0.5rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.62rem',
          lineHeight: 1.4,
          color: 'var(--cream-warm)',
          opacity: 0.88,
        }}
      >
        {statusMessage}
      </p>

      {/* Single persistent Spotify embed host */}
      <div
        ref={hostRef}
        style={{
          borderRadius: 8,
          overflow: 'hidden',
          background: '#121212',
          minHeight: 80,
        }}
      >
        {fallbackIframe && (
          <iframe
            title="Our Song — Spotify Player"
            src={embedUrl}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            style={{ display: 'block', borderRadius: 8 }}
          />
        )}
      </div>
    </div>
  )
}
