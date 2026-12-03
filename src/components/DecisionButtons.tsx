type DecisionButtonsProps = {
  horseName: string
  onNope: () => void
  onLike: () => void
}

const baseButton =
  'grid size-18 short:size-15 tall:not-short:size-22 place-items-center rounded-pill border-[3px] border-ink shadow-toy-lg motion-safe:transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none'

export function DecisionButtons({ horseName, onNope, onLike }: DecisionButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-10 tall:not-short:gap-16">
      <button
        type="button"
        onClick={onNope}
        aria-label={`Ne, ${horseName} mě nebere`}
        className={`${baseButton} bg-white text-ink`}
      >
        <svg viewBox="0 0 24 24" className="size-8 tall:not-short:size-10" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <button
        type="button"
        onClick={onLike}
        aria-label={`Ano, ${horseName} se mi líbí`}
        className={`${baseButton} bg-cherry text-white`}
      >
        <svg viewBox="0 0 24 24" className="size-9 tall:not-short:size-11" aria-hidden="true">
          <path
            d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3.1 4.5 6.9 4.5c2.1 0 3.6 1.1 5.1 3 1.5-1.9 3-3 5.1-3 3.8 0 5.9 3.9 4.5 7.2C19.5 16.4 12 21 12 21z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  )
}
