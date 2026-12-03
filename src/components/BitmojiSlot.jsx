import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CHARACTER_ASSETS } from '../data/mediaConfig'
import { HandDrawnHeart } from './ScrapbookDetails'

/**
 * Displays the official Couple Bitmoji (`public/images/our-bitmoji.webp`)
 * when placed in `public/images/`, preserving proportions (`object-fit: contain`)
 * with floating animation, surrounding tiny hearts, and zero face/body cropping.
 *
 * When `our-bitmoji.webp` is not yet supplied, displays a refined antique
 * editorial cameo frame (without issuing any 404 request or fake cartoon).
 */
export function BitmojiSlot({
  size = 190,
  theme = 'cream',
  caption = 'Our Little Bitmoji',
  className = '',
  compact = false,
}) {
  const [loadFailed, setLoadFailed] = useState(false)
  const hasRealAsset = CHARACTER_ASSETS.bitmoji.exists && !loadFailed

  const isDark = theme === 'burgundy' || theme === 'dark'

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Tiny floating decorative hearts around the illustration */}
      <motion.span
        aria-hidden="true"
        animate={{ y: [-3, 3, -3], rotate: [-8, 8, -8] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: -8, left: -10, zIndex: 3, pointerEvents: 'none' }}
      >
        <HandDrawnHeart size={15} color={isDark ? '#d9a09f' : '#873b42'} />
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ y: [3, -4, 3], rotate: [8, -6, 8] }}
        transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: 14, right: -12, zIndex: 3, pointerEvents: 'none' }}
      >
        <HandDrawnHeart size={12} color={isDark ? '#f4e8d9' : '#b66a69'} />
      </motion.span>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: size,
          height: size,
          padding: hasRealAsset ? 0 : compact ? 8 : 12,
          background: hasRealAsset
            ? 'transparent'
            : isDark
            ? 'rgba(255, 248, 239, 0.08)'
            : 'var(--offwhite)',
          border: hasRealAsset
            ? 'none'
            : isDark
            ? '1px dashed rgba(244, 232, 217, 0.38)'
            : '1px solid rgba(84, 24, 32, 0.18)',
          borderRadius: hasRealAsset ? 0 : 4,
          boxShadow: hasRealAsset || isDark ? 'none' : 'var(--shadow-polaroid)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {hasRealAsset ? (
          <img
            src={CHARACTER_ASSETS.bitmoji.src}
            alt={CHARACTER_ASSETS.bitmoji.alt}
            onError={() => setLoadFailed(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              background: 'transparent',
              filter: 'drop-shadow(0 10px 18px rgba(23, 19, 19, 0.34))',
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: compact ? '0.4rem' : '0.85rem',
              background: isDark ? 'rgba(57, 18, 24, 0.65)' : 'var(--cream-warm)',
              border: `1px solid ${
                isDark ? 'rgba(244, 232, 217, 0.2)' : 'rgba(84, 24, 32, 0.14)'
              }`,
              color: isDark ? 'var(--cream-warm)' : 'var(--burgundy-deep)',
            }}
          >
            <HandDrawnHeart size={compact ? 18 : 26} color={isDark ? '#d9a09f' : '#873b42'} />
            <span
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: compact ? '1.15rem' : '1.45rem',
                marginTop: 4,
                lineHeight: 1.05,
              }}
            >
              Our Bitmoji
            </span>
            {!compact && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6rem',
                  letterSpacing: '0.08em',
                  marginTop: 6,
                  opacity: 0.78,
                  lineHeight: 1.35,
                }}
              >
                Reserved slot:
                <br />
                public/images/our-bitmoji.webp
              </span>
            )}
          </div>
        )}
      </motion.div>

      {caption && !compact && (
        <span
          style={{
            marginTop: 8,
            fontFamily: 'var(--font-handwriting)',
            fontSize: '0.98rem',
            color: isDark ? 'var(--cream-warm)' : 'var(--ink-brown)',
            opacity: 0.9,
          }}
        >
          {caption}
        </span>
      )}
    </motion.div>
  )
}
