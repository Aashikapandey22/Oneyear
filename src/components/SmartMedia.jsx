import React, { useRef, useState } from 'react'
import { Film, Image as ImageIcon, Upload } from 'lucide-react'

/**
 * Renders any entry from our 15-item mediaConfig safely:
 * - Standard JPEGs render immediately with subtle sepia/B&W styling option.
 * - HEIC originals render natively where supported (e.g., Safari) and degrade
 *   to an authentic vintage film-plate placeholder card where HEIC isn't decoded.
 * - Reserved slots 13–15 render dropped-in files automatically OR allow live
 *   in-browser preview of a local video/photo file without touching the disk.
 */
export function SmartMedia({
  item,
  className = '',
  imgStyle = {},
  bw = false,
  warm = false,
  aspectRatio = '3 / 4',
  onOpenLightbox,
  compact = false,
}) {
  const [heicUnsupported, setHeicUnsupported] = useState(false)
  const [localPreview, setLocalPreview] = useState(null)
  const fileInputRef = useRef(null)

  if (!item) return null

  const effectiveMedia = localPreview || item
  const isVideo =
    effectiveMedia.mediaType === 'video' && (effectiveMedia.exists || Boolean(localPreview))
  const hasImageSrc =
    (effectiveMedia.mediaType === 'image' && !item.isReservedSlot) ||
    Boolean(item.fallbackImageSrc) ||
    Boolean(localPreview?.mediaType === 'image')

  const handleLocalFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const isVid = file.type.startsWith('video/')
    setLocalPreview({
      src: url,
      mediaType: isVid ? 'video' : 'image',
      caption: `${file.name} (local browser preview)`,
    })
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        overflow: 'hidden',
        backgroundColor: '#2a0d12',
      }}
      className={className}
    >
      {/* Active Video Thumbnail Preview */}
      {isVideo ? (
        <div
          onClick={() => onOpenLightbox && onOpenLightbox({ ...item, ...effectiveMedia })}
          role={onOpenLightbox ? 'button' : undefined}
          tabIndex={onOpenLightbox ? 0 : undefined}
          onKeyDown={(e) => {
            if (onOpenLightbox && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault()
              onOpenLightbox({ ...item, ...effectiveMedia })
            }
          }}
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
          <video
            src={effectiveMedia.src}
            poster={item.poster}
            muted
            playsInline
            preload="metadata"
            style={{ width: '100%', height: '100%', objectFit: 'cover', ...imgStyle }}
          />
          <span
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(23, 19, 19, 0.25)',
            }}
          >
            <span
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'rgba(255, 248, 239, 0.92)',
                color: 'var(--wine-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
              }}
            >
              ▶
            </span>
          </span>
        </div>
      ) : hasImageSrc && !heicUnsupported ? (
        <img
          src={localPreview ? localPreview.src : item.fallbackImageSrc || item.src}
          alt={item.caption || item.filename}
          loading="lazy"
          onError={() => {
            if (item.isHeic) setHeicUnsupported(true)
          }}
          onClick={() => onOpenLightbox && onOpenLightbox(item)}
          className={`${bw ? 'photo-bw' : ''} ${warm ? 'photo-warm' : ''}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            cursor: onOpenLightbox ? 'pointer' : undefined,
            ...imgStyle,
          }}
        />
      ) : (
        /* Graceful fallback for HEIC in non-HEIC browsers OR Reserved Slots 13–15 */
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: compact ? '0.6rem' : '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            background:
              'radial-gradient(circle at 50% 35%, #541820 0%, #391218 85%)',
            color: 'var(--cream-warm)',
            border: '1px dashed rgba(244, 232, 217, 0.3)',
          }}
        >
          {item.isReservedSlot ? (
            <Film size={compact ? 20 : 28} opacity={0.82} />
          ) : (
            <ImageIcon size={compact ? 20 : 28} opacity={0.82} />
          )}
          <span
            style={{
              fontFamily: 'var(--font-editorial)',
              fontWeight: 600,
              fontSize: compact ? '0.85rem' : '1.05rem',
              marginTop: 8,
              lineHeight: 1.2,
            }}
          >
            {item.isReservedSlot ? `Reserved Slot #${item.displayOrder}` : item.originalFilename}
          </span>
          {!compact && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.06em',
                marginTop: 6,
                opacity: 0.78,
                maxWidth: '90%',
                lineHeight: 1.4,
              }}
            >
              {item.isReservedSlot
                ? `Awaiting ${item.filename}`
                : 'HEIC original preserved — permission needed to export JPG preview for Chrome/Firefox.'}
            </span>
          )}
          {item.isReservedSlot && !compact && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                onChange={handleLocalFile}
                className="sr-only"
                aria-label={`Preview local media for slot ${item.displayOrder}`}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                style={{
                  marginTop: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.65rem',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: 'rgba(255, 248, 239, 0.14)',
                  color: 'var(--offwhite)',
                  border: '1px solid rgba(255, 248, 239, 0.35)',
                  borderRadius: 2,
                }}
              >
                <Upload size={11} /> Preview Local File
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
