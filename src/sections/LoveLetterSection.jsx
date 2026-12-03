import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MailOpen } from 'lucide-react'
import { HandDrawnHeart, WaxSeal } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

const LETTER_COUPLE_PHOTO = {
  id: 'letter-couple',
  displayOrder: 1,
  filename: 'letter-couple.jpg',
  mediaType: 'image',
  orientation: 'portrait',
  src: '/images/letter-couple.jpg',
  caption: 'Still my favourite smile in the whole world ♡',
  dateLabel: 'date to be added',
}

export function LoveLetterSection({ onOpenLightbox }) {
  const [isOpen, setIsOpen] = useState(false)
  const portraitPhoto = LETTER_COUPLE_PHOTO
  const { heading, salutation, paragraphs, signOff, signature, postscript } =
    RELATIONSHIP_CONFIG.loveLetter

  const toggleEnvelope = () => {
    soundEngine.playPaperClick()
    if (!isOpen) soundEngine.playChime()
    setIsOpen((prev) => !prev)
  }

  return (
    <section id="love-letter" className="editorial-section bg-plaid-burgundy">
      <div className="editorial-container">
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
          <span className="editorial-kicker" style={{ color: 'var(--cream-warm)' }}>
            {isOpen ? <MailOpen size={13} /> : <Mail size={13} />} Chapter 04 · Sealed With Wax
          </span>
          <h2
            className="editorial-title"
            style={{
              fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)',
              color: 'var(--offwhite)',
            }}
          >
            {heading}
          </h2>
        </div>

        {/* Two-page spread inspired by Reference 3 ("A Letter to You" Plaid + B&W Portrait with Tiny Crimson Hearts) */}
        <div className="letter-spread-grid">
          {/* LEFT: Interactive Wax-Sealed Envelope + Sliding Stationery Letter */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              minHeight: 420,
            }}
          >
            {/* Floating subtle hearts when open */}
            <AnimatePresence>
              {isOpen && (
                <>
                  {[
                    { top: -18, left: '12%', delay: 0.1 },
                    { top: 10, right: '8%', delay: 0.25 },
                    { bottom: 18, left: '6%', delay: 0.4 },
                  ].map((pos, i) => (
                    <motion.span
                      key={i}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 12, scale: 0.7 }}
                      animate={{ opacity: 0.9, y: [-2, -10, -2], scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{
                        delay: pos.delay,
                        y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                      }}
                      style={{
                        position: 'absolute',
                        ...pos,
                        pointerEvents: 'none',
                        zIndex: 8,
                      }}
                    >
                      <HandDrawnHeart size={18} color="#f4e8d9" />
                    </motion.span>
                  ))}
                </>
              )}
            </AnimatePresence>

            {/* Closed Envelope OR Open Envelope with Letter Emerging */}
            {!isOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                onClick={toggleEnvelope}
                role="button"
                tabIndex={0}
                aria-label="Open wax-sealed love letter"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleEnvelope()
                  }
                }}
                style={{
                  width: 'min(450px, 100%)',
                  aspectRatio: '1.48 / 1',
                  background:
                    'linear-gradient(160deg, #f4e8d9 0%, #e7d3ba 100%)',
                  border: '1px solid rgba(57, 18, 24, 0.25)',
                  boxShadow: 'var(--shadow-paper)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  padding: '1.5rem',
                  overflow: 'hidden',
                }}
              >
                {/* Envelope Top Triangular Flap */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '58%',
                    background:
                      'linear-gradient(180deg, #fff8ef 0%, #ebd9c2 100%)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    borderBottom: '1px solid rgba(84, 24, 32, 0.16)',
                    boxShadow: '0 6px 14px rgba(23, 19, 19, 0.14)',
                  }}
                />

                {/* Wax Seal at Tip of Flap */}
                <div style={{ position: 'relative', zIndex: 3, marginBottom: '1.1rem' }}>
                  <WaxSeal size={62} label="♡" />
                </div>

                <span
                  style={{
                    fontFamily: 'var(--font-script)',
                    fontSize: '1.85rem',
                    color: 'var(--burgundy-deep)',
                  }}
                >
                  A Letter to You
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--crimson-muted)',
                    marginTop: 4,
                  }}
                >
                  Click the wax seal to open
                </span>
              </motion.div>
            ) : (
              <div
                style={{
                  width: 'min(540px, 100%)',
                  position: 'relative',
                  paddingTop: '1.2rem',
                }}
              >
                {/* Open Burgundy-Lined Envelope Flap Behind Stationery */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 0.4, opacity: 0.4 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    width: '86%',
                    height: 62,
                    margin: '0 auto -22px',
                    background: 'linear-gradient(180deg, #681f29 0%, #4a121a 100%)',
                    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                    borderTop: '1px solid rgba(244, 232, 217, 0.3)',
                    transformOrigin: 'bottom center',
                  }}
                />

                <motion.article
                  initial={{ opacity: 0, y: 55 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-cream-paper"
                  style={{
                    width: '100%',
                    padding: 'clamp(1.6rem, 4vw, 2.75rem)',
                    boxShadow: 'var(--shadow-paper)',
                    border: '1px solid rgba(57, 18, 24, 0.2)',
                    position: 'relative',
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem',
                      borderBottom: '1px solid rgba(84, 24, 32, 0.15)',
                      paddingBottom: '0.65rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        letterSpacing: '0.16em',
                        color: 'var(--crimson-muted)',
                        textTransform: 'uppercase',
                      }}
                    >
                      04 December 2026
                    </span>
                    <button
                      type="button"
                      onClick={toggleEnvelope}
                      className="btn-vintage btn-vintage--outline-burgundy"
                      style={{ padding: '0.35rem 0.75rem', fontSize: '0.64rem' }}
                    >
                      Fold & Re-seal
                    </button>
                  </div>

                  <p
                    style={{
                      fontFamily: 'var(--font-script)',
                      fontSize: '2.1rem',
                      color: 'var(--burgundy-deep)',
                      margin: '0 0 0.9rem',
                    }}
                  >
                    {salutation}
                  </p>

                  {paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        fontFamily: 'var(--font-handwriting)',
                        fontSize: '1.35rem',
                        lineHeight: 1.5,
                        color: 'var(--ink-brown)',
                        margin: '0 0 1rem',
                      }}
                    >
                      {p}
                    </p>
                  ))}

                  <div style={{ marginTop: '1.35rem' }}>
                    <p
                      style={{
                        fontFamily: 'var(--font-handwriting)',
                        fontSize: '1.3rem',
                        color: 'var(--crimson-muted)',
                        margin: 0,
                      }}
                    >
                      {signOff}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '2.15rem',
                        color: 'var(--burgundy-deep)',
                        margin: '0.1rem 0 0.5rem',
                      }}
                    >
                      {signature}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.06em',
                        color: 'var(--crimson-muted)',
                        margin: 0,
                      }}
                    >
                      {postscript}
                    </p>
                  </div>
                </motion.article>

                {/* Open Envelope Pocket Bottom Lip */}
                <div
                  aria-hidden="true"
                  style={{
                    width: '92%',
                    height: 18,
                    margin: '-4px auto 0',
                    background: 'linear-gradient(180deg, #e7d3ba 0%, #d4ba99 100%)',
                    border: '1px solid rgba(57, 18, 24, 0.25)',
                    borderTop: 'none',
                    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.35)',
                  }}
                />
              </div>
            )}
          </div>

          {/* RIGHT: B&W Couple Portrait Spread dotted with Tiny Crimson Hearts (Reference 3) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'relative',
              background: 'var(--offwhite)',
              padding: '0.85rem',
              boxShadow: 'var(--shadow-paper)',
              maxWidth: 420,
              width: '100%',
              justifySelf: 'center',
            }}
          >
            {/* Tiny red heart stickers scattered across portrait matching Reference 3 */}
            <HandDrawnHeart
              size={14}
              color="#9a212b"
              style={{ position: 'absolute', top: 28, left: 26, zIndex: 4, pointerEvents: 'none' }}
            />
            <HandDrawnHeart
              size={12}
              color="#9a212b"
              style={{ position: 'absolute', top: 72, right: 32, zIndex: 4, pointerEvents: 'none' }}
            />
            <HandDrawnHeart
              size={15}
              color="#9a212b"
              style={{ position: 'absolute', bottom: 48, left: 32, zIndex: 4, pointerEvents: 'none' }}
            />
            <HandDrawnHeart
              size={13}
              color="#9a212b"
              style={{ position: 'absolute', bottom: 38, right: 26, zIndex: 4, pointerEvents: 'none' }}
            />

            <SmartMedia
              item={portraitPhoto}
              bw
              aspectRatio="3 / 3.8"
              imgStyle={{ objectFit: 'cover', objectPosition: 'center 22%' }}
              onOpenLightbox={(m) => onOpenLightbox?.(m, [LETTER_COUPLE_PHOTO])}
            />
            <p className="polaroid-caption" style={{ marginTop: '0.75rem' }}>
              Still my favourite smile in the whole world ♡
            </p>
          </motion.div>
        </div>
      </div>

      <style>{`
        .letter-spread-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
          gap: clamp(1.8rem, 4vw, 3.2rem);
          align-items: center;
        }
        @media (max-width: 900px) {
          .letter-spread-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
