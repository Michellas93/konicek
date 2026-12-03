import type { Horse } from '../data/horses'
import { formatAge, formatDistance, formatNumber, yearsWord } from '../lib/format'

type HorseCardProps = {
  horse: Horse
}

export function HorseCard({ horse }: HorseCardProps) {
  return (
    <article
      aria-label={`${horse.name}, ${formatAge(horse.age)}`}
      tabIndex={-1}
      className="flex h-full flex-col overflow-hidden rounded-card border-[3px] border-ink bg-white shadow-toy-lg outline-none wide:flex-row wide:[container-type:size]"
    >
      <div className="relative min-h-32 flex-1 bg-hay wide:min-h-0 wide:w-[min(55cqw,72cqh)] wide:flex-none">
        <img
          src={horse.photoUrl}
          alt={`Fotka: ${horse.name}`}
          draggable={false}
          className="absolute inset-0 size-full object-cover object-[50%_60%] select-none"
        />
      </div>
      <div className="space-y-2.5 border-t-[3px] border-dashed border-ink px-5 pt-4 pb-5 short:space-y-2 short:px-4 short:pt-3 short:pb-4 wide:relative wide:flex wide:min-w-0 wide:flex-1 wide:flex-col wide:justify-center wide:overflow-y-auto wide:border-t-0 wide:border-l-[3px]">
        <h2 className="font-display text-4xl leading-none font-bold short:text-3xl">
          {horse.name}, <span className="text-carrot">{formatNumber(horse.age)}</span>
          <span className="sr-only"> {yearsWord(horse.age)}</span>
        </h2>
        <p className="font-semibold text-ink-soft">
          {horse.breed} <span aria-hidden="true">·</span>
          <span className="sr-only">,</span> {formatDistance(horse.distanceKm)}
        </p>
        <p className="leading-snug short:text-[0.95rem]">{horse.bio}</p>
        <ul aria-label="Zájmy" className="flex flex-wrap gap-2 pt-1">
          {horse.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-pill border-2 border-ink bg-sun px-3 py-0.5 text-sm font-bold"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
