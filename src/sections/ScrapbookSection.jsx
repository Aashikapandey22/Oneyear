import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { BinderClip, HandDrawnHeart, HandDrawnStar } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { getMediaById, MEDIA_ITEMS, SCRAPBOOK_CATEGORIES } from '../data/mediaConfig'
import { soundEngine } from '../utils/soundEffects'

export function ScrapbookSection({ onOpenLightbox }) {
  const [selectedCategory, setSelectedCategory] = useState('All Memories')
  const photoboothStrip = getMediaById('media-03')
  const trainSmile = getMediaById('media-08')

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All Memories') return MEDIA_ITEMS
    return MEDIA_ITEMS.filter((item) => item.categories.includes(selectedCategory))
  }, [selectedCategory])

  return (
    <section id="scrapbook" className="editorial-section bg-burgundy-paper">
      <div className="editorial-container">
        {/* Top Spread inspired by Reference 3 ("My Favorite Moment With You" + Cream Plaid Binder-Clip Collage) */}
        <div className="scrapbook-feature-spread">
          {/* Left Burgundy Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <span className="editorial-kicker" style={{ color: 'var(--rose-blush)' }}>
                <Camera size={13} /> Chapter 02 · Memory Archive
              </span>
              <h2
                className="editorial-title"
                style={{
                  fontSize: 'clamp(2.3rem, 5vw, 3.8rem)',
                  color: 'var(--offwhite)',
                }}
              >
                OUR LITTLE SCRAPBOOK.
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: 'clamp(1.7rem, 3vw, 2.3rem)',
                  color: 'var(--cream-warm)',
                  margin: '0.2rem 0 0',
                }}
              >
                My favourite moments with you
              </p>
              <p
                style={{
                  fontSize: '0.95rem',
                  color: 'rgba(244, 232, 217, 0.86)',
                  maxWidth: '48ch',
                  marginTop: '0.8rem',
                }}
              >
                Real snapshots captured across our first year together. Tap any Polaroid to inspect
                it full-screen.
              </p>
            </div>

            {/* Category Filters */}
            <div
              role="group"
              aria-label="Filter scrapbook memories by category"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
            >
              {SCRAPBOOK_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat
                const count =
                  cat === 'All Memories'
                    ? MEDIA_ITEMS.length
                    : MEDIA_ITEMS.filter((x) => x.categories.includes(cat)).length
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      soundEngine.playPaperClick()
                      setSelectedCategory(cat)
                    }}
                    style={{
                      padding: '0.45rem 0.85rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.67rem',
                      letterSpacing: '0.07em',
                      border: active
                        ? '1px solid var(--offwhite)'
                        : '1px solid rgba(244, 232, 217, 0.28)',
                      background: active ? 'var(--offwhite)' : 'rgba(23, 19, 19, 0.26)',
                      color: active ? 'var(--wine-dark)' : 'var(--cream-warm)',
                      borderRadius: 2,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {cat} ({count})
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Cream Plaid Pinboard inspired directly by Reference 3 */}
          <div
            className="bg-plaid-cream"
            style={{
              padding: 'clamp(1.25rem, 3vw, 2rem)',
              boxShadow: 'var(--shadow-paper)',
              border: '1px solid rgba(57, 18, 24, 0.25)',
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '1rem',
              alignItems: 'center',
              minHeight: 330,
            }}
          >
            <HandDrawnStar
              size={18}
              color="#873b42"
              style={{ position: 'absolute', bottom: 18, left: 16 }}
            />
            <HandDrawnHeart
              size={18}
              color="#3c587c"
              style={{ position: 'absolute', top: 18, left: 22 }}
            />

            {/* Clipped Tilted Polaroid */}
            <motion.div
              className="polaroid-frame"
              whileHover={{ rotate: -1, scale: 1.03 }}
              style={{
                maxWidth: 210,
                transform: 'rotate(-6deg)',
                position: 'relative',
                justifySelf: 'center',
              }}
            >
              <BinderClip
                style={{
                  position: 'absolute',
                  top: -22,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 6,
                }}
              />
              <SmartMedia
                item={trainSmile}
                bw
                aspectRatio="3 / 3.4"
                onOpenLightbox={(m) => onOpenLightbox(m, filteredItems)}
              />
              <p className="polaroid-caption">Tiny finger heart ♡</p>
            </motion.div>

            {/* Real 4-frame B&W Photobooth Strip */}
            <motion.div
              whileHover={{ rotate: 1, scale: 1.03 }}
              style={{
                width: 118,
                background: 'var(--offwhite)',
                padding: '0.45rem',
                boxShadow: 'var(--shadow-polaroid)',
                transform: 'rotate(5deg)',
                position: 'relative',
              }}
            >
              <span
                className="washi-tape"
                style={{ top: -10, left: '16%', transform: 'rotate(-6deg)' }}
              />
              <SmartMedia
                item={photoboothStrip}
                aspectRatio="9 / 16"
                onOpenLightbox={(m) => onOpenLightbox(m, filteredItems)}
                compact
              />
            </motion.div>
          </div>
        </div>

        {/* Asymmetrical Scrapbook Collage Grid */}
        <div className="scrapbook-collage-grid">
          {filteredItems.map((item, idx) => {
            const isWide = item.orientation === 'landscape'
            const isBw = idx % 4 === 1
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ rotate: 0, y: -4, zIndex: 8 }}
                transition={{ duration: 0.35 }}
                className={`polaroid-frame scrapbook-card ${
                  isWide ? 'scrapbook-card--wide' : ''
                }`}
                style={{
                  transform: `rotate(${item.rotation || 0}deg)`,
                  position: 'relative',
                }}
              >
                {/* Alternating masking tape & stickers */}
                {idx % 3 === 0 && (
                  <span
                    className="washi-tape"
                    style={{
                      top: -10,
                      left: '26%',
                      transform: `rotate(${idx % 2 === 0 ? -5 : 4}deg)`,
                    }}
                  />
                )}
                {idx % 3 === 1 && (
                  <span
                    className="washi-tape washi-tape--burgundy"
                    style={{ top: -9, right: '18%', transform: 'rotate(7deg)' }}
                  />
                )}

                <SmartMedia
                  item={item}
                  bw={isBw}
                  warm={!isBw}
                  aspectRatio={isWide ? '4 / 3' : item.isPhotoboothStrip ? '9 / 14' : '3 / 3.7'}
                  onOpenLightbox={(m) => onOpenLightbox(m, filteredItems)}
                />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '0.5rem',
                    marginTop: '0.55rem',
                  }}
                >
                  <p
                    className="polaroid-caption"
                    style={{ textAlign: 'left', margin: 0, fontSize: '1.08rem' }}
                  >
                    {item.caption}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.58rem',
                    letterSpacing: '0.1em',
                    color: 'var(--crimson-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  <span>#{String(item.displayOrder).padStart(2, '0')}</span>
                  <span>{item.dateLabel || 'date to be added'}</span>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      <style>{`
        .scrapbook-feature-spread {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: clamp(1.75rem, 4vw, 3.2rem);
          align-items: center;
          margin-bottom: clamp(2.5rem, 5vw, 4rem);
        }
        .scrapbook-collage-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
          gap: clamp(1.4rem, 3vw, 2.2rem);
          align-items: start;
        }
        .scrapbook-card--wide {
          grid-column: span 1;
        }
        @media (min-width: 820px) {
          .scrapbook-card--wide {
            grid-column: span 2;
          }
        }
        @media (max-width: 900px) {
          .scrapbook-feature-spread {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
