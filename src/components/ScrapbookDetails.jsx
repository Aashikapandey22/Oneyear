import React from 'react'
import { motion } from 'framer-motion'

export function WaxSeal({ size = 54, label = '♡', className = '', onClick, ariaLabel }) {
  const Component = onClick ? 'button' : 'span'
  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={ariaLabel}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50% 47% 52% 48% / 48% 53% 47% 52%',
        background:
          'radial-gradient(circle at 32% 28%, #a6434b 0%, #7d222b 48%, #4d1016 100%)',
        boxShadow: 'var(--shadow-seal)',
        border: '2px solid rgba(57, 18, 24, 0.55)',
        color: '#f4e8d9',
        fontFamily: 'var(--font-editorial)',
        fontWeight: 700,
        fontSize: Math.max(14, Math.round(size * 0.36)),
        position: 'relative',
        padding: 0,
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '74%',
          height: '74%',
          borderRadius: '50%',
          border: '1px solid rgba(255, 248, 239, 0.35)',
          boxShadow: 'inset 0 1px 3px rgba(23, 19, 19, 0.45)',
        }}
      >
        {label}
      </span>
    </Component>
  )
}

export function BinderClip({ className = '', style = {} }) {
  return (
    <svg
      width="44"
      height="42"
      viewBox="0 0 44 42"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {/* Wire handles */}
      <path
        d="M15 16 C12 6, 17 2, 22 2 C27 2, 32 6, 29 16"
        stroke="#c9cfd6"
        strokeWidth="2.1"
        fill="none"
      />
      <path
        d="M18 16 C16 8, 19 5, 22 5 C25 5, 28 8, 26 16"
        stroke="#8d99a6"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Metal body matching blue-charcoal clip in Reference 3 */}
      <path
        d="M6 19 L38 19 L41 37 C41 39, 39 40, 37 40 L7 40 C5 40, 3 39, 3 37 Z"
        fill="#3c587c"
        stroke="#171313"
        strokeWidth="1.3"
      />
      <rect x="7" y="21" width="30" height="3" rx="1" fill="#5c7da4" opacity="0.7" />
    </svg>
  )
}

export function StarburstBadge({ text = '365', sub = 'DAYS', className = '', style = {} }) {
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: 84,
        height: 84,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--offwhite)',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        aria-hidden="true"
      >
        <polygon
          points="50,2 62,19 82,11 79,32 98,41 83,56 94,75 73,77 70,97 50,86 30,97 27,77 6,75 17,56 2,41 21,32 18,11 38,19"
          fill="#b66a69"
          stroke="#391218"
          strokeWidth="2.2"
        />
      </svg>
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '1.15rem',
          lineHeight: 1,
        }}
      >
        {text}
      </span>
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.55rem',
          letterSpacing: '0.16em',
        }}
      >
        {sub}
      </span>
    </div>
  )
}

export function HandDrawnStar({ size = 18, color = '#873b42', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" style={style}>
      <path d="M12 1.8L14.9 8.6L22.2 9.3L16.7 14.1L18.4 21.3L12 17.4L5.6 21.3L7.3 14.1L1.8 9.3L9.1 8.6L12 1.8Z" />
    </svg>
  )
}

export function HandDrawnHeart({ size = 16, color = '#b66a69', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" style={style}>
      <path d="M12 20.6C12 20.6 3.5 14.9 3.5 8.9C3.5 5.9 5.8 3.8 8.4 3.8C10.1 3.8 11.4 4.7 12 5.9C12.6 4.7 13.9 3.8 15.6 3.8C18.2 3.8 20.5 5.9 20.5 8.9C20.5 14.9 12 20.6 12 20.6Z" />
    </svg>
  )
}

export function DiscoBallBadge({ size = 56, style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={style}>
      <line x1="32" y1="0" x2="32" y2="12" stroke="rgba(255,248,239,0.55)" strokeWidth="1.4" />
      <circle cx="32" cy="36" r="22" fill="url(#discoGrad)" stroke="rgba(255,248,239,0.5)" strokeWidth="1" />
      <defs>
        <radialGradient id="discoGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff8ef" />
          <stop offset="45%" stopColor="#bfc5ce" />
          <stop offset="100%" stopColor="#5d646e" />
        </radialGradient>
      </defs>
      <path d="M10 36 H54 M13 26 H51 M13 46 H51 M22 16 V56 M32 14 V58 M42 16 V56" stroke="rgba(23,19,19,0.35)" strokeWidth="0.9" />
      <path d="M8 15 L10 20 L15 22 L10 24 L8 29 L6 24 L1 22 L6 20 Z" fill="#fff8ef" opacity="0.85" />
      <path d="M55 10 L56.5 13.5 L60 15 L56.5 16.5 L55 20 L53.5 16.5 L50 15 L53.5 13.5 Z" fill="#fff8ef" opacity="0.85" />
    </svg>
  )
}

const CONFETTI_PIECES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 5) * 4) % 100}%`,
  delay: (i % 7) * 0.08,
  duration: 2.2 + (i % 5) * 0.35,
  rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 25),
  color: ['#f4e8d9', '#b66a69', '#873b42', '#c89d54', '#fff8ef'][i % 5],
  size: 6 + (i % 4) * 2,
}))

export function ConfettiBurst({ active }) {
  if (!active) return null
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9200,
        overflow: 'hidden',
      }}
    >
      {CONFETTI_PIECES.map((piece) => (
        <motion.span
          key={piece.id}
          initial={{ y: '-5vh', opacity: 1, rotate: 0 }}
          animate={{ y: '105vh', opacity: [1, 1, 0], rotate: piece.rotate }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeIn',
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: piece.left,
            width: piece.size,
            height: piece.size * 1.4,
            borderRadius: piece.id % 3 === 0 ? '50%' : '1px',
            backgroundColor: piece.color,
          }}
        />
      ))}
    </div>
  )
}
