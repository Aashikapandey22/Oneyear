import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  CheckCircle2,
  Coffee,
  Flower2,
  Gamepad2,
  Heart,
  HelpCircle,
  KeyRound,
  MessageCircle,
  Moon,
  RefreshCw,
  Smile,
  Sparkles,
  Train,
} from 'lucide-react'
import { BitmojiSlot } from '../components/BitmojiSlot'
import { ConfettiBurst, WaxSeal } from '../components/ScrapbookDetails'
import { RELATIONSHIP_CONFIG } from '../data/relationshipConfig'
import { soundEngine } from '../utils/soundEffects'

const TABS = [
  { id: 'quiz', label: 'A. How Well Do You Know Me?' },
  { id: 'likely', label: 'B. Who Is More Likely To?' },
  { id: 'memory', label: 'C. Our Memory Game' },
  { id: 'secret', label: 'D. Secret Surprise' },
]

const MEMORY_MOTIF_ICONS = {
  coffee: Coffee,
  message: MessageCircle,
  heart: Heart,
  sparkles: Sparkles,
  flower: Flower2,
  hug: Heart,
  rose: Flower2,
  train: Train,
  smile: Smile,
  moon: Moon,
}

function getQuizResultMessage(score) {
  if (score <= 1) return 'SHLOK??? HAVE WE EVEN MET? 😭'
  if (score <= 3) return 'Not bad, but someone needs to pay more attention.'
  if (score === 4) return 'Okayyy, you actually listen to me 🥹'
  return 'FULL MARKS. You know your girl VERY well. ♡'
}

function buildShuffledDeck(pairsSource) {
  const cards = [...pairsSource, ...pairsSource].map((item, index) => ({
    uid: `${item.id}-${index}`,
    pairId: item.id,
    title: item.title,
    sublabel: item.sublabel,
    motif: item.motif,
    matchNote: item.matchNote,
  }))
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}

export function FunZoneSection() {
  const [activeTab, setActiveTab] = useState('quiz')
  const [celebrate, setCelebrate] = useState(false)

  // --- GAME A: Quiz State ---
  const quizQuestions = RELATIONSHIP_CONFIG.funZone.quiz
  const [qIdx, setQIdx] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState(null)
  const [score, setScore] = useState(0)
  const [quizDone, setQuizDone] = useState(false)

  // --- GAME B: Who is more likely to ---
  const likelyPrompts = RELATIONSHIP_CONFIG.funZone.likelyTo
  const [votes, setVotes] = useState({})

  // --- GAME C: Personalised Memory Match ---
  const memoryPairs = RELATIONSHIP_CONFIG.funZone.memoryPairs
  const [deck, setDeck] = useState(() => buildShuffledDeck(memoryPairs))
  const [openCards, setOpenCards] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [lastMatchBanner, setLastMatchBanner] = useState(null)
  const [moves, setMoves] = useState(0)
  const [isChecking, setIsChecking] = useState(false)

  // --- GAME D: Secret Surprise ---
  const [secretUnlocked, setSecretUnlocked] = useState(false)

  const triggerConfetti = () => {
    setCelebrate(true)
    setTimeout(() => setCelebrate(false), 2600)
  }

  // Quiz Handlers
  const handleSelectQuiz = (optIndex) => {
    if (selectedOpt !== null) return
    soundEngine.playPaperClick()
    setSelectedOpt(optIndex)
    if (optIndex === quizQuestions[qIdx].correctIndex) {
      setScore((s) => s + 1)
    }
  }

  const handleNextQuestion = () => {
    soundEngine.playPaperClick()
    if (qIdx + 1 >= quizQuestions.length) {
      setQuizDone(true)
      soundEngine.playChime()
      triggerConfetti()
    } else {
      setQIdx((i) => i + 1)
      setSelectedOpt(null)
    }
  }

  const resetQuiz = () => {
    soundEngine.playPaperClick()
    setQIdx(0)
    setSelectedOpt(null)
    setScore(0)
    setQuizDone(false)
  }

  // Likely To Handlers
  const castVote = (id, choice) => {
    soundEngine.playPaperClick()
    setVotes((prev) => ({ ...prev, [id]: choice }))
  }

  const voteStats = useMemo(() => {
    const vals = Object.values(votes)
    return {
      total: vals.length,
      her: vals.filter((v) => v === 'Her').length,
      him: vals.filter((v) => v === 'Him').length,
      both: vals.filter((v) => v === 'Both').length,
    }
  }, [votes])

  // Memory Game Handlers
  const handleCardFlip = (uid) => {
    if (isChecking) return
    if (openCards.includes(uid)) return
    const card = deck.find((c) => c.uid === uid)
    if (!card || matchedPairs.includes(card.pairId)) return

    soundEngine.playPaperClick()
    const nextOpen = [...openCards, uid]
    setOpenCards(nextOpen)

    if (nextOpen.length === 2) {
      setMoves((m) => m + 1)
      setIsChecking(true)
      const [c1, c2] = nextOpen.map((id) => deck.find((d) => d.uid === id))
      if (c1 && c2 && c1.pairId === c2.pairId) {
        setTimeout(() => {
          soundEngine.playChime()
          const nextMatched = [...matchedPairs, c1.pairId]
          setMatchedPairs(nextMatched)
          setLastMatchBanner({ title: c1.title, note: c1.matchNote })
          setOpenCards([])
          setIsChecking(false)
          if (nextMatched.length === memoryPairs.length) {
            triggerConfetti()
          }
        }, 380)
      } else {
        setTimeout(() => {
          setOpenCards([])
          setIsChecking(false)
        }, 780)
      }
    }
  }

  const resetMemoryGame = () => {
    soundEngine.playPaperClick()
    setDeck(buildShuffledDeck(memoryPairs))
    setOpenCards([])
    setMatchedPairs([])
    setLastMatchBanner(null)
    setMoves(0)
    setIsChecking(false)
  }

  useEffect(() => {
    return () => setCelebrate(false)
  }, [])

  // Ensure memory deck stays synchronized if memoryPairs changes across HMR
  useEffect(() => {
    if (deck.length !== memoryPairs.length * 2 || !deck[0]?.title) {
      setDeck(buildShuffledDeck(memoryPairs))
      setOpenCards([])
      setMatchedPairs([])
      setLastMatchBanner(null)
      setMoves(0)
      setIsChecking(false)
    }
  }, [deck, memoryPairs])

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId)
    try {
      soundEngine.playPaperClick()
    } catch {
      // Ignore audio errors
    }
  }

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleSelectTab(TABS[(idx + 1) % TABS.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handleSelectTab(TABS[(idx - 1 + TABS.length) % TABS.length].id)
    }
  }

  const currentQ = quizQuestions[qIdx]
  const memoryFinished = matchedPairs.length === memoryPairs.length
  const secret = RELATIONSHIP_CONFIG.funZone.secretSurprise

  return (
    <section
      id="fun-zone"
      className="editorial-section bg-cream-paper torn-edge-top"
      style={{ position: 'relative', zIndex: 3, isolation: 'isolate' }}
    >
      <ConfettiBurst active={celebrate} />

      <div className="editorial-container" style={{ position: 'relative', zIndex: 4 }}>
        {/* Top Masthead with Bitmoji */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '2rem',
            borderBottom: '1px solid rgba(84, 24, 32, 0.18)',
            paddingBottom: '1.4rem',
          }}
        >
          <div>
            <span className="editorial-kicker" style={{ color: 'var(--crimson-muted)' }}>
              <Gamepad2 size={14} /> Chapter 06 · Interactive Parlor
            </span>
            <h2
              className="editorial-title"
              style={{
                fontSize: 'clamp(2.2rem, 4.8vw, 3.6rem)',
                color: 'var(--burgundy-deep)',
              }}
            >
              {RELATIONSHIP_CONFIG.funZone.heading}
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-handwriting)',
                fontSize: '1.35rem',
                color: 'var(--ink-brown)',
                margin: '0.25rem 0 0',
              }}
            >
              {RELATIONSHIP_CONFIG.funZone.subtitle}
            </p>
          </div>

          <BitmojiSlot size={110} theme="cream" compact caption="" />
        </div>

        {/* Game Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Fun zone mini games"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.55rem',
            marginBottom: '1.8rem',
            position: 'relative',
            zIndex: 10,
          }}
        >
          {TABS.map((tab, idx) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                id={`funzone-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`funzone-panel-${tab.id}`}
                onClick={() => handleSelectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  padding: '0.68rem 1.15rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.07em',
                  border: active
                    ? '1px solid var(--burgundy-deep)'
                    : '1px solid rgba(84, 24, 32, 0.24)',
                  background: active ? 'var(--burgundy-deep)' : 'var(--cream-warm)',
                  color: active ? 'var(--offwhite)' : 'var(--burgundy-deep)',
                  borderRadius: 2,
                  fontWeight: active ? 600 : 500,
                  touchAction: 'manipulation',
                  userSelect: 'none',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* GAME PANEL CONTAINER */}
        <div
          key={activeTab}
          id={`funzone-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`funzone-tab-${activeTab}`}
          style={{
            position: 'relative',
            zIndex: 5,
            background: 'var(--cream-warm)',
            border: '1px solid rgba(84, 24, 32, 0.2)',
            padding: 'clamp(1.4rem, 3.5vw, 2.5rem)',
            boxShadow: 'var(--shadow-paper)',
          }}
        >
          {/* A. QUIZ */}
          {activeTab === 'quiz' && (
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              {!quizDone ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--crimson-muted)',
                      marginBottom: '0.9rem',
                    }}
                  >
                    <span>
                      QUESTION {qIdx + 1} OF {quizQuestions.length}
                    </span>
                    <span>SCORE: {score}</span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)',
                      color: 'var(--burgundy-deep)',
                      margin: '0 0 1.25rem',
                      lineHeight: 1.2,
                    }}
                  >
                    {currentQ.question}
                  </h3>

                  <div style={{ display: 'grid', gap: '0.7rem' }}>
                    {currentQ.options.map((opt, oIdx) => {
                      const chosen = selectedOpt === oIdx
                      const isCorrect = oIdx === currentQ.correctIndex
                      let bg = 'var(--offwhite)'
                      let borderColor = 'rgba(84, 24, 32, 0.2)'
                      let textColor = 'var(--ink-brown)'

                      if (selectedOpt !== null) {
                        if (isCorrect) {
                          bg = 'var(--burgundy-deep)'
                          borderColor = 'var(--burgundy-deep)'
                          textColor = 'var(--offwhite)'
                        } else if (chosen) {
                          bg = '#e7c1c1'
                          borderColor = '#873b42'
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelectQuiz(oIdx)}
                          style={{
                            textAlign: 'left',
                            padding: '0.9rem 1.1rem',
                            background: bg,
                            border: `1px solid ${borderColor}`,
                            color: textColor,
                            fontSize: '0.96rem',
                            fontWeight: 500,
                            borderRadius: 2,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <span>{opt}</span>
                          {selectedOpt !== null && isCorrect && <CheckCircle2 size={16} />}
                        </button>
                      )
                    })}
                  </div>

                  {selectedOpt !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        marginTop: '1.2rem',
                        padding: '1rem',
                        background: 'var(--offwhite)',
                        borderLeft: '3px solid var(--burgundy-deep)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          fontFamily: 'var(--font-handwriting)',
                          fontSize: '1.25rem',
                          color: 'var(--burgundy-deep)',
                        }}
                      >
                        {currentQ.note}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="btn-vintage btn-vintage--burgundy"
                      >
                        {qIdx + 1 >= quizQuestions.length ? 'See Final Score' : 'Next Question →'}
                      </button>
                    </motion.div>
                  )}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <Award size={44} color="#873b42" />
                  <h3
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '2.2rem',
                      color: 'var(--burgundy-deep)',
                      margin: '0.5rem 0',
                    }}
                  >
                    You Scored {score} / {quizQuestions.length}!
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-handwriting)',
                      fontSize: '1.5rem',
                      color: 'var(--ink-brown)',
                      maxWidth: 460,
                      margin: '0 auto 1.4rem',
                    }}
                  >
                    {getQuizResultMessage(score)}
                  </p>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="btn-vintage btn-vintage--burgundy"
                  >
                    <RefreshCw size={14} /> Play Quiz Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* B. WHO IS MORE LIKELY TO? */}
          {activeTab === 'likely' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.8rem',
                  marginBottom: '1.4rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--ink-brown)' }}>
                  Vote together on each scenario — results tally live below.
                </p>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--burgundy-deep)',
                  }}
                >
                  {voteStats.total} / {likelyPrompts.length} VOTED · HER: {voteStats.her} · HIM:{' '}
                  {voteStats.him} · BOTH: {voteStats.both}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '1rem',
                }}
              >
                {likelyPrompts.map((item) => {
                  const picked = votes[item.id]
                  return (
                    <div
                      key={item.id}
                      style={{
                        background: 'var(--offwhite)',
                        padding: '1.1rem',
                        border: '1px solid rgba(84, 24, 32, 0.16)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.9rem',
                      }}
                    >
                      <p
                        style={{
                          fontFamily: 'var(--font-editorial)',
                          fontSize: '1.22rem',
                          fontWeight: 600,
                          color: 'var(--burgundy-deep)',
                          margin: 0,
                          lineHeight: 1.25,
                        }}
                      >
                        {item.prompt}
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem' }}>
                        {['Her', 'Him', 'Both'].map((opt) => {
                          const isSelected = picked === opt
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => castVote(item.id, opt)}
                              style={{
                                padding: '0.45rem 0.4rem',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.68rem',
                                border: isSelected
                                  ? '1px solid var(--burgundy-deep)'
                                  : '1px solid rgba(84, 24, 32, 0.22)',
                                background: isSelected ? 'var(--burgundy-deep)' : 'var(--cream-warm)',
                                color: isSelected ? 'var(--offwhite)' : 'var(--burgundy-deep)',
                              }}
                            >
                              {opt}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* C. PERSONALISED RELATIONSHIP MEMORY GAME (10 PAIRS = 20 CARDS) */}
          {activeTab === 'memory' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '1rem',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--burgundy-deep)',
                  }}
                >
                  MATCHED: {matchedPairs.length} / {memoryPairs.length} PAIRS · MOVES: {moves}
                </div>
                <button
                  type="button"
                  onClick={resetMemoryGame}
                  className="btn-vintage btn-vintage--outline-burgundy"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.65rem' }}
                >
                  <RefreshCw size={13} /> Shuffle Deck
                </button>
              </div>

              {lastMatchBanner && !memoryFinished && (
                <motion.div
                  key={lastMatchBanner.title}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    background: 'var(--offwhite)',
                    borderLeft: '3px solid var(--burgundy-deep)',
                    padding: '0.65rem 1rem',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontWeight: 700,
                      color: 'var(--burgundy-deep)',
                    }}
                  >
                    {lastMatchBanner.title}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-handwriting)',
                      fontSize: '1.22rem',
                      color: 'var(--crimson-muted)',
                    }}
                  >
                    {lastMatchBanner.note}
                  </span>
                </motion.div>
              )}

              {memoryFinished && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    background: 'var(--burgundy-deep)',
                    color: 'var(--offwhite)',
                    padding: '1.1rem 1.4rem',
                    marginBottom: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-editorial)', fontSize: '1.35rem' }}>
                    All {memoryPairs.length} memories matched in {moves} moves! How did we get so lucky? ♡
                  </span>
                  <button
                    type="button"
                    onClick={resetMemoryGame}
                    className="btn-vintage btn-vintage--cream"
                  >
                    Play Again
                  </button>
                </motion.div>
              )}

              <div className="memory-card-grid">
                {deck.map((card) => {
                  const isRevealed =
                    openCards.includes(card.uid) || matchedPairs.includes(card.pairId)
                  const isMatched = matchedPairs.includes(card.pairId)
                  const MotifIcon = MEMORY_MOTIF_ICONS[card.motif] || Heart

                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleCardFlip(card.uid)}
                      aria-label={isRevealed ? `${card.title} — ${card.sublabel}` : 'Hidden memory card — click to flip'}
                      style={{
                        minHeight: 126,
                        padding: '0.65rem',
                        background: isMatched
                          ? '#f0d8c8'
                          : isRevealed
                          ? 'var(--offwhite)'
                          : 'var(--burgundy-deep)',
                        border: isMatched
                          ? '2px solid var(--gold-antique)'
                          : '1px solid rgba(57, 18, 24, 0.25)',
                        boxShadow: 'var(--shadow-polaroid)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        transition: 'transform 0.2s ease',
                      }}
                    >
                      {isRevealed ? (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.3rem',
                            color: 'var(--burgundy-deep)',
                          }}
                        >
                          <MotifIcon size={18} color="#873b42" />
                          <span
                            style={{
                              fontFamily: 'var(--font-editorial)',
                              fontWeight: 700,
                              fontSize: '0.95rem',
                              lineHeight: 1.15,
                            }}
                          >
                            {card.title}
                          </span>
                          <span
                            style={{
                              fontFamily: 'var(--font-handwriting)',
                              fontSize: '0.98rem',
                              lineHeight: 1.15,
                              color: 'var(--crimson-muted)',
                            }}
                          >
                            {card.sublabel}
                          </span>
                        </div>
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            minHeight: 108,
                            border: '1px dashed rgba(244, 232, 217, 0.35)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--cream-warm)',
                          }}
                        >
                          <HelpCircle size={20} opacity={0.75} />
                          <span
                            style={{
                              fontFamily: 'var(--font-script)',
                              fontSize: '1.25rem',
                              marginTop: 2,
                            }}
                          >
                            Us
                          </span>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* D. SECRET SURPRISE */}
          {activeTab === 'secret' && (
            <div style={{ textAlign: 'center', padding: 'clamp(1.2rem, 3vw, 2.4rem) 0' }}>
              {!secretUnlocked ? (
                <div style={{ maxWidth: 460, margin: '0 auto' }}>
                  <WaxSeal
                    size={76}
                    label="★"
                    onClick={() => {
                      soundEngine.playChime()
                      setSecretUnlocked(true)
                      triggerConfetti()
                    }}
                    ariaLabel="Unlock secret surprise keepsake"
                  />
                  <h3
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '1.8rem',
                      color: 'var(--burgundy-deep)',
                      margin: '1rem 0 0.45rem',
                    }}
                  >
                    A Secret Tucked Inside the Archive
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--ink-brown)', marginBottom: '1.3rem' }}>
                    Tap the crimson wax seal or click below to unlock your hidden anniversary voucher.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playChime()
                      setSecretUnlocked(true)
                      triggerConfetti()
                    }}
                    className="btn-vintage btn-vintage--burgundy"
                  >
                    <KeyRound size={14} /> {secret.buttonLabel}
                  </button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    maxWidth: 620,
                    margin: '0 auto',
                    background: 'var(--offwhite)',
                    border: '2px dashed var(--burgundy-deep)',
                    padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                    boxShadow: 'var(--shadow-paper)',
                  }}
                >
                  <Sparkles size={26} color="#873b42" />
                  <h3
                    style={{
                      fontFamily: 'var(--font-editorial)',
                      fontSize: '1.9rem',
                      color: 'var(--burgundy-deep)',
                      margin: '0.45rem 0 0.9rem',
                    }}
                  >
                    {secret.revealedTitle}
                  </h3>
                  <div style={{ textAlign: 'left', marginBottom: '1.35rem' }}>
                    {secret.revealedParagraphs.map((para, i) => (
                      <p
                        key={i}
                        style={{
                          fontFamily: 'var(--font-handwriting)',
                          fontSize: '1.36rem',
                          lineHeight: 1.42,
                          color: 'var(--ink-brown)',
                          margin: i === secret.revealedParagraphs.length - 1 ? 0 : '0 0 0.85rem',
                        }}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                  <div
                    style={{
                      background: 'var(--burgundy-deep)',
                      color: 'var(--offwhite)',
                      padding: '0.65rem 1rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.12em',
                    }}
                  >
                    {secret.voucherText}
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .memory-card-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.85rem;
          max-width: 780px;
          margin: 0 auto;
        }
        @media (max-width: 640px) {
          .memory-card-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.65rem;
          }
        }
      `}</style>
    </section>
  )
}
