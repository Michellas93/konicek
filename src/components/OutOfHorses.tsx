import type { Ref } from 'react'
import { formatMatchCount } from '../lib/format'

type OutOfHorsesProps = {
  matchCount: number
  onRestart: () => void
  headingRef?: Ref<HTMLHeadingElement>
}

export function OutOfHorses({ matchCount, onRestart, headingRef }: OutOfHorsesProps) {
  return (
    <section
      aria-labelledby="out-of-horses-title"
      className="flex h-full flex-col items-center justify-center gap-4 rounded-card border-[3px] border-dashed border-ink bg-white px-6 text-center shadow-toy-lg"
    >
      <p className="text-7xl" aria-hidden="true">
        🐴💨
      </p>
      <h2
        id="out-of-horses-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-4xl font-bold outline-none"
      >
        Došli koně!
      </h2>
      <p className="text-lg leading-snug">
        Prošmejdili jsme celou stáj. Noví koníci se zrovna podkovávají.
      </p>
      <p className="font-semibold text-ink-soft">
        {matchCount > 0
          ? `Zatím máš ${formatMatchCount(matchCount)}. Seno se ti daří!`
          : 'Zatím žádná shoda. Zkus to znovu, třeba se někdo rozmyslí.'}
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="mt-2 rounded-pill border-[3px] border-ink bg-sun px-6 py-3 font-display text-xl font-semibold shadow-toy motion-safe:transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none"
      >
        Začít znovu
      </button>
    </section>
  )
}
