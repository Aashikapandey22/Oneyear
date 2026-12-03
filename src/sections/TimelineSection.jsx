import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Coffee, Crown, Heart, MapPin, Sparkles } from 'lucide-react'
import { BitmojiSlot } from '../components/BitmojiSlot'
import { DiscoBallBadge, HandDrawnHeart } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { getMediaById } from '../data/mediaConfig'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

const TIMELINE_ICONS = {
  heart: Heart,
  sparkles: Sparkles,
  coffee: Coffee,
  camera: Camera,
  map: MapPin,
  crown: Crown,
}

export function TimelineSection({ onOpenLightbox }) {
  const { heading, subtitle, milestones } = RELATIONSHIP_CONFIG.timeline
  const [activeId, setActiveId] = useState(milestones[0].id)

  return (
    <section
      id="timeline"
      className="editorial-section bg-burgundy-paper"
      style={{ position: 'relative' }}
    >
      {/* Top-right Disco Ball + Scattered Hearts matching Reference 4 ("Our Love Journey") */}
      <DiscoBallBadge
        size={62}
        style={{ position: 'absolute', top: 0, right: 'clamp(1rem, 5vw, 4rem)', zIndex: 2 }}
      />
      <HandDrawnHeart
        size={15}
        color="#873b42"
        style={{ position: 'absolute', top: '26%', left: '5%', pointerEvents: 'none' }}
      />
      <HandDrawnHeart
        size={18}
        color="#b66a69"
        style={{ position: 'absolute', bottom: '14%', right: '7%', pointerEvents: 'none' }}
      />

      <div className="editorial-container">
        {/* Heading + Bitmoji Companion */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '2.6rem',
          }}
        >
          <div>
            <span className="editorial-kicker" style={{ color: 'var(--rose-blush)' }}>
              <MapPin size={13} /> Chapter 07 · Memory Archive Road
            </span>
            <h2
              className="editorial-script"
              style={{
                fontSize: 'clamp(3rem, 6.2vw, 4.7rem)',
                color: 'var(--offwhite)',
                margin: '0.2rem 0 0',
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

          <BitmojiSlot size={126} theme="burgundy" caption="Along our road ♡" />
        </div>

        {/* Winding Paved S-Curve Road Timeline (Reference 4) */}
        <div style={{ position: 'relative', padding: '1rem 0 2rem' }}>
          {/* Vertical Winding Road SVG running behind desktop nodes */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 1000"
            preserveAspectRatio="none"
            className="timeline-road-svg"
          >
            <path
              d="M 200 20 C 340 140, 60 280, 200 420 C 340 560, 60 720, 200 980"
              fill="none"
              stroke="#3b3636"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M 200 20 C 340 140, 60 280, 200 420 C 340 560, 60 720, 200 980"
              fill="none"
              stroke="#f4e8d9"
              strokeWidth="3.5"
              strokeDasharray="16 14"
              strokeLinecap="round"
              opacity="0.72"
            />
          </svg>

          <div className="timeline-milestones-list">
            {milestones.map((m, idx) => {
              const Icon = TIMELINE_ICONS[m.icon] || Heart
              const photo = getMediaById(m.mediaId)
              const isLeft = idx % 2 === 0
              const isSelected = activeId === m.id

              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className={`timeline-row ${isLeft ? 'timeline-row--left' : 'timeline-row--right'}`}
                >
                  {/* Card */}
                  <div
                    onClick={() => {
                      soundEngine.playPaperClick()
                      setActiveId(m.id)
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveId(m.id)
                      }
                    }}
                    style={{
                      background: isSelected ? 'var(--offwhite)' : 'var(--cream-warm)',
                      color: 'var(--charcoal)',
                      padding: '1rem',
                      boxShadow: 'var(--shadow-paper)',
                      border: isSelected
                        ? '2px solid var(--gold-antique)'
                        : '1px solid rgba(57, 18, 24, 0.2)',
                      display: 'grid',
                      gridTemplateColumns: '108px 1fr',
                      gap: '1rem',
                      alignItems: 'center',
                      position: 'relative',
                    }}
                  >
                    <div
                      className="polaroid-frame"
                      style={{ padding: '0.3rem 0.3rem 0.7rem', transform: `rotate(${isLeft ? -3 : 3}deg)` }}
                    >
                      <SmartMedia
                        item={photo}
                        aspectRatio="3 / 3.4"
                        onOpenLightbox={onOpenLightbox}
                        compact
                      />
                    </div>

                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--crimson-muted)',
                        }}
                      >
                        {m.date}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-editorial)',
                          fontSize: '1.42rem',
                          fontWeight: 700,
                          color: 'var(--burgundy-deep)',
                          margin: '0.2rem 0 0.35rem',
                          lineHeight: 1.12,
                        }}
                      >
                        {m.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.88rem',
                          lineHeight: 1.5,
                          color: 'var(--ink-brown)',
                          margin: 0,
                        }}
                      >
                        {m.description}
                      </p>
                    </div>
                  </div>

                  {/* Map Pin Marker */}
                  <div className="timeline-pin-badge" aria-hidden="true">
                    <Icon size={16} />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        .timeline-road-svg {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 340px;
          height: 100%;
          transform: translateX(-50%);
          pointer-events: none;
          z-index: 0;
        }
        .timeline-milestones-list {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: clamp(1.6rem, 3.2vw, 2.5rem);
        }
        .timeline-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 56px minmax(0, 1fr);
          align-items: center;
          gap: 1.2rem;
        }
        .timeline-row--left > div:first-child { grid-column: 1; }
        .timeline-row--left .timeline-pin-badge { grid-column: 2; }
        .timeline-row--right > div:first-child { grid-column: 3; grid-row: 1; }
        .timeline-row--right .timeline-pin-badge { grid-column: 2; grid-row: 1; }

        .timeline-pin-badge {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #d4525a 0%, #873b42 100%);
          border: 3px solid var(--offwhite);
          color: var(--offwhite);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
        }

        @media (max-width: 860px) {
          .timeline-road-svg {
            left: 22px;
            width: 56px;
            transform: none;
          }
          .timeline-row,
          .timeline-row--left,
          .timeline-row--right {
            grid-template-columns: 44px minmax(0, 1fr);
          }
          .timeline-row--left .timeline-pin-badge,
          .timeline-row--right .timeline-pin-badge {
            grid-column: 1;
            grid-row: 1;
          }
          .timeline-row--left > div:first-child,
          .timeline-row--right > div:first-child {
            grid-column: 2;
            grid-row: 1;
          }
        }
        @media (max-width: 480px) {
          .timeline-row > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
