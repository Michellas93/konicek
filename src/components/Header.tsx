import type { Ref } from 'react'

type HeaderProps = {
  matchCount: number
  onShowMatches: () => void
  matchesButtonRef?: Ref<HTMLButtonElement>
}

export function Header({ matchCount, onShowMatches, matchesButtonRef }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <button
        type="button"
        ref={matchesButtonRef}
        onClick={onShowMatches}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-pill border-[3px] border-ink bg-white px-3.5 py-1.5 font-display text-base font-semibold shadow-toy motion-safe:transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none"
      >
        <span aria-hidden="true">💘</span>
        Shody <span className="tabular-nums">({matchCount})</span>
      </button>
    </header>
  )
}
