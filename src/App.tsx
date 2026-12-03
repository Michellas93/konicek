import { MotionConfig } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { MatchDialog } from './components/MatchDialog'
import { MatchesScreen } from './components/MatchesScreen'
import { OutOfHorses } from './components/OutOfHorses'
import { SwipeDeck } from './components/SwipeDeck'
import { horses, type Horse } from './data/horses'
import { browserStorage, loadSwipeState, saveSwipeState } from './lib/storage'
import {
  decide,
  matchedHorses,
  remainingHorses,
  restart,
  upcomingSlots,
  type Decision,
} from './lib/swipe'

const knownIds = new Set(horses.map((horse) => horse.id))

type View = 'swipe' | 'matches'

export function App() {
  const [swipe, setSwipe] = useState(() => loadSwipeState(browserStorage(), knownIds))
  const [matchHorse, setMatchHorse] = useState<Horse | null>(null)
  // Fokus přesouváme jen po akci uživatelky, ne při prvním načtení stránky.
  const [hasActed, setHasActed] = useState(false)
  const [focusDeck, setFocusDeck] = useState(false)
  const [view, setView] = useState<View>('swipe')
  const outOfHorsesHeading = useRef<HTMLHeadingElement>(null)
  const matchesButton = useRef<HTMLButtonElement>(null)
  const returningFromMatches = useRef(false)
  const remaining = remainingHorses(horses, swipe)
  const isOutOfHorses = remaining.length === 0

  useEffect(() => saveSwipeState(browserStorage(), swipe), [swipe])

  // Čtečka při přepnutí obrazovky přečte i nový titulek stránky.
  useEffect(() => {
    document.title = view === 'matches' ? 'Tvoje shody · Koníček 🐴' : 'Koníček 🐴'
  }, [view])

  // Tlačítka zmizela s posledním koněm, fokus by spadl na <body>. Při shodě počkáme na zavření okna.
  useEffect(() => {
    if (hasActed && isOutOfHorses && !matchHorse) outOfHorsesHeading.current?.focus()
  }, [hasActed, isOutOfHorses, matchHorse])

  // Po návratu ze shod vrať fokus na tlačítko Shody, odkud uživatelka přišla.
  useEffect(() => {
    if (view !== 'swipe' || !returningFromMatches.current) return
    returningFromMatches.current = false
    matchesButton.current?.focus()
  }, [view])

  const showMatches = () => {
    setFocusDeck(false)
    setView('matches')
  }

  const showSwipe = useCallback(() => {
    returningFromMatches.current = true
    setView('swipe')
  }, [])

  const handleDecide = (horse: Horse, decision: Decision) => {
    const result = decide(swipe, horse, decision)
    setSwipe(result.state)
    setHasActed(true)
    if (result.isMatch) setMatchHorse(horse)
  }

  const handleRestart = () => {
    setSwipe(restart(swipe))
    setHasActed(true)
    setFocusDeck(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh items-center justify-center">
        <div className="mx-auto flex h-dvh max-h-[56rem] min-h-[34rem] w-full max-w-md flex-col wide:min-h-80 wide:max-w-3xl gap-4 px-4 pt-4 pb-6 tall:not-short:pb-9 short:gap-3 short:pt-3 short:pb-4">
          {view === 'matches' ? (
            <main className="min-h-0 flex-1">
              <MatchesScreen
                matches={matchedHorses(horses, swipe)}
                upcomingCount={upcomingSlots(remaining.length)}
                onBack={showSwipe}
              />
            </main>
          ) : (
            <>
              <Header
                matchCount={swipe.matches.length}
                onShowMatches={showMatches}
                matchesButtonRef={matchesButton}
              />
              <main className="min-h-0 flex-1">
                {remaining.length > 0 ? (
                  <SwipeDeck horses={remaining} onDecide={handleDecide} focusOnMount={focusDeck} />
                ) : (
                  <OutOfHorses
                    matchCount={swipe.matches.length}
                    onRestart={handleRestart}
                    headingRef={outOfHorsesHeading}
                  />
                )}
              </main>
            </>
          )}
        </div>
      </div>
      <MatchDialog horse={matchHorse} onClose={() => setMatchHorse(null)} />
    </MotionConfig>
  )
}
