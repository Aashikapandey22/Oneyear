import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Camera,
  CloudRain,
  Coffee,
  Crown,
  Dices,
  Film,
  Gift,
  Heart,
  Mail,
  Moon,
  Music,
  Plane,
  RotateCcw,
  Smile,
  Sparkles,
} from 'lucide-react'
import { BitmojiSlot } from '../components/BitmojiSlot'
import { ConfettiBurst } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { CHARACTER_ASSETS, getMediaById } from '../data/mediaConfig'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

const SPACE_ICONS = {
  heart: Heart,
  coffee: Coffee,
  smile: Smile,
  moon: Moon,
  film: Film,
  cloudRain: CloudRain,
  cup: Coffee,
  plane: Plane,
  crown: Crown,
  kiss: Heart,
  camera: Camera,
  gift: Gift,
  hug: Heart,
  mail: Mail,
  hands: Heart,
  music: Music,
}

// Coordinates (row, col) on a 5x5 perimeter grid for 16 clockwise spaces
const PERIMETER_COORDS = [
  [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], // 0..4 top row
  [2, 5], [3, 5], [4, 5],                 // 5..7 right col
  [5, 5], [5, 4], [5, 3], [5, 2], [5, 1], // 8..12 bottom row
  [4, 1], [3, 1], [2, 1],                 // 13..15 left col
]

export function BoardGameSection({ onOpenLightbox }) {
  const spaces = RELATIONSHIP_CONFIG.boardGame.spaces
  const [tokenPos, setTokenPos] = useState(0)
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [collected, setCollected] = useState(() => new Set([0]))
  const [lastRoll, setLastRoll] = useState(null)
  const [isRolling, setIsRolling] = useState(false)
  const [celebrate, setCelebrate] = useState(false)

  // Center photo accents matching Reference 4's inlaid board photos
  const photoLeft = getMediaById('media-06')
  const photoRight = getMediaById('media-09')

  const activeSpace = spaces[selectedIdx]
  const allCollected = collected.size === spaces.length

  const rollDice = () => {
    if (isRolling) return
    soundEngine.playPaperClick()
    setIsRolling(true)
    const steps = Math.floor(Math.random() * 5) + 1 // 1..5 steps
    setTimeout(() => {
      setLastRoll(steps)
      const next = (tokenPos + steps) % spaces.length
      setTokenPos(next)
      setSelectedIdx(next)
      setIsRolling(false)
      soundEngine.playChime()
    }, 340)
  }

  const collectStamp = (idx) => {
    soundEngine.playChime()
    setCollected((prev) => {
      const next = new Set(prev)
      next.add(idx)
      if (next.size === spaces.length && prev.size < spaces.length) {
        setCelebrate(true)
        setTimeout(() => setCelebrate(false), 2600)
      }
      return next
    })
  }

  const resetBoard = () => {
    soundEngine.playPaperClick()
    setTokenPos(0)
    setSelectedIdx(0)
    setCollected(new Set([0]))
    setLastRoll(null)
  }

  const getTileBg = (colorKey, isCurrent) => {
    if (isCurrent) return '#c89d54'
    if (colorKey === 'burgundy') return 'var(--burgundy-deep)'
    if (colorKey === 'blue') return 'var(--slate-blue)'
    return 'var(--cream-warm)'
  }

  const getTileText = (colorKey, isCurrent) => {
    if (isCurrent || colorKey === 'cream') return 'var(--wine-dark)'
    return 'var(--offwhite)'
  }

  return (
    <section id="board-game" className="editorial-section bg-cream-paper torn-edge-top">
      <ConfettiBurst active={celebrate} />

      <div className="editorial-container">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div>
            <span className="editorial-kicker" style={{ color: 'var(--crimson-muted)' }}>
              <Dices size={14} /> Chapter 08 · Relationship Board Game
            </span>
            <h2
              className="editorial-title"
              style={{
                fontSize: 'clamp(2.2rem, 4.8vw, 3.6rem)',
                color: 'var(--burgundy-deep)',
              }}
            >
              MONOPOLY OF LOVE
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-handwriting)',
                fontSize: '1.35rem',
                color: 'var(--ink-brown)',
                margin: '0.2rem 0 0',
              }}
            >
              {RELATIONSHIP_CONFIG.boardGame.centerCaption}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
                color: 'var(--burgundy-deep)',
                background: 'var(--cream-warm)',
                padding: '0.45rem 0.8rem',
                border: '1px solid rgba(84, 24, 32, 0.25)',
              }}
            >
              {collected.size} / {spaces.length} STAMPS · {collected.size * 20} LOVE PTS
            </span>
            <button
              type="button"
              onClick={resetBoard}
              className="btn-vintage btn-vintage--outline-burgundy"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.65rem' }}
            >
              <RotateCcw size={13} /> Reset Board
            </button>
          </div>
        </div>

        {/* Playable Board Layout + Active Memory Card Panel */}
        <div className="boardgame-layout">
          {/* 5x5 Perimeter Board matching Reference 4 (Burgundy + Slate Blue + Cream Center) */}
          <div className="love-board-grid" role="region" aria-label="Monopoly of Love board">
            {spaces.map((space, idx) => {
              const [row, col] = PERIMETER_COORDS[idx]
              const Icon = SPACE_ICONS[space.icon] || Heart
              const hasToken = tokenPos === idx
              const isSelected = selectedIdx === idx
              const isCollected = collected.has(idx)

              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playPaperClick()
                    setSelectedIdx(idx)
                  }}
                  style={{
                    gridRow: row,
                    gridColumn: col,
                    background: getTileBg(space.color, isSelected),
                    color: getTileText(space.color, isSelected),
                    border: isSelected
                      ? '2px solid #171313'
                      : '1px solid rgba(255, 248, 239, 0.72)',
                    padding: '0.45rem 0.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'center',
                    position: 'relative',
                    minHeight: 82,
                    transition: 'transform 0.15s ease',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.5rem',
                      letterSpacing: '0.08em',
                      opacity: 0.78,
                    }}
                  >
                    {isCollected ? '✓ ' : ''}
                    {space.tag}
                  </span>

                  <Icon size={16} strokeWidth={1.8} />

                  <span
                    className="love-board-tile-title"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'clamp(0.5rem, 1.45vw, 0.63rem)',
                      fontWeight: 700,
                      lineHeight: 1.15,
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {space.title}
                  </span>

                  {/* Moving Couple Player Token */}
                  {hasToken && (
                    <motion.span
                      layoutId="board-player-token"
                      style={{
                        position: 'absolute',
                        top: -8,
                        right: -6,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'var(--offwhite)',
                        border: '2px solid var(--wine-dark)',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        zIndex: 6,
                      }}
                    >
                      {CHARACTER_ASSETS.cursor.exists ? (
                        <img
                          src={CHARACTER_ASSETS.cursor.src}
                          alt="Player token"
                          style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                        />
                      ) : (
                        <Heart size={13} fill="#873b42" color="#873b42" />
                      )}
                    </motion.span>
                  )}
                </button>
              )
            })}

            {/* Center Arena (rows 2..4, cols 2..4) inspired by Reference 4 */}
            <div className="love-board-center">
              <div
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontWeight: 700,
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.95rem)',
                  letterSpacing: '0.08em',
                  color: 'var(--burgundy-deep)',
                  textAlign: 'center',
                  lineHeight: 1,
                }}
              >
                MONOPOLY
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: 'clamp(1.1rem, 2vw, 1.55rem)',
                  color: 'var(--slate-blue)',
                  marginTop: 2,
                }}
              >
                Love of {RELATIONSHIP_CONFIG.couple.partnerOneName} &{' '}
                {RELATIONSHIP_CONFIG.couple.partnerTwoName}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  margin: '0.5rem 0',
                }}
              >
                <div style={{ width: 54 }} className="board-mini-photo">
                  <SmartMedia item={photoLeft} aspectRatio="1 / 1" onOpenLightbox={onOpenLightbox} compact />
                </div>
                <BitmojiSlot size={84} theme="cream" compact caption="" />
                <div style={{ width: 54 }} className="board-mini-photo">
                  <SmartMedia item={photoRight} aspectRatio="1 / 1" onOpenLightbox={onOpenLightbox} compact />
                </div>
              </div>

              <button
                type="button"
                onClick={rollDice}
                disabled={isRolling}
                className="btn-vintage btn-vintage--burgundy"
                style={{ padding: '0.55rem 1.1rem', fontSize: '0.68rem' }}
              >
                <Dices size={14} /> {isRolling ? 'Rolling...' : lastRoll ? `Roll Again (${lastRoll})` : 'Roll Dice'}
              </button>
            </div>
          </div>

          {/* Right Panel: Active Space Prompt Card & Completion Status */}
          <aside
            style={{
              background: 'var(--burgundy-deep)',
              color: 'var(--offwhite)',
              padding: 'clamp(1.35rem, 3vw, 2rem)',
              boxShadow: 'var(--shadow-paper)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.16em',
                  color: 'var(--rose-blush)',
                  textTransform: 'uppercase',
                }}
              >
                Space #{selectedIdx + 1} · {activeSpace.tag}
                {tokenPos === selectedIdx ? ' · Token Here' : ''}
              </span>

              <h3
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: 'clamp(1.7rem, 3vw, 2.3rem)',
                  margin: '0.35rem 0 0.75rem',
                  lineHeight: 1.1,
                }}
              >
                {activeSpace.title}
              </h3>

              <div
                style={{
                  background: 'rgba(255, 248, 239, 0.08)',
                  border: '1px solid rgba(244, 232, 217, 0.2)',
                  padding: '1rem',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: '1.38rem',
                    lineHeight: 1.38,
                    color: 'var(--cream-warm)',
                    margin: 0,
                  }}
                >
                  {activeSpace.prompt}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <button
                type="button"
                onClick={() => collectStamp(selectedIdx)}
                disabled={collected.has(selectedIdx)}
                className="btn-vintage btn-vintage--cream"
                style={{ opacity: collected.has(selectedIdx) ? 0.75 : 1 }}
              >
                {collected.has(selectedIdx) ? '✓ Stamp Collected (+20 ♡)' : 'Collect Memory Stamp ♡'}
              </button>

              {allCollected && (
                <div
                  style={{
                    background: 'var(--cream-warm)',
                    color: 'var(--wine-dark)',
                    padding: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    fontFamily: 'var(--font-editorial)',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                  }}
                >
                  <Sparkles size={18} color="#873b42" />
                  Board Complete! All 16 memories stamped ♡
                </div>
              )}

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  opacity: 0.76,
                  margin: 0,
                }}
              >
                Tip: Roll the dice to travel clockwise, or click any space directly to unlock its
                prompt.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .boardgame-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
          gap: clamp(1.5rem, 3.5vw, 2.5rem);
          align-items: stretch;
        }
        .love-board-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          grid-template-rows: repeat(5, minmax(82px, auto));
          gap: 3px;
          background: var(--offwhite);
          padding: 8px;
          box-shadow: var(--shadow-paper);
          border: 1px solid rgba(57, 18, 24, 0.25);
        }
        .love-board-center {
          grid-row: 2 / 5;
          grid-column: 2 / 5;
          background: var(--offwhite);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0.9rem 0.6rem;
        }
        @media (max-width: 960px) {
          .boardgame-layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .board-mini-photo {
            display: none;
          }
          .love-board-grid {
            grid-template-rows: repeat(5, minmax(66px, auto));
          }
        }
      `}</style>
    </section>
  )
}
