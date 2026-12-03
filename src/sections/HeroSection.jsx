import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { BitmojiSlot } from '../components/BitmojiSlot'
import { StarburstBadge, WaxSeal } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { getMediaById } from '../data/mediaConfig'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { getAnniversaryStatus } from '../utils/dateUtils'

export function HeroSection({ onOpenLightbox }) {
  const [countdown, setCountdown] = useState(() => getAnniversaryStatus(new Date()))
  const coverPhoto = getMediaById('media-01')
  const beachLookPhoto = getMediaById('media-02')
  const reflectionPhoto = getMediaById('media-09')

  useEffect(() => {
    const id = setInterval(() => setCountdown(getAnniversaryStatus(new Date())), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      className="bg-burgundy-paper"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
      }}
    >
      {/* Top Banner Strip inspired by Reference 3 ("Happy Anniversary" crumpled wine header) */}
      <div
        className="bg-crumpled-wine"
        style={{
          borderBottom: '1px solid rgba(244, 232, 217, 0.16)',
          padding: '0.95rem clamp(1rem, 4vw, 3rem)',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <span className="editorial-kicker" style={{ color: 'var(--cream-warm)' }}>
            <Sparkles size={12} /> {RELATIONSHIP_CONFIG.hero.badgeTop}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              color: 'var(--rose-blush)',
            }}
          >
            {RELATIONSHIP_CONFIG.hero.badgeDate}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              color: 'var(--cream-warm)',
              opacity: 0.85,
            }}
          >
            {RELATIONSHIP_CONFIG.hero.badgeBottom}
          </span>
        </div>
      </div>

      {/* Main Editorial Cover Composition inspired by Reference 2 ("Only Us" + Vinyl + Stacked Polaroids) & Reference 1 (Calendar Note) */}
      <div
        className="editorial-container"
        style={{
          padding: 'clamp(2.5rem, 5vw, 4.5rem) var(--section-pad-x) 0',
          position: 'relative',
        }}
      >
        <div className="hero-editorial-grid">
          {/* LEFT STAGE: Classic Vinyl Record + 3 Cascading Tilted Polaroids (Reference 2) */}
          <div className="hero-vinyl-stage">
            {/* Large Half-Bleed Vinyl Record */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: -40, rotate: -18 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="hero-vinyl-disc"
            >
              <div className="hero-vinyl-label">
                <span className="vinyl-label-small">SIDE A</span>
                <span className="vinyl-label-rpm">33⅓ RPM</span>
                <span className="vinyl-label-stereo">STEREO</span>
              </div>
            </motion.div>

            {/* 3 Cascading Polaroids Overlapping Vinyl */}
            <div className="hero-polaroid-cascade">
              <motion.div
                className="polaroid-frame hero-polaroid-1"
                whileHover={{ rotate: -2, scale: 1.03, zIndex: 12 }}
                initial={{ opacity: 0, y: 20, rotate: -9 }}
                animate={{ opacity: 1, y: 0, rotate: -7 }}
                transition={{ duration: 0.65, delay: 0.1 }}
              >
                <span className="washi-tape" style={{ top: -10, left: '28%', transform: 'rotate(-4deg)' }} />
                <SmartMedia
                  item={coverPhoto}
                  aspectRatio="3 / 3.4"
                  onOpenLightbox={onOpenLightbox}
                />
                <p className="polaroid-caption">Where you pulled me close</p>
              </motion.div>

              <motion.div
                className="polaroid-frame hero-polaroid-2"
                whileHover={{ rotate: 4, scale: 1.03, zIndex: 12 }}
                initial={{ opacity: 0, y: 24, rotate: 10 }}
                animate={{ opacity: 1, y: 0, rotate: 8 }}
                transition={{ duration: 0.65, delay: 0.22 }}
              >
                <SmartMedia
                  item={beachLookPhoto}
                  aspectRatio="3 / 3.3"
                  onOpenLightbox={onOpenLightbox}
                />
                <p className="polaroid-caption">Every night sky looks softer</p>
              </motion.div>

              <motion.div
                className="polaroid-frame hero-polaroid-3"
                whileHover={{ rotate: -3, scale: 1.03, zIndex: 12 }}
                initial={{ opacity: 0, y: 24, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: -5 }}
                transition={{ duration: 0.65, delay: 0.34 }}
              >
                <SmartMedia
                  item={reflectionPhoto}
                  aspectRatio="3 / 3.3"
                  onOpenLightbox={onOpenLightbox}
                />
                <p className="polaroid-caption">Our reflection in glass</p>
              </motion.div>
            </div>
          </div>

          {/* RIGHT STAGE: Editorial Headline + Reference 1 Tilted Calendar Tile + Countdown + Bitmoji */}
          <div className="hero-typography-stage">
            <div style={{ position: 'relative' }}>
              <StarburstBadge
                text="365"
                sub="DAYS"
                style={{
                  position: 'absolute',
                  top: -18,
                  right: 0,
                  transform: 'rotate(11deg)',
                }}
              />

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  color: 'var(--rose-blush)',
                  margin: 0,
                }}
              >
                04 DECEMBER 2025 — 04 DECEMBER 2026
              </p>

              <h1
                style={{
                  margin: '0.4rem 0 0',
                  lineHeight: 0.85,
                  color: 'var(--offwhite)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-editorial)',
                    fontWeight: 700,
                    fontSize: 'clamp(4rem, 9vw, 6.8rem)',
                    letterSpacing: '-0.03em',
                  }}
                >
                  ONLY
                </span>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-script)',
                    fontWeight: 400,
                    fontSize: 'clamp(4.2rem, 8.5vw, 6.4rem)',
                    color: 'var(--cream-warm)',
                    marginLeft: 'clamp(1.2rem, 5vw, 4rem)',
                    marginTop: '-0.35rem',
                  }}
                >
                  Us.
                </span>
              </h1>

              <p
                style={{
                  fontFamily: 'var(--font-handwriting)',
                  fontSize: 'clamp(1.35rem, 2.4vw, 1.75rem)',
                  color: 'var(--cream-warm)',
                  margin: '0.75rem 0 0',
                }}
              >
                {RELATIONSHIP_CONFIG.couple.tagline}
              </p>
            </div>

            {/* Middle Row: Tilted Calendar Tile (Reference 1) + Side Poem Column (Reference 2) */}
            <div className="hero-calendar-poem-row">
              {/* Tilted Architectural Calendar Note (Reference 1) */}
              <motion.div
                className="bg-calendar-grid"
                initial={{ opacity: 0, rotate: -4, y: 16 }}
                animate={{ opacity: 1, rotate: -3, y: 0 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ duration: 0.6 }}
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: 270,
                  padding: '1.1rem',
                  boxShadow: 'var(--shadow-paper)',
                  border: '1px solid rgba(57, 18, 24, 0.25)',
                  color: 'var(--burgundy-deep)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.45rem',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                  }}
                >
                  <span style={{ fontSize: '0.7rem', letterSpacing: '0.16em' }}>DEC</span>
                  {/* Hand-drawn oval circling "04" matching Reference 1 */}
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 44,
                      height: 28,
                      borderRadius: '50%',
                      border: '2px solid var(--rose-dusty)',
                      transform: 'rotate(-8deg)',
                      fontSize: '1.05rem',
                      color: 'var(--burgundy-deep)',
                    }}
                  >
                    04
                  </span>
                </div>

                {/* Crimson Central Calendar Note Square */}
                <div
                  style={{
                    background:
                      'linear-gradient(145deg, #873b42 0%, #541820 100%)',
                    color: 'var(--offwhite)',
                    padding: '1.35rem 1rem',
                    transform: 'rotate(-2deg)',
                    boxShadow: '0 8px 18px rgba(23, 19, 19, 0.25)',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-handwriting)',
                      fontSize: '1.65rem',
                      lineHeight: 1.05,
                      margin: 0,
                      fontWeight: 700,
                    }}
                  >
                    {RELATIONSHIP_CONFIG.hero.calendarNote}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      margin: '0.55rem 0 0',
                      opacity: 0.92,
                    }}
                  >
                    {RELATIONSHIP_CONFIG.hero.calendarSubNote}
                  </p>
                </div>

                {/* Stacked Year Footer matching Reference 1 ("12" & "20 / 26") */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginTop: '0.65rem',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    color: 'var(--burgundy-deep)',
                  }}
                >
                  <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>12</span>
                  <span style={{ fontSize: '1.15rem', lineHeight: 0.95, textAlign: 'right' }}>
                    20
                    <br />
                    26
                  </span>
                </div>
              </motion.div>

              {/* Reference 2 Vertical Editorial Column + Official Bitmoji Slot */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '1.1rem',
                }}
              >
                <div
                  style={{
                    textAlign: 'right',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.96rem',
                    lineHeight: 1.45,
                    color: 'var(--offwhite)',
                  }}
                >
                  {RELATIONSHIP_CONFIG.hero.sideColumnText.map((line, i) => (
                    <div
                      key={i}
                      style={{
                        fontWeight: line === 'brighter' || line === 'just us' ? 700 : 400,
                      }}
                    >
                      {line}
                    </div>
                  ))}
                </div>

                <BitmojiSlot size={150} theme="cream" caption="Us, illustrated ♡" />
              </div>
            </div>

            {/* Real-Time Anniversary Countdown / Celebration Card */}
            <div
              style={{
                background: 'rgba(23, 19, 19, 0.36)',
                border: '1px solid rgba(244, 232, 217, 0.22)',
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--rose-blush)',
                  }}
                >
                  {countdown.isAnniversaryReached
                    ? 'Anniversary Reached · 04 Dec 2026'
                    : 'Countdown to 04 December 2026'}
                </div>

                {countdown.isAnniversaryReached ? (
                  <div
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '1.4rem',
                      fontWeight: 700,
                      color: 'var(--offwhite)',
                      marginTop: 4,
                    }}
                  >
                    Happy 1st Anniversary! ({countdown.daysTogether} Days Together ♡)
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      marginTop: 6,
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {[
                      { v: countdown.days, label: 'Days' },
                      { v: countdown.hours, label: 'Hrs' },
                      { v: countdown.minutes, label: 'Min' },
                      { v: countdown.seconds, label: 'Sec' },
                    ].map((unit) => (
                      <div key={unit.label} style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.45rem', fontWeight: 700, lineHeight: 1 }}>
                          {String(unit.v).padStart(2, '0')}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.58rem',
                            letterSpacing: '0.12em',
                            opacity: 0.72,
                            textTransform: 'uppercase',
                          }}
                        >
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <WaxSeal
                size={46}
                label="04"
                onClick={() => {
                  const el = document.getElementById('our-story')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                ariaLabel="Scroll to Our Story"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-editorial-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: clamp(2rem, 5vw, 4rem);
          align-items: center;
        }
        .hero-vinyl-stage {
          position: relative;
          min-height: 540px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
        }
        .hero-vinyl-disc {
          position: absolute;
          left: -26%;
          width: clamp(340px, 44vw, 520px);
          aspect-ratio: 1;
          border-radius: 50%;
          background:
            repeating-radial-gradient(
              circle at center,
              #111010 0px,
              #111010 3px,
              #242020 4px,
              #141212 6px
            );
          box-shadow: 0 26px 55px rgba(0, 0, 0, 0.58);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-vinyl-label {
          width: 34%;
          height: 34%;
          border-radius: 50%;
          background: var(--cream-warm);
          color: var(--charcoal);
          border: 2px solid rgba(57, 18, 24, 0.3);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.14em;
          gap: 0.45rem;
          position: relative;
        }
        .hero-vinyl-label::after {
          content: '';
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--burgundy-deep);
          position: absolute;
        }
        .vinyl-label-small { margin-bottom: 14px; }
        .vinyl-label-stereo { margin-top: 14px; font-weight: 700; }
        .vinyl-label-rpm { opacity: 0.7; font-size: 0.5rem; margin-right: 42%; }

        .hero-polaroid-cascade {
          position: relative;
          z-index: 3;
          width: min(360px, 84%);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .hero-polaroid-1 { width: 215px; align-self: flex-start; position: relative; }
        .hero-polaroid-2 { width: 215px; align-self: flex-end; margin-top: -42px; position: relative; }
        .hero-polaroid-3 { width: 210px; align-self: center; margin-top: -36px; position: relative; }

        .hero-typography-stage {
          display: flex;
          flex-direction: column;
          gap: 1.8rem;
        }
        .hero-calendar-poem-row {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 1.4rem;
          align-items: center;
        }
        @media (max-width: 960px) {
          .hero-editorial-grid {
            grid-template-columns: 1fr;
          }
          .hero-vinyl-stage {
            min-height: 460px;
            justify-content: center;
          }
          .hero-vinyl-disc {
            left: -18%;
            width: 310px;
          }
        }
        @media (max-width: 560px) {
          .hero-calendar-poem-row {
            grid-template-columns: 1fr;
            justify-items: center;
          }
          .hero-polaroid-1,
          .hero-polaroid-2,
          .hero-polaroid-3 {
            width: 175px;
          }
        }
      `}</style>
    </section>
  )
}
