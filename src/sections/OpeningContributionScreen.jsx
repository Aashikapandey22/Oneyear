import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarHeart, FastForward, Heart, Sparkles } from 'lucide-react'
import { BitmojiSlot } from '../components/BitmojiSlot'
import { HandDrawnHeart } from '../components/ScrapbookDetails'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { generateContributionCalendar, getAnniversaryStatus } from '../utils/dateUtils'
import { soundEngine } from '../utils/soundEffects'

const SHADE_COLORS = [
  '#f4e8d9', // Cream
  '#d9a09f', // Blush Rose
  '#b66a69', // Dusty Rose
  '#873b42', // Muted Red
  '#541820', // Deep Burgundy
]

const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

export function OpeningContributionScreen({ onEnterWorld }) {
  const calendar = useMemo(() => generateContributionCalendar(), [])
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [revealedCount, setRevealedCount] = useState(reducedMotion ? 365 : 0)
  const [phaseReady, setPhaseReady] = useState(reducedMotion)
  const [selectedDay, setSelectedDay] = useState(calendar.cells[364])
  const [statusNow, setStatusNow] = useState(() => getAnniversaryStatus(new Date()))

  // Update real countdown/anniversary badge live
  useEffect(() => {
    const id = setInterval(() => setStatusNow(getAnniversaryStatus(new Date())), 1000)
    return () => clearInterval(id)
  }, [])

  // Sequential wave illumination across all 365 cells (~2.4s) without resetting interval on each tick
  useEffect(() => {
    if (reducedMotion) return
    const interval = setInterval(() => {
      setRevealedCount((prev) => {
        if (prev >= 365) {
          clearInterval(interval)
          return 365
        }
        return Math.min(365, prev + 8)
      })
    }, 52)
    return () => clearInterval(interval)
  }, [reducedMotion])

  useEffect(() => {
    if (revealedCount >= 365 && !phaseReady) {
      const t = setTimeout(() => setPhaseReady(true), 200)
      return () => clearTimeout(t)
    }
  }, [revealedCount, phaseReady])

  const handleSkip = () => {
    soundEngine.playPaperClick()
    setRevealedCount(365)
    setPhaseReady(true)
  }

  const handleEnter = () => {
    soundEngine.playChime()
    onEnterWorld()
  }

  return (
    <section
      aria-label="Opening ceremony: 365 days of us"
      className="bg-crumpled-wine"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(1.5rem, 3.5vw, 3rem) clamp(1rem, 3.5vw, 2.5rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Bar: Issue tag + Skip Button */}
      <div
        style={{
          maxWidth: 1120,
          width: '100%',
          margin: '0 auto 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <span className="editorial-kicker" style={{ color: 'var(--rose-blush)' }}>
          <Sparkles size={13} /> {RELATIONSHIP_CONFIG.couple.issueLabel}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {!phaseReady && (
            <button
              type="button"
              onClick={handleSkip}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255, 248, 239, 0.08)',
                border: '1px solid rgba(244, 232, 217, 0.28)',
                color: 'var(--cream-warm)',
                padding: '0.45rem 0.85rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                borderRadius: 2,
              }}
            >
              <FastForward size={13} /> Skip Animation
            </button>
          )}
          <button
            type="button"
            onClick={handleEnter}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'transparent',
              border: '1px solid rgba(244, 232, 217, 0.2)',
              color: 'var(--cream-warm)',
              padding: '0.45rem 0.85rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              borderRadius: 2,
              opacity: 0.85,
            }}
          >
            Skip to Cover <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div
        style={{
          maxWidth: 1120,
          width: '100%',
          margin: '0 auto',
          background: 'rgba(23, 19, 19, 0.34)',
          border: '1px solid rgba(244, 232, 217, 0.16)',
          padding: 'clamp(1.25rem, 3.2vw, 2.5rem)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          position: 'relative',
        }}
      >
        {/* Heading + Live Animated Day Counter */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.25rem',
            flexWrap: 'wrap',
            marginBottom: '1.5rem',
          }}
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.2em',
                color: 'var(--rose-blush)',
                margin: 0,
              }}
            >
              {RELATIONSHIP_CONFIG.opening.dateRange}
            </p>
            <h1
              className="editorial-title"
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                color: 'var(--offwhite)',
                marginTop: '0.35rem',
              }}
            >
              {RELATIONSHIP_CONFIG.opening.heading}
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-handwriting)',
                fontSize: 'clamp(1.2rem, 2.2vw, 1.55rem)',
                color: 'var(--cream-warm)',
                margin: '0.25rem 0 0',
                opacity: 0.92,
              }}
            >
              {RELATIONSHIP_CONFIG.opening.subtitle}
            </p>
          </motion.div>

          {/* Animated Counter */}
          <div
            style={{
              textAlign: 'right',
              background: 'rgba(84, 24, 32, 0.72)',
              border: '1px solid rgba(244, 232, 217, 0.22)',
              padding: '0.7rem 1.15rem',
              minWidth: 160,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)',
                fontWeight: 800,
                lineHeight: 1,
                color: 'var(--offwhite)',
              }}
            >
              {String(revealedCount).padStart(3, '0')}
              <span style={{ fontSize: '0.95rem', opacity: 0.7, fontWeight: 500 }}> / 365</span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--rose-blush)',
                marginTop: 4,
              }}
            >
              Days Illuminated
            </div>
          </div>
        </div>

        {/* GitHub-Inspired Burgundy Contribution Matrix (7 Rows x 53 Weeks + Separate Anniversary Tile) */}
        <div
          style={{
            background: 'rgba(23, 19, 19, 0.42)',
            border: '1px solid rgba(244, 232, 217, 0.14)',
            padding: '1rem 1rem 0.9rem',
            overflowX: 'auto',
          }}
        >
          <div style={{ minWidth: 740 }}>
            {/* Month Labels */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `34px repeat(${calendar.weeks.length}, minmax(10px, 1fr)) 46px`,
                gap: 3,
                marginBottom: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                color: 'rgba(244, 232, 217, 0.78)',
              }}
            >
              <span />
              {calendar.weeks.map((_, colIdx) => {
                const match = calendar.monthLabels.find((m) => m.colIndex === colIdx)
                return (
                  <span key={colIdx} style={{ whiteSpace: 'nowrap' }}>
                    {match ? match.label : ''}
                  </span>
                )
              })}
              <span style={{ textAlign: 'center', color: '#f4d19b' }}>1 YR</span>
            </div>

            {/* 7-Row Weekday + 53-Column Matrix */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `34px repeat(${calendar.weeks.length}, minmax(10px, 1fr)) 46px`,
                gap: 3,
                alignItems: 'center',
              }}
            >
              {/* Weekday Labels Column */}
              <div style={{ display: 'grid', gridTemplateRows: 'repeat(7, 13px)', gap: 3 }}>
                {WEEKDAY_LABELS.map((dayLabel, r) => (
                  <span
                    key={r}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.58rem',
                      lineHeight: '13px',
                      color: 'rgba(244, 232, 217, 0.65)',
                    }}
                  >
                    {dayLabel}
                  </span>
                ))}
              </div>

              {/* 53 Week Columns */}
              {calendar.weeks.map((week, colIdx) => (
                <div
                  key={colIdx}
                  style={{ display: 'grid', gridTemplateRows: 'repeat(7, 13px)', gap: 3 }}
                >
                  {week.map((cell, rowIdx) => {
                    if (!cell) {
                      return <span key={rowIdx} style={{ width: 12, height: 12 }} aria-hidden="true" />
                    }
                    const isLit = cell.index < revealedCount
                    const isSelected = selectedDay?.isoKey === cell.isoKey
                    return (
                      <button
                        key={cell.isoKey}
                        type="button"
                        onMouseEnter={() => setSelectedDay(cell)}
                        onFocus={() => setSelectedDay(cell)}
                        onClick={() => {
                          soundEngine.playPaperClick()
                          setSelectedDay(cell)
                        }}
                        title={`${cell.label} — ${cell.note}`}
                        aria-label={`${cell.label}: ${cell.note}`}
                        style={{
                          width: 12,
                          height: 12,
                          padding: 0,
                          borderRadius: 2,
                          border: isSelected
                            ? '1.5px solid #fff8ef'
                            : cell.level === 4
                            ? '1px solid rgba(244, 232, 217, 0.35)'
                            : '1px solid rgba(23, 19, 19, 0.35)',
                          backgroundColor: isLit
                            ? SHADE_COLORS[cell.level]
                            : 'rgba(244, 232, 217, 0.08)',
                          transform: isLit ? 'scale(1)' : 'scale(0.75)',
                          transition: 'background-color 0.25s ease, transform 0.25s ease',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                        }}
                      >
                        {isLit && cell.isMilestone && (
                          <Heart
                            size={7}
                            fill={cell.level >= 3 ? '#fff8ef' : '#541820'}
                            color={cell.level >= 3 ? '#fff8ef' : '#541820'}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              ))}

              {/* Separate Anniversary Milestone Cell — 04 Dec 2026 */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingLeft: 4,
                  borderLeft: '1px dashed rgba(244, 232, 217, 0.25)',
                }}
              >
                <button
                  type="button"
                  onMouseEnter={() =>
                    setSelectedDay({
                      isoKey: '2026-12-04',
                      label: '04 Dec 2026',
                      dayNumber: '★ 1 YR',
                      note: 'Our First Anniversary Milestone — 04 December 2026 ♡',
                    })
                  }
                  onClick={() => {
                    soundEngine.playChime()
                    setSelectedDay({
                      isoKey: '2026-12-04',
                      label: '04 Dec 2026',
                      dayNumber: '★ 1 YR',
                      note: 'Our First Anniversary Milestone — 04 December 2026 ♡',
                    })
                  }}
                  aria-label="04 Dec 2026 — First Anniversary Milestone"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    border: '2px solid #f4e8d9',
                    background:
                      revealedCount >= 365
                        ? 'radial-gradient(circle at 30% 30%, #c89d54, #873b42)'
                        : 'rgba(255,248,239,0.08)',
                    color: '#fff8ef',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow:
                      revealedCount >= 365 ? '0 0 16px rgba(200, 157, 84, 0.45)' : 'none',
                    transition: 'all 0.35s ease',
                  }}
                >
                  <CalendarHeart size={16} />
                </button>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.52rem',
                    marginTop: 4,
                    color: '#f4d19b',
                    whiteSpace: 'nowrap',
                  }}
                >
                  04 DEC
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Selected Day Strip + Legend */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              marginTop: '0.85rem',
              paddingTop: '0.7rem',
              borderTop: '1px solid rgba(244, 232, 217, 0.12)',
              fontSize: '0.74rem',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--cream-warm)',
              }}
            >
              <HandDrawnHeart size={13} color="#d9a09f" />
              <span>
                <strong>{selectedDay?.label}:</strong> {selectedDay?.note}
              </span>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                color: 'rgba(244, 232, 217, 0.75)',
              }}
            >
              <span>Soft</span>
              {SHADE_COLORS.map((c, idx) => (
                <span
                  key={idx}
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: 2,
                    backgroundColor: c,
                    border: '1px solid rgba(255,248,239,0.25)',
                  }}
                />
              ))}
              <span>Deep Wine</span>
            </div>
          </div>
        </div>

        {/* Symbolic clarification */}
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.64rem',
            letterSpacing: '0.06em',
            color: 'rgba(244, 232, 217, 0.65)',
            margin: '0.65rem 0 0',
          }}
        >
          {RELATIONSHIP_CONFIG.opening.disclaimer}
        </p>

        {/* Bottom Reveal: Bitmoji + Final Message + Enter Button */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={phaseReady ? { opacity: 1, y: 0 } : { opacity: 0.2, y: 8 }}
          transition={{ duration: 0.6 }}
          style={{
            marginTop: '1.6rem',
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: 'clamp(1.2rem, 3vw, 2.2rem)',
            alignItems: 'center',
          }}
          className="opening-bottom-grid"
        >
          <BitmojiSlot size={132} theme="burgundy" compact caption="" />

          <div>
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: 'clamp(1.2rem, 2.4vw, 1.75rem)',
                fontWeight: 600,
                letterSpacing: '0.03em',
                color: 'var(--offwhite)',
                margin: 0,
              }}
            >
              {RELATIONSHIP_CONFIG.opening.headlineReveal}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: 'clamp(1.65rem, 3vw, 2.3rem)',
                color: 'var(--rose-blush)',
                margin: '0.15rem 0 1rem',
              }}
            >
              {RELATIONSHIP_CONFIG.opening.subReveal}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                onClick={handleEnter}
                className="btn-vintage btn-vintage--cream"
                style={{ fontWeight: 600 }}
              >
                {RELATIONSHIP_CONFIG.opening.enterButton}
              </button>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.1em',
                  color: 'var(--cream-warm)',
                  opacity: 0.85,
                }}
              >
                {statusNow.isAnniversaryReached
                  ? '🎉 HAPPY 1ST ANNIVERSARY — 04 DEC 2026 REACHED!'
                  : `⏳ ${statusNow.days}d ${String(statusNow.hours).padStart(2, '0')}h ${String(
                      statusNow.minutes
                    ).padStart(2, '0')}m ${String(statusNow.seconds).padStart(
                      2,
                      '0'
                    )}s until 04 Dec 2026`}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .opening-bottom-grid {
            grid-template-columns: 1fr !important;
            justify-items: center;
            text-align: center;
          }
        }
      `}</style>
    </section>
  )
}
