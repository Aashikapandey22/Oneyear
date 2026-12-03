import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, RotateCcw, Sparkles } from 'lucide-react'
import { BitmojiSlot } from '../components/BitmojiSlot'
import { ConfettiBurst, HandDrawnHeart, WaxSeal } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { getMediaById } from '../data/mediaConfig'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

export function FinalSurpriseSection({ onOpenLightbox, onReplayIntro }) {
  const [unsealed, setUnsealed] = useState(false)
  const [confettiOn, setConfettiOn] = useState(false)

  const coverPhoto = getMediaById('media-01')
  const { sealPrompt, headline, body, closingLine, footnote } =
    RELATIONSHIP_CONFIG.finalSurprise

  const handleUnseal = () => {
    soundEngine.playChime()
    setUnsealed(true)
    setConfettiOn(true)
    setTimeout(() => setConfettiOn(false), 2800)
  }

  return (
    <section
      id="final-surprise"
      className="editorial-section"
      style={{
        backgroundColor: '#241416',
        color: 'var(--offwhite)',
        position: 'relative',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <ConfettiBurst active={confettiOn} />

      {/* Soft Faded Monochrome Backdrop matching Reference 3 ("I Love You" final page) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${coverPhoto?.src || ''})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%) brightness(0.24) contrast(1.05)',
          opacity: 0.72,
          pointerEvents: 'none',
        }}
      />

      <div className="editorial-container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        {!unsealed ? (
          /* Unsealed Final Polaroid Keepsake Ritual (Reference 3 bottom-right) */
          <div style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto' }}>
            <span className="editorial-kicker" style={{ color: 'var(--rose-blush)' }}>
              <Sparkles size={13} /> The Last Page of Our Scrapbook
            </span>

            <div
              style={{
                position: 'relative',
                width: 'min(290px, 85vw)',
                margin: '2rem auto 1.6rem',
              }}
            >
              {/* Crimson Wax Seal stamped across top edge matching Reference 3 */}
              <div
                style={{
                  position: 'absolute',
                  top: -26,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 8,
                }}
              >
                <WaxSeal
                  size={64}
                  label="♡"
                  onClick={handleUnseal}
                  ariaLabel="Unseal the final surprise page"
                />
              </div>

              <motion.div
                className="polaroid-frame"
                whileHover={{ rotate: 0, scale: 1.02 }}
                onClick={handleUnseal}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleUnseal()
                  }
                }}
                style={{
                  transform: 'rotate(-2deg)',
                  paddingTop: '1.6rem',
                  position: 'relative',
                }}
              >
                <SmartMedia item={coverPhoto} aspectRatio="3 / 3.5" warm />
                <p className="polaroid-caption" style={{ fontSize: '1.3rem' }}>
                  I Love You
                </p>
                <span
                  aria-hidden="true"
                  style={{ position: 'absolute', bottom: 12, right: 14 }}
                >
                  <HandDrawnHeart size={24} color="#873b42" />
                </span>
              </motion.div>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-handwriting)',
                fontSize: '1.4rem',
                color: 'var(--cream-warm)',
                margin: '0 0 1rem',
              }}
            >
              {sealPrompt}
            </p>
            <button
              type="button"
              onClick={handleUnseal}
              className="btn-vintage btn-vintage--cream"
            >
              Unseal Final Page ♡
            </button>
          </div>
        ) : (
          /* Revealed Cinematic Finale */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'rgba(57, 18, 24, 0.9)',
              border: '1px solid rgba(244, 232, 217, 0.28)',
              padding: 'clamp(1.75rem, 4.5vw, 3.5rem)',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.55)',
              position: 'relative',
            }}
          >
            {/* Floating subtle corner hearts */}
            <motion.span
              aria-hidden="true"
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ position: 'absolute', top: 18, right: 24, pointerEvents: 'none' }}
            >
              <HandDrawnHeart size={20} color="#d9a09f" />
            </motion.span>

            <div className="finale-grid">
              {/* Left Dual Frame: Bitmoji Artwork + Original Photo */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1.25rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <BitmojiSlot size={185} theme="cream" caption="Us forever ♡" />

                  <div
                    className="polaroid-frame"
                    style={{ width: 170, transform: 'rotate(4deg)' }}
                  >
                    <SmartMedia
                      item={coverPhoto}
                      aspectRatio="3 / 3.5"
                      onOpenLightbox={onOpenLightbox}
                    />
                    <p className="polaroid-caption">04 · 12 · 26</p>
                  </div>
                </div>
              </div>

              {/* Right Typography Closing Vow */}
              <div>
                <span className="editorial-kicker" style={{ color: 'var(--rose-blush)' }}>
                  <Sparkles size={13} /> Final Chapter · Unsealed
                </span>
                <h2
                  className="editorial-title"
                  style={{
                    fontSize: 'clamp(2.2rem, 4.6vw, 3.5rem)',
                    color: 'var(--offwhite)',
                    marginTop: '0.5rem',
                  }}
                >
                  {headline}
                </h2>

                <p
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: 'clamp(1.22rem, 2.2vw, 1.55rem)',
                    fontStyle: 'italic',
                    lineHeight: 1.55,
                    color: 'var(--cream-warm)',
                    margin: '1.2rem 0',
                  }}
                >
                  “{body}”
                </p>

                <p
                  className="editorial-script"
                  style={{
                    fontSize: 'clamp(2.2rem, 4vw, 3rem)',
                    color: 'var(--rose-blush)',
                    margin: '0.5rem 0 1.6rem',
                  }}
                >
                  {closingLine}
                </p>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPaperClick()
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="btn-vintage btn-vintage--cream"
                  >
                    <ArrowUp size={14} /> Back to Cover
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playPaperClick()
                      onReplayIntro()
                    }}
                    className="btn-vintage btn-vintage--outline-cream"
                  >
                    <RotateCcw size={14} /> Replay 365 Days Intro
                  </button>
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.16em',
                    color: 'rgba(244, 232, 217, 0.65)',
                    marginTop: '2rem',
                    marginBottom: 0,
                  }}
                >
                  {footnote}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        .finale-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: clamp(2rem, 4.5vw, 3.5rem);
          align-items: center;
        }
        @media (max-width: 900px) {
          .finale-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
