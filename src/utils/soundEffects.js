/**
 * Lightweight optional Web Audio sound effects (gentle paper rustle, soft click, warm chime).
 * Off by default or explicitly toggled by the user via the top editorial bar.
 */

class EditorialSoundEngine {
  constructor() {
    this.enabled = false
    this.ctx = null
  }

  isEnabled() {
    return this.enabled
  }

  setEnabled(next) {
    this.enabled = Boolean(next)
    if (this.enabled) {
      this._ensureContext()
      this.playPaperClick()
    }
    return this.enabled
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  playPaperClick() {
    if (!this.enabled) return
    const ctx = this._ensureContext()
    if (!ctx) return
    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(520, now)
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.045)
      gain.gain.setValueAtTime(0.03, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.055)
    } catch {
      // Ignore audio errors silently
    }
  }

  playChime() {
    if (!this.enabled) return
    const ctx = this._ensureContext()
    if (!ctx) return
    try {
      const now = ctx.currentTime
      ;[523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now + i * 0.07)
        gain.gain.setValueAtTime(0.0001, now + i * 0.07)
        gain.gain.linearRampToValueAtTime(0.025, now + i * 0.07 + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.45)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + i * 0.07)
        osc.stop(now + i * 0.07 + 0.48)
      })
    } catch {
      // Ignore audio errors silently
    }
  }
}

export const soundEngine = new EditorialSoundEngine()
