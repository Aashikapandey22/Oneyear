import React, { Component, useState } from 'react'
import { LightboxModal } from './components/LightboxModal'
import { MagazineNav } from './components/MagazineNav'
import { RobloxCursor } from './components/RobloxCursor'
import { MEDIA_ITEMS } from './data/mediaConfig'
import { BoardGameSection } from './sections/BoardGameSection'
import { FinalSurpriseSection } from './sections/FinalSurpriseSection'
import { FunZoneSection } from './sections/FunZoneSection'
import { HeroSection } from './sections/HeroSection'
import { LoveLetterSection } from './sections/LoveLetterSection'
import { OpeningContributionScreen } from './sections/OpeningContributionScreen'
import { OurStorySection } from './sections/OurStorySection'
import { ScrapbookSection } from './sections/ScrapbookSection'
import { SoundtrackSection } from './sections/SoundtrackSection'
import { TenReasonsSection } from './sections/TenReasonsSection'
import { TimelineSection } from './sections/TimelineSection'
import { soundEngine } from './utils/soundEffects'

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected error' }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            background: '#391218',
            color: '#fff8ef',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontFamily: 'var(--font-editorial)', fontSize: '2.2rem' }}>
            Our Little Universe
          </h1>
          <p style={{ opacity: 0.85, maxWidth: 460 }}>
            Something unexpected happened while opening a page ({this.state.errorMessage}).
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-vintage btn-vintage--cream"
          >
            Reload Magazine
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const [enteredWorld, setEnteredWorld] = useState(false)
  const [cursorOn, setCursorOn] = useState(true)
  const [lightboxState, setLightboxState] = useState({ item: null, items: MEDIA_ITEMS })

  const handleOpenLightbox = (item, list = MEDIA_ITEMS) => {
    soundEngine.playPaperClick()
    setLightboxState({ item, items: list })
  }

  const handleEnterWorld = () => {
    setEnteredWorld(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleReplayIntro = () => {
    setEnteredWorld(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <AppErrorBoundary>
      <div className="app-root">
        {/* Subtle vintage paper print grain */}
        <div className="film-grain-overlay" aria-hidden="true" />

        {/* Signature Custom Roblox Couple Cursor (`public/images/us-cursor.webp`) */}
        <RobloxCursor enabled={cursorOn} />

        {!enteredWorld ? (
          <main>
            <OpeningContributionScreen onEnterWorld={handleEnterWorld} />
          </main>
        ) : (
          <>
            <MagazineNav
              cursorOn={cursorOn}
              onToggleCursor={() => setCursorOn((c) => !c)}
              onReplayIntro={handleReplayIntro}
            />
            <main>
              <HeroSection onOpenLightbox={handleOpenLightbox} />
              <OurStorySection onOpenLightbox={handleOpenLightbox} />
              <ScrapbookSection onOpenLightbox={handleOpenLightbox} />
              <SoundtrackSection onOpenLightbox={handleOpenLightbox} />
              <LoveLetterSection onOpenLightbox={handleOpenLightbox} />
              <TenReasonsSection onOpenLightbox={handleOpenLightbox} />
              <FunZoneSection />
              <TimelineSection onOpenLightbox={handleOpenLightbox} />
              <BoardGameSection onOpenLightbox={handleOpenLightbox} />
              <FinalSurpriseSection
                onOpenLightbox={handleOpenLightbox}
                onReplayIntro={handleReplayIntro}
              />
            </main>
          </>
        )}

        <LightboxModal
          item={lightboxState.item}
          items={lightboxState.items}
          onClose={() => setLightboxState({ item: null, items: MEDIA_ITEMS })}
          onNavigate={(nextItem) =>
            setLightboxState((prev) => ({ ...prev, item: nextItem }))
          }
        />
      </div>
    </AppErrorBoundary>
  )
}
