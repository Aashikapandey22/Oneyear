import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { VideoMemoryPlayer } from './VideoMemoryPlayer'

export function LightboxModal({ item, items = [], onClose, onNavigate }) {
  useEffect(() => {
    if (!item) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && onNavigate && items.length > 1) {
        const idx = items.findIndex((x) => x.id === item.id)
        const next = items[(idx + 1) % items.length]
        onNavigate(next)
      }
      if (e.key === 'ArrowLeft' && onNavigate && items.length > 1) {
        const idx = items.findIndex((x) => x.id === item.id)
        const prev = items[(idx - 1 + items.length) % items.length]
        onNavigate(prev)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [item, items, onClose, onNavigate])

  if (!item) return null

  const currentIdx = items.findIndex((x) => x.id === item.id)
  const isVideo = item.mediaType === 'video'

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={item.caption || 'Memory lightbox'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 8800,
          background: 'rgba(23, 19, 19, 0.9)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.25rem',
        }}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'relative',
            maxWidth: 'min(820px, 94vw)',
            width: '100%',
            background: 'var(--offwhite)',
            color: 'var(--charcoal)',
            padding: '1rem 1rem 1.4rem',
            boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
            borderRadius: 2,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close expanded view"
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              zIndex: 4,
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid rgba(23,19,19,0.2)',
              background: 'var(--offwhite)',
              color: 'var(--charcoal)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>

          <div
            style={{
              background: '#1c1213',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              maxHeight: '68vh',
              overflow: 'hidden',
            }}
          >
            {isVideo ? (
              <div style={{ width: '100%' }}>
                <VideoMemoryPlayer src={item.src} poster={item.poster} title={item.caption} />
              </div>
            ) : (
              <img
                src={item.fallbackImageSrc || item.src}
                alt={item.caption}
                style={{
                  maxHeight: '66vh',
                  width: 'auto',
                  maxWidth: '100%',
                  objectFit: 'contain',
                }}
              />
            )}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginTop: '0.9rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-handwriting)',
                  fontSize: '1.35rem',
                  margin: 0,
                  color: 'var(--wine-dark)',
                }}
              >
                {item.caption}
              </p>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  color: 'var(--crimson-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Memory {String(item.displayOrder).padStart(2, '0')} · {item.dateLabel || 'date to be added'}
              </span>
            </div>

            {items.length > 1 && onNavigate && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  aria-label="Previous memory"
                  onClick={() =>
                    onNavigate(items[(currentIdx - 1 + items.length) % items.length])
                  }
                  className="btn-vintage btn-vintage--outline-burgundy"
                  style={{ padding: '0.45rem 0.7rem' }}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label="Next memory"
                  onClick={() => onNavigate(items[(currentIdx + 1) % items.length])}
                  className="btn-vintage btn-vintage--outline-burgundy"
                  style={{ padding: '0.45rem 0.7rem' }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
