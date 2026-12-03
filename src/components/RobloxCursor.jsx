import React, { useEffect, useRef, useState } from 'react'
import { CHARACTER_ASSETS } from '../data/mediaConfig'

/**
 * Custom Signature Cursor using the exact uploaded Roblox couple artwork:
 * `public/images/us-cursor.webp`
 *
 * Rules satisfied:
 * - Desktop fine pointer only (auto-disabled on touch devices)
 * - Respects prefers-reduced-motion
 * - Restores native cursor cleanly if disabled or if image fails to load
 * - Smooth trailing lerp + subtle scale/tilt on interactive elements
 * - pointer-events: none so clicks and keyboard navigation are never blocked
 */
export function RobloxCursor({ enabled = true }) {
  const cursorRef = useRef(null)
  const [active, setActive] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    if (!enabled || imageFailed || !CHARACTER_ASSETS.cursor.exists) {
      document.documentElement.classList.remove('custom-cursor-active')
      setActive(false)
      return
    }

    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isTouch || reducedMotion) {
      document.documentElement.classList.remove('custom-cursor-active')
      setActive(false)
      return
    }

    // Verify image loads cleanly before hiding the native cursor
    const probe = new Image()
    probe.src = CHARACTER_ASSETS.cursor.src
    probe.onerror = () => {
      setImageFailed(true)
      document.documentElement.classList.remove('custom-cursor-active')
      setActive(false)
    }

    let targetX = -120
    let targetY = -120
    let currentX = -120
    let currentY = -120
    let isHoverInteractive = false
    let isOverNativeRegion = false
    let isPressed = false
    let visible = false
    let rafId = null

    const interactiveSelector =
      'a, button, [role="button"], input, select, textarea, .interactive-card'

    const handleMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!visible) {
        currentX = targetX
        currentY = targetY
        visible = true
      }
      const targetEl = e.target
      isOverNativeRegion = Boolean(targetEl?.closest?.('iframe, [data-native-cursor="true"]'))
      isHoverInteractive = Boolean(targetEl?.closest?.(interactiveSelector))
    }

    const handleDown = () => {
      isPressed = true
    }
    const handleUp = () => {
      isPressed = false
    }
    const handleLeave = () => {
      visible = false
    }

    const tick = () => {
      // Smooth trailing spring-like interpolation
      currentX += (targetX - currentX) * 0.2
      currentY += (targetY - currentY) * 0.2

      const el = cursorRef.current
      if (el) {
        const vx = targetX - currentX
        const tilt = Math.max(-9, Math.min(9, vx * 0.25))
        const scale = isPressed ? 0.9 : isHoverInteractive ? 1.1 : 1
        el.style.opacity = visible && !isOverNativeRegion ? '1' : '0'
        // Hotspot sits gently near top-left of the couple figure so target precision stays clear
        el.style.transform = `translate3d(${currentX - 18}px, ${currentY - 12}px, 0) rotate(${tilt}deg) scale(${scale})`
      }
      rafId = requestAnimationFrame(tick)
    }

    probe.onload = () => {
      setActive(true)
      document.documentElement.classList.add('custom-cursor-active')
      window.addEventListener('mousemove', handleMove, { passive: true })
      window.addEventListener('mousedown', handleDown, { passive: true })
      window.addEventListener('mouseup', handleUp, { passive: true })
      document.addEventListener('mouseleave', handleLeave)
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [enabled, imageFailed])

  if (!enabled || imageFailed || !active) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 64,
        height: 64,
        pointerEvents: 'none',
        zIndex: 9600,
        opacity: 0,
        willChange: 'transform, opacity',
        filter: 'drop-shadow(0 5px 10px rgba(23, 19, 19, 0.32))',
      }}
    >
      <img
        src={CHARACTER_ASSETS.cursor.src}
        alt=""
        draggable={false}
        onError={() => {
          setImageFailed(true)
          document.documentElement.classList.remove('custom-cursor-active')
        }}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
  )
}
