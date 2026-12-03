import { AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { Horse } from '../data/horses'
import { formatAge } from '../lib/format'
import { decisionFromKey } from '../lib/gesture'
import type { Decision } from '../lib/swipe'
import { DecisionButtons } from './DecisionButtons'
import { SwipeCard, type ExitDirection } from './SwipeCard'

type SwipeDeckProps = {
  horses: Horse[]
  onDecide: (horse: Horse, decision: Decision) => void
  /** Po „Začít znovu“ přesune fokus na kartu prvního koně. */
  focusOnMount?: boolean
}

// Otevřenost okna čteme přímo z DOM: React se o zavření Escapem dozví až s ~200ms zpožděním.
function isModalOpen(): boolean {
  return document.querySelector('dialog[open]') !== null
}

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  )
}

export function SwipeDeck({ horses, onDecide, focusOnMount = false }: SwipeDeckProps) {
  const [exitDirection, setExitDirection] = useState<ExitDirection>(1)
  const [announcement, setAnnouncement] = useState('')
  const [top, next] = horses
  const cards = useRef<HTMLDivElement>(null)
  const shouldFocusOnMount = useRef(focusOnMount)

  useEffect(() => {
    if (!shouldFocusOnMount.current) return
    cards.current?.querySelector<HTMLElement>(':scope > :not([inert]) article')?.focus()
  }, [])

  const decideTop = (decision: Decision) => {
    if (!top) return
    setExitDirection(decision === 'like' ? 1 : -1)
    // Konec balíčku oznámí čtečce až nadpis „Došli koně!“, na který App přesune fokus.
    setAnnouncement(next ? `Další na řadě: ${next.name}, ${formatAge(next.age)}.` : '')
    onDecide(top, decision)
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      if (isModalOpen() || isTypingTarget(event.target)) return
      const decision = decisionFromKey(event.key)
      if (!decision) return
      event.preventDefault()
      decideTop(decision)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  return (
    <div className="flex h-full flex-col gap-4 short:gap-3 tall:not-short:gap-9">
      <div ref={cards} className="relative min-h-0 flex-1">
        <AnimatePresence custom={exitDirection}>
          {[next, top]
            .filter((horse) => horse !== undefined)
            .map((horse) => (
              <SwipeCard key={horse.id} horse={horse} isTop={horse === top} onDecide={decideTop} />
            ))}
        </AnimatePresence>
      </div>
      {top && (
        <DecisionButtons
          horseName={top.name}
          onNope={() => decideTop('nope')}
          onLike={() => decideTop('like')}
        />
      )}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
