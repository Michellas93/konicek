import { useEffect, useRef } from 'react'
import type { Horse } from '../data/horses'
import { formatAge } from '../lib/format'

type MatchesScreenProps = {
  matches: Horse[]
  upcomingCount: number
  onBack: () => void
}

const circle = 'aspect-square w-full max-w-28 short:max-w-20 rounded-pill border-[3px]'

export function MatchesScreen({ matches, upcomingCount, onBack }: MatchesScreenProps) {
  const heading = useRef<HTMLHeadingElement>(null)

  // Obrazovka se otevírá jen tlačítkem Shody, takže fokus rovnou přesuneme na nadpis.
  useEffect(() => heading.current?.focus(), [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) onBack()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBack])

  return (
    <section aria-labelledby="matches-title" className="flex h-full flex-col gap-4 short:gap-3">
      <button
        type="button"
        onClick={onBack}
        className="-ml-2 min-h-11 self-start rounded-pill px-2 py-1 font-display text-lg font-semibold"
      >
        <span aria-hidden="true">← </span>Zpět<span className="sr-only"> ke swipování</span>
      </button>
      <h1
        id="matches-title"
        ref={heading}
        tabIndex={-1}
        className="font-display text-4xl font-bold outline-none short:text-3xl"
      >
        Tvoje shody
      </h1>

      {matches.length === 0 ? (
        <p className="rounded-card border-[3px] border-dashed border-ink bg-white px-5 py-6 text-lg leading-snug font-semibold">
          Zatím žádná shoda…{' '}
          <span className="whitespace-nowrap">
            Swipuj dál! <span aria-hidden="true">🐴💔</span>
          </span>
          <span className="mt-2 block text-base font-normal text-ink-soft">
            Pravá láska přijde cvalem. Nebo aspoň klusem.
          </span>
        </p>
      ) : (
        <div className="relative -mx-1 min-h-0 flex-1 overflow-y-auto px-1 pt-1 pb-2 short:pb-1">
          <ul
            aria-label={`Shody: ${matches.length}`}
            className="grid grid-cols-3 gap-x-4 gap-y-5 short:gap-y-3 wide:grid-cols-5"
          >
            {matches.map((horse) => (
              <li key={horse.id} className="flex flex-col items-center gap-2 text-center">
                <img
                  src={horse.photoUrl}
                  alt=""
                  className={`${circle} border-ink bg-hay object-cover object-[50%_40%] shadow-toy`}
                />
                <span className="font-display text-lg leading-tight font-semibold">
                  {horse.name}
                  <span className="sr-only">, {formatAge(horse.age)}</span>
                </span>
              </li>
            ))}
            {Array.from({ length: upcomingCount }, (_, index) => (
              <li
                key={`upcoming-${index}`}
                aria-hidden="true"
                className="flex items-start justify-center"
              >
                <span className={`${circle} border-dashed border-ink-soft`} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
