import React, { useState } from 'react'
import { Menu, MousePointer, RotateCcw, Volume2, VolumeX, X } from 'lucide-react'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { NavbarSpotifyPlayer } from './NavbarSpotifyPlayer'

const NAV_LINKS = [
  { id: 'hero', label: 'Only Us' },
  { id: 'our-story', label: 'Story' },
  { id: 'scrapbook', label: 'Scrapbook' },
  { id: 'soundtrack', label: 'Soundtrack' },
  { id: 'love-letter', label: 'Letter' },
  { id: 'ten-reasons', label: '10 Reasons' },
  { id: 'fun-zone', label: 'Fun Zone' },
  { id: 'timeline', label: 'Journey' },
  { id: 'board-game', label: 'Board Game' },
  { id: 'final-surprise', label: 'Finale' },
]

export function MagazineNav({
  cursorOn,
  onToggleCursor,
  onReplayIntro,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [musicActivated, setMusicActivated] = useState(false)
  const [desiredPlaying, setDesiredPlaying] = useState(false)
  const [isActuallyPlaying, setIsActuallyPlaying] = useState(false)
  const [playerDrawerOpen, setPlayerDrawerOpen] = useState(false)

  const handleSpeakerClick = () => {
    if (!musicActivated) {
      setMusicActivated(true)
      setDesiredPlaying(true)
      setPlayerDrawerOpen(true)
      return
    }
    const nextPlay = !desiredPlaying
    setDesiredPlaying(nextPlay)
    setPlayerDrawerOpen(nextPlay)
  }

  const speakerActive = isActuallyPlaying || desiredPlaying

  const scrollTo = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 7500,
        background: 'rgba(57, 18, 24, 0.94)',
        borderBottom: '1px solid rgba(244, 232, 217, 0.16)',
        backdropFilter: 'blur(8px)',
        color: 'var(--offwhite)',
      }}
    >
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0.65rem clamp(1rem, 3vw, 2rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        {/* Masthead Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('hero')
          }}
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.55rem',
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-editorial)',
              fontWeight: 700,
              fontSize: '1.25rem',
              letterSpacing: '0.02em',
            }}
          >
            {RELATIONSHIP_CONFIG.couple.combinedTitle}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              letterSpacing: '0.16em',
              color: 'var(--rose-blush)',
            }}
          >
            04·12·26
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary magazine sections" className="nav-desktop-links">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--cream-warm)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.11em',
                textTransform: 'uppercase',
                padding: '0.35rem 0.45rem',
                opacity: 0.85,
              }}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay 365 Days intro"
            aria-label="Replay 365 Days opening animation"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.35rem 0.55rem',
              background: 'rgba(255, 248, 239, 0.08)',
              border: '1px solid rgba(244, 232, 217, 0.22)',
              color: 'var(--cream-warm)',
              borderRadius: 2,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              letterSpacing: '0.08em',
            }}
          >
            <RotateCcw size={12} /> 365
          </button>

          <button
            type="button"
            onClick={onToggleCursor}
            title={cursorOn ? 'Disable couple cursor' : 'Enable couple cursor'}
            aria-label={cursorOn ? 'Disable custom couple cursor' : 'Enable custom couple cursor'}
            aria-pressed={cursorOn}
            className="desktop-only-control"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 30,
              height: 30,
              background: cursorOn ? 'rgba(182, 106, 105, 0.35)' : 'rgba(255, 248, 239, 0.08)',
              border: '1px solid rgba(244, 232, 217, 0.22)',
              color: 'var(--cream-warm)',
              borderRadius: 2,
            }}
          >
            <MousePointer size={13} />
          </button>

          <button
            type="button"
            onClick={handleSpeakerClick}
            title={speakerActive ? 'Pause our song' : 'Play our song on Spotify'}
            aria-label={speakerActive ? 'Pause our song' : 'Play our song on Spotify'}
            aria-pressed={speakerActive}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 30,
              height: 30,
              background: speakerActive ? 'rgba(182, 106, 105, 0.35)' : 'rgba(255, 248, 239, 0.08)',
              border: '1px solid rgba(244, 232, 217, 0.22)',
              color: 'var(--cream-warm)',
              borderRadius: 2,
            }}
          >
            {speakerActive ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              background: 'rgba(255, 248, 239, 0.1)',
              border: '1px solid rgba(244, 232, 217, 0.28)',
              color: 'var(--offwhite)',
              borderRadius: 2,
            }}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections navigation"
          style={{
            padding: '0.8rem 1.25rem 1.2rem',
            borderTop: '1px solid rgba(244, 232, 217, 0.14)',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.45rem',
            background: 'var(--wine-dark)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              style={{
                textAlign: 'left',
                padding: '0.55rem 0.7rem',
                background: 'rgba(255, 248, 239, 0.05)',
                border: '1px solid rgba(244, 232, 217, 0.14)',
                color: 'var(--offwhite)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}

      <style>{`
        .nav-desktop-links { display: flex; align-items: center; gap: 0.25rem; flex-wrap: wrap; }
        .mobile-menu-btn { display: none; }
        .desktop-only-control { display: inline-flex; }
        @media (max-width: 980px) {
          .nav-desktop-links { display: none; }
          .mobile-menu-btn { display: inline-flex; }
          .desktop-only-control { display: none; }
        }
      `}</style>
      <NavbarSpotifyPlayer
        activated={musicActivated}
        desiredPlaying={desiredPlaying}
        drawerOpen={playerDrawerOpen}
        onCloseDrawer={() => setPlayerDrawerOpen(false)}
        onPlaybackStateChange={setIsActuallyPlaying}
      />
    </header>
  )
}
