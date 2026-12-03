import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Camera,
  Coffee,
  Eye,
  Heart,
  Infinity as InfinityIcon,
  Moon,
  Music,
  RotateCcw,
  Sparkles,
  Star,
  Train,
} from 'lucide-react'
import { HandDrawnHeart } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { getMediaById } from '../data/mediaConfig'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

const MOTIF_ICONS = {
  heart: Heart,
  train: Train,
  sparkle: Sparkles,
  coffee: Coffee,
  hands: Heart,
  moon: Moon,
  camera: Camera,
  music: Music,
  star: Star,
  infinity: InfinityIcon,
}

export function TenReasonsSection({ onOpenLightbox }) {
  const [flippedMap, setFlippedMap] = useState({})
  const stripPhoto = getMediaById('media-03')
  const { heading, subtitle, reasons } = RELATIONSHIP_CONFIG.tenReasons

  const flippedCount = Object.values(flippedMap).filter(Boolean).length

  const toggleCard = (num) => {
    soundEngine.playPaperClick()
    setFlippedMap((prev) => ({ ...prev, [num]: !prev[num] }))
  }

  const revealAll = () => {
    soundEngine.playChime()
    const next = {}
    reasons.forEach((r) => {
      next[r.number] = true
    })
    setFlippedMap(next)
  }

  const resetAll = () => {
    soundEngine.playPaperClick()
    setFlippedMap({})
  }

  return (
    <section
      id="ten-reasons"
      className="editorial-section bg-crumpled-wine"
      style={{ position: 'relative' }}
    >
      <div className="editorial-container">
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2.2rem',
            borderBottom: '1px solid rgba(244, 232, 217, 0.16)',
            paddingBottom: '1.15rem',
          }}
        >
          <div>
            <span className="editorial-kicker" style={{ color: 'var(--rose-blush)' }}>
              <Heart size={13} /> Chapter 05 · Ten Keepsake Cards
            </span>
            <h2
              className="editorial-title"
              style={{
                fontSize: 'clamp(2.2rem, 4.8vw, 3.6rem)',
                color: 'var(--offwhite)',
              }}
            >
              {heading}
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-handwriting)',
                fontSize: '1.35rem',
                color: 'var(--cream-warm)',
                margin: '0.25rem 0 0',
              }}
            >
              {subtitle}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                color: 'var(--rose-blush)',
                marginRight: 6,
              }}
            >
              {flippedCount} / 10 REVEALED
            </span>
            <button
              type="button"
              onClick={revealAll}
              className="btn-vintage btn-vintage--cream"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.65rem' }}
            >
              <Eye size={13} /> Reveal All
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="btn-vintage btn-vintage--outline-cream"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.65rem' }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>

        {/* Layout matching Reference 3 ("10 Reasons Why I Love You" + Side Film Strip) */}
        <div className="reasons-layout-grid">
          {/* 10 Interactive Flip Cards */}
          <div className="reasons-cards-grid">
            {reasons.map((reason, idx) => {
              const isFlipped = Boolean(flippedMap[reason.number])
              const Icon = MOTIF_ICONS[reason.motif] || Heart
              return (
                <div
                  key={reason.number}
                  style={{ perspective: '1000px', minHeight: 288 }}
                >
                  <motion.button
                    type="button"
                    onClick={() => toggleCard(reason.number)}
                    aria-pressed={isFlipped}
                    aria-label={`Reason ${reason.number}: ${reason.prompt}. Click to ${
                      isFlipped ? 'hide' : 'reveal'
                    } note.`}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      width: '100%',
                      height: '100%',
                      minHeight: 288,
                      position: 'relative',
                      transformStyle: 'preserve-3d',
                      border: 'none',
                      padding: 0,
                      background: 'transparent',
                      textAlign: 'left',
                    }}
                  >
                    {/* Front Face */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        background: idx % 2 === 0 ? 'var(--offwhite)' : 'var(--cream-warm)',
                        color: 'var(--wine-dark)',
                        padding: '1.15rem',
                        border: '1px solid rgba(57, 18, 24, 0.2)',
                        boxShadow: 'var(--shadow-polaroid)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            letterSpacing: '0.16em',
                            color: 'var(--crimson-muted)',
                          }}
                        >
                          NO. {reason.number}
                        </span>
                        <span
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: '50%',
                            background: 'rgba(135, 59, 66, 0.12)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--burgundy-deep)',
                          }}
                        >
                          <Icon size={15} />
                        </span>
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-editorial)',
                          fontSize: '1.38rem',
                          fontWeight: 700,
                          lineHeight: 1.15,
                          margin: '0.5rem 0',
                          color: 'var(--burgundy-deep)',
                        }}
                      >
                        {reason.prompt}
                      </h3>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.62rem',
                          letterSpacing: '0.1em',
                          color: 'var(--crimson-muted)',
                        }}
                      >
                        <span>TAP TO FLIP ↻</span>
                        <HandDrawnHeart size={13} color="#b66a69" />
                      </div>
                    </div>

                    {/* Back Face */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                        background:
                          'linear-gradient(155deg, #681f29 0%, #431319 100%)',
                        color: 'var(--offwhite)',
                        padding: '1rem 1.05rem',
                        border: '1px solid rgba(244, 232, 217, 0.3)',
                        boxShadow: 'var(--shadow-polaroid)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.35rem',
                        overflowY: 'auto',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.66rem',
                            letterSpacing: '0.14em',
                            color: 'var(--rose-blush)',
                          }}
                        >
                          REASON #{reason.number}
                        </span>
                        <HandDrawnHeart size={13} color="#f4e8d9" />
                      </div>

                      <div style={{ margin: 'auto 0' }}>
                        {reason.backHeading && (
                          <h4
                            style={{
                              fontFamily: 'var(--font-editorial)',
                              fontSize: '1.08rem',
                              fontStyle: 'italic',
                              fontWeight: 700,
                              lineHeight: 1.18,
                              color: 'var(--cream-warm)',
                              margin: '0 0 0.35rem',
                            }}
                          >
                            {reason.backHeading}
                          </h4>
                        )}
                        <p
                          style={{
                            fontFamily: 'var(--font-handwriting)',
                            fontSize: '1.06rem',
                            lineHeight: 1.24,
                            color: 'var(--offwhite)',
                            margin: 0,
                          }}
                        >
                          {reason.message}
                        </p>
                      </div>

                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.56rem',
                          letterSpacing: '0.12em',
                          opacity: 0.72,
                          flexShrink: 0,
                        }}
                      >
                        TAP TO TURN BACK
                      </span>
                    </div>
                  </motion.button>
                </div>
              )
            })}
          </div>

          {/* Right Pinned Film Strip Accent (Reference 3) */}
          <aside className="reasons-filmstrip-col">
            <div
              className="polaroid-frame"
              style={{
                width: '100%',
                maxWidth: 220,
                padding: '0.65rem 0.65rem 1.4rem',
                transform: 'rotate(2.5deg)',
                position: 'relative',
              }}
            >
              <span
                className="washi-tape"
                style={{ top: -11, left: '26%', transform: 'rotate(-5deg)' }}
              />
              <SmartMedia
                item={stripPhoto}
                aspectRatio="9 / 15.5"
                onOpenLightbox={onOpenLightbox}
              />
              <p className="polaroid-caption">Ten times over ♡</p>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .reasons-layout-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 235px;
          gap: clamp(1.5rem, 3.5vw, 2.5rem);
          align-items: start;
        }
        .reasons-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(245px, 1fr));
          gap: 1.15rem;
        }
        .reasons-filmstrip-col {
          display: flex;
          justify-content: center;
          position: sticky;
          top: 5.5rem;
        }
        @media (max-width: 960px) {
          .reasons-layout-grid {
            grid-template-columns: 1fr;
          }
          .reasons-filmstrip-col {
            position: static;
            margin-top: 1rem;
          }
        }
      `}</style>
    </section>
  )
}
