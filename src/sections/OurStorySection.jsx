import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { HandDrawnHeart, HandDrawnStar } from '../components/ScrapbookDetails'
import { SmartMedia } from '../components/SmartMedia'
import { getMediaById } from '../data/mediaConfig'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

export function OurStorySection({ onOpenLightbox }) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0)
  const storyPhotoA = getMediaById('media-02') // Beach night looking at each other
  const storyPhotoB = getMediaById('media-05') // Evening candid laughter

  const chapters = RELATIONSHIP_CONFIG.story.chapters
  const activeChapter = chapters[activeChapterIdx]

  return (
    <section id="our-story" className="editorial-section bg-cream-paper torn-edge-top">
      <div className="editorial-container">
        {/* Editorial Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            borderBottom: '1px solid rgba(84, 24, 32, 0.2)',
            paddingBottom: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <span className="editorial-kicker" style={{ color: 'var(--crimson-muted)' }}>
              <BookOpen size={13} /> Chapter 01 · The Editorial Feature
            </span>
            <h2
              className="editorial-title"
              style={{
                fontSize: 'clamp(2.4rem, 5.4vw, 4.1rem)',
                color: 'var(--burgundy-deep)',
              }}
            >
              {RELATIONSHIP_CONFIG.story.heading}
            </h2>
          </div>

          <span
            className="editorial-script"
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
              color: 'var(--crimson-muted)',
            }}
          >
            Best Couple Edition
          </span>
        </div>

        {/* Spread 1: Reference 4 ("OUR LOVE STORY" — Her Story / His Story in deep burgundy) */}
        <div className="story-magazine-spread">
          {/* Left Burgundy Spread (Her Story & His Story) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="bg-burgundy-paper"
            style={{
              padding: 'clamp(1.5rem, 3.5vw, 2.6rem)',
              boxShadow: 'var(--shadow-paper)',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.4rem',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: 'clamp(1.55rem, 2.8vw, 2.2rem)',
                  letterSpacing: '0.06em',
                  margin: 0,
                }}
              >
                OUR LOVE STORY
              </h3>
              <HandDrawnHeart size={20} color="#d9a09f" />
            </div>

            {/* Her Story with left inset Polaroid */}
            <div className="story-perspective-block">
              <div
                className="polaroid-frame"
                style={{
                  width: 132,
                  padding: '0.4rem 0.4rem 1.25rem',
                  transform: 'rotate(-4deg)',
                  flexShrink: 0,
                }}
              >
                <SmartMedia
                  item={storyPhotoA}
                  bw
                  aspectRatio="3 / 3.6"
                  onOpenLightbox={onOpenLightbox}
                  compact
                />
              </div>
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '1.25rem',
                    fontStyle: 'italic',
                    color: 'var(--rose-blush)',
                    margin: '0 0 0.45rem',
                  }}
                >
                  {RELATIONSHIP_CONFIG.story.herLabel}
                </h4>
                <p
                  style={{
                    fontSize: '0.93rem',
                    lineHeight: 1.65,
                    color: 'var(--cream-warm)',
                    margin: 0,
                  }}
                >
                  {RELATIONSHIP_CONFIG.story.herStory}
                </p>
              </div>
            </div>

            <hr
              style={{
                border: 'none',
                borderTop: '1px dashed rgba(244, 232, 217, 0.24)',
                margin: '1.5rem 0',
              }}
            />

            {/* His Story with right inset Polaroid */}
            <div className="story-perspective-block story-perspective-block--reverse">
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '1.25rem',
                    fontStyle: 'italic',
                    color: 'var(--rose-blush)',
                    margin: '0 0 0.45rem',
                  }}
                >
                  {RELATIONSHIP_CONFIG.story.hisLabel}
                </h4>
                <p
                  style={{
                    fontSize: '0.93rem',
                    lineHeight: 1.65,
                    color: 'var(--cream-warm)',
                    margin: 0,
                  }}
                >
                  {RELATIONSHIP_CONFIG.story.hisStory}
                </p>
              </div>
              <div
                className="polaroid-frame"
                style={{
                  width: 132,
                  padding: '0.4rem 0.4rem 1.25rem',
                  transform: 'rotate(5deg)',
                  flexShrink: 0,
                }}
              >
                <SmartMedia
                  item={storyPhotoB}
                  bw
                  aspectRatio="3 / 3.6"
                  onOpenLightbox={onOpenLightbox}
                  compact
                />
              </div>
            </div>
          </motion.div>

          {/* Right Paper Archive: 6 Editable Relationship Chapters */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            style={{
              background: 'var(--cream-warm)',
              border: '1px solid rgba(84, 24, 32, 0.22)',
              padding: 'clamp(1.5rem, 3.2vw, 2.4rem)',
              boxShadow: 'var(--shadow-paper)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            <span
              className="washi-tape washi-tape--burgundy"
              style={{ top: -11, right: '18%', transform: 'rotate(5deg)' }}
            />

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.16em',
                    color: 'var(--crimson-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  Five Chapters of Year One
                </span>
                <HandDrawnStar size={16} color="#873b42" />
              </div>

              {/* Chapter Tab Selector */}
              <div
                role="tablist"
                aria-label="Story chapters"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '0.45rem',
                  marginBottom: '1.5rem',
                }}
              >
                {chapters.map((ch, idx) => {
                  const selected = idx === activeChapterIdx
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        soundEngine.playPaperClick()
                        setActiveChapterIdx(idx)
                      }}
                      style={{
                        textAlign: 'left',
                        padding: '0.55rem 0.7rem',
                        border: selected
                          ? '1px solid var(--burgundy-deep)'
                          : '1px solid rgba(84, 24, 32, 0.18)',
                        background: selected ? 'var(--burgundy-deep)' : 'var(--offwhite)',
                        color: selected ? 'var(--offwhite)' : 'var(--ink-brown)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.04em',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span style={{ opacity: 0.65, marginRight: 6 }}>
                        0{idx + 1}
                      </span>
                      {ch.title}
                    </button>
                  )
                })}
              </div>

              {/* Active Chapter Editorial Reading Card */}
              <motion.article
                key={activeChapter.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  background: 'var(--offwhite)',
                  border: '1px solid rgba(84, 24, 32, 0.14)',
                  padding: 'clamp(1.25rem, 2.5vw, 1.85rem)',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.14em',
                    color: 'var(--crimson-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  Chapter 0{activeChapterIdx + 1}
                  {activeChapter.dateNote ? ` · ${activeChapter.dateNote}` : ''}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
                    color: 'var(--burgundy-deep)',
                    margin: '0.25rem 0 0.7rem',
                    lineHeight: 1.1,
                  }}
                >
                  {activeChapter.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.98rem',
                    lineHeight: 1.72,
                    color: 'var(--ink-brown)',
                    margin: 0,
                  }}
                >
                  {activeChapter.body}
                </p>
              </motion.article>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .story-magazine-spread {
          display: grid;
          grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
          gap: clamp(1.5rem, 3.5vw, 2.8rem);
          align-items: stretch;
        }
        .story-perspective-block {
          display: flex;
          gap: 1.2rem;
          align-items: flex-start;
        }
        @media (max-width: 900px) {
          .story-magazine-spread {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 520px) {
          .story-perspective-block,
          .story-perspective-block--reverse {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  )
}
