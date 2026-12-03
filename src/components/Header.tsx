type HeaderProps = {
  matchCount: number
}

export function Header({ matchCount }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <span className="inline-flex items-center gap-1.5 rounded-full border-[3px] border-ink bg-white px-3.5 py-1.5 font-display text-base font-semibold shadow-toy">
        <span aria-hidden="true">💘</span>
        Shody <span className="tabular-nums">({matchCount})</span>
      </span>
    </header>
  )
}
