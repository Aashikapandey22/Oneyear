import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Disc3, ExternalLink } from 'lucide-react'
import { HandDrawnHeart, HandDrawnStar } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { getMediaById } from '../data/mediaConfig'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

export function SoundtrackSection({ onOpenLightbox }) {
  const selections = RELATIONSHIP_CONFIG.soundtrack.selections
  const [activeId, setActiveId] = useState(selections[0].id)
  const backdropPhoto = getMediaById('media-02')
  const sleevePhoto = getMediaById('media-08')

  const activeSelection = selections.find((s) => s.id === activeId) || selections[0]

  return (
    <section
      id="soundtrack"
      className="editorial-section"
      style={{
        backgroundColor: '#1b1516',
        color: 'var(--offwhite)',
        position: 'relative',
      }}
    >
      {/* Subtle monochrome atmospheric backdrop matching Reference 3 ("THE SONG that reminds me of you") */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${backdropPhoto?.src || ''})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%) brightness(0.24) contrast(1.1)',
          opacity: 0.72,
          pointerEvents: 'none',
        }}
      />

      {/* Red decorative star accents matching Reference 3 */}
      <HandDrawnStar
        size={18}
        color="#a8323e"
        style={{ position: 'absolute', top: '12%', left: '8%', zIndex: 1 }}
      />
      <HandDrawnStar
        size={14}
        color="#a8323e"
        style={{ position: 'absolute', top: '20%', right: '11%', zIndex: 1 }}
      />
      <HandDrawnHeart
        size={16}
        color="#d9a09f"
        style={{ position: 'absolute', bottom: '12%', right: '9%', zIndex: 1 }}
      />

      <div className="editorial-container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 2.8rem' }}>
          <span className="editorial-kicker" style={{ color: 'var(--rose-blush)' }}>
            <Disc3 size={13} /> The Little Record Shop
          </span>
          <h2
            className="editorial-title"
            style={{
              fontSize: 'clamp(2.1rem, 4.8vw, 3.7rem)',
              color: 'var(--offwhite)',
              marginTop: '0.5rem',
            }}
          >
            {RELATIONSHIP_CONFIG.soundtrack.heading}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-handwriting)',
              fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)',
              color: 'var(--cream-warm)',
              margin: '0.35rem 0 0',
            }}
          >
            {RELATIONSHIP_CONFIG.soundtrack.subtitle}
          </p>
        </div>

        {/* Turntable + Polaroid Sleeve + Official Spotify Players */}
        <div className="soundtrack-grid">
          {/* Left Stage: Vinyl Sleeve Showcase + Polaroid */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.6rem',
            }}
          >
            <div className="record-sleeve-stage">
              {/* Large Vinyl Disc with Burgundy Center Label */}
              <motion.div
                whileHover={{ rotate: 18, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                className="record-vinyl-large"
              >
                <div className="record-vinyl-burgundy-core">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.52rem',
                      letterSpacing: '0.16em',
                      opacity: 0.85,
                    }}
                  >
                    {activeSelection.type === 'track' ? 'SIDE A · SINGLE' : 'SIDE B · ALBUM'}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-script)',
                      fontSize: '1.45rem',
                      color: 'var(--offwhite)',
                      margin: '0.2rem 0',
                    }}
                  >
                    Only Us
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.5rem',
                      letterSpacing: '0.12em',
                      opacity: 0.78,
                    }}
                  >
                    33⅓ RPM · STEREO
                  </span>
                </div>
              </motion.div>

              {/* Tucked Polaroid */}
              <motion.div
                className="polaroid-frame"
                whileHover={{ rotate: 2, scale: 1.04 }}
                style={{
                  width: 175,
                  transform: 'rotate(-6deg)',
                  position: 'relative',
                  zIndex: 4,
                  marginLeft: '-3.5rem',
                }}
              >
                <span
                  className="washi-tape"
                  style={{ top: -10, left: '24%', transform: 'rotate(4deg)' }}
                />
                <SmartMedia
                  item={sleevePhoto}
                  warm
                  aspectRatio="3 / 3.4"
                  onOpenLightbox={onOpenLightbox}
                />
                <p className="polaroid-caption" style={{ fontSize: '0.92rem' }}>
                  {activeSelection.handwrittenNote}
                </p>
              </motion.div>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.08em',
                color: 'rgba(244, 232, 217, 0.74)',
                textAlign: 'center',
                maxWidth: '42ch',
                margin: 0,
              }}
            >
              Press play directly inside the official Spotify players below — real track and album
              details load straight from Spotify.
            </p>
          </div>

          {/* Right Stage: Both Official Spotify Embeds with Highlighted Active Selection */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            {/* Selection Switcher Pills */}
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {selections.map((sel) => {
                const isActive = sel.id === activeId
                return (
                  <button
                    key={sel.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playPaperClick()
                      setActiveId(sel.id)
                    }}
                    style={{
                      padding: '0.55rem 1rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      borderRadius: 2,
                      border: isActive
                        ? '1px solid var(--offwhite)'
                        : '1px solid rgba(244, 232, 217, 0.25)',
                      background: isActive ? 'var(--burgundy-deep)' : 'rgba(23, 19, 19, 0.55)',
                      color: 'var(--offwhite)',
                    }}
                  >
                    {sel.label}
                  </button>
                )
              })}
            </div>

            {/* Both Embeds Displayed & Accessible */}
            {selections.map((sel) => {
              const isHighlighted = sel.id === activeId
              return (
                <div
                  key={sel.id}
                  onClick={() => setActiveId(sel.id)}
                  style={{
                    background: isHighlighted
                      ? 'rgba(84, 24, 32, 0.72)'
                      : 'rgba(23, 19, 19, 0.62)',
                    border: isHighlighted
                      ? '1px solid rgba(244, 232, 217, 0.55)'
                      : '1px solid rgba(244, 232, 217, 0.16)',
                    padding: '0.9rem',
                    borderRadius: 6,
                    transition: 'border-color 0.25s ease, background 0.25s ease',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.6rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: isHighlighted ? '#fff8ef' : 'var(--rose-blush)',
                      }}
                    >
                      {isHighlighted ? '★ Spotlight · ' : ''}
                      {sel.label}
                    </span>

                    <a
                      href={sel.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.64rem',
                        color: 'var(--cream-warm)',
                        opacity: 0.85,
                      }}
                    >
                      Open in Spotify <ExternalLink size={11} />
                    </a>
                  </div>

                  <div data-native-cursor="true">
                    <iframe
                      title={`Spotify player — ${sel.label}`}
                      src={sel.embedUrl}
                      width="100%"
                      height={sel.height}
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      style={{ borderRadius: 12, display: 'block', background: '#121212' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        .soundtrack-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          gap: clamp(2rem, 4.5vw, 3.5rem);
          align-items: center;
        }
        .record-sleeve-stage {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .record-vinyl-large {
          width: clamp(230px, 28vw, 310px);
          aspect-ratio: 1;
          border-radius: 50%;
          background:
            repeating-radial-gradient(
              circle at center,
              #0e0c0c 0px,
              #0e0c0c 3px,
              #262222 4px,
              #141111 6px
            );
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .record-vinyl-burgundy-core {
          width: 40%;
          height: 40%;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 35%, #873b42 0%, #541820 75%);
          border: 2px solid rgba(244, 232, 217, 0.38);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--cream-warm);
          text-align: center;
          padding: 0.4rem;
        }
        @media (max-width: 900px) {
          .soundtrack-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 480px) {
          .record-vinyl-large {
            width: 205px;
          }
        }
      `}</style>
    </section>
  )
}
