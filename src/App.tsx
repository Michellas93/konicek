import { MotionConfig } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Header } from './components/Header'
import { MatchDialog } from './components/MatchDialog'
import { OutOfHorses } from './components/OutOfHorses'
import { SwipeDeck } from './components/SwipeDeck'
import { horses, type Horse } from './data/horses'
import { browserStorage, loadSwipeState, saveSwipeState } from './lib/storage'
import { decide, remainingHorses, restart, type Decision } from './lib/swipe'

const knownIds = new Set(horses.map((horse) => horse.id))

export function App() {
  const [swipe, setSwipe] = useState(() => loadSwipeState(browserStorage(), knownIds))
  const [matchHorse, setMatchHorse] = useState<Horse | null>(null)
  // Fokus přesouváme jen po akci uživatelky, ne při prvním načtení stránky.
  const [hasActed, setHasActed] = useState(false)
  const outOfHorsesHeading = useRef<HTMLHeadingElement>(null)
  const remaining = remainingHorses(horses, swipe)
  const isOutOfHorses = remaining.length === 0

  useEffect(() => saveSwipeState(browserStorage(), swipe), [swipe])

  // Tlačítka zmizela s posledním koněm, fokus by spadl na <body>. Při shodě počkáme na zavření okna.
  useEffect(() => {
    if (hasActed && isOutOfHorses && !matchHorse) outOfHorsesHeading.current?.focus()
  }, [hasActed, isOutOfHorses, matchHorse])

  const handleDecide = (horse: Horse, decision: Decision) => {
    const result = decide(swipe, horse, decision)
    setSwipe(result.state)
    setHasActed(true)
    if (result.isMatch) setMatchHorse(horse)
  }

  const handleRestart = () => {
    setSwipe(restart(swipe))
    setHasActed(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh items-center justify-center">
        <div className="mx-auto flex h-dvh max-h-[56rem] min-h-[34rem] w-full max-w-md flex-col wide:min-h-80 wide:max-w-3xl gap-4 px-4 pt-4 pb-6 tall:not-short:pb-9 short:gap-3 short:pt-3 short:pb-4">
          <Header matchCount={swipe.matches.length} />
          <main className="min-h-0 flex-1">
            {remaining.length > 0 ? (
              <SwipeDeck horses={remaining} onDecide={handleDecide} focusOnMount={hasActed} />
            ) : (
              <OutOfHorses
                matchCount={swipe.matches.length}
                onRestart={handleRestart}
                headingRef={outOfHorsesHeading}
              />
            )}
          </main>
        </div>
      </div>
      <MatchDialog horse={matchHorse} onClose={() => setMatchHorse(null)} />
    </MotionConfig>
  )
}
