import { useState } from 'react'
import { DecisionButtons } from './components/DecisionButtons'
import { Header } from './components/Header'
import { HorseCard } from './components/HorseCard'
import { horses } from './data/horses'

export default function App() {
  // Dočasně jen listujeme koně dokola; skutečné rozhodování a shody přijdou v kroku 3.
  const [index, setIndex] = useState(0)
  const horse = horses[index % horses.length]
  const showNext = () => setIndex((current) => current + 1)

  return (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="mx-auto flex h-dvh max-h-[56rem] min-h-[34rem] w-full max-w-md flex-col gap-4 px-4 pt-4 pb-6 short:gap-3 short:pt-3 short:pb-4">
        <Header matchCount={0} />
        <main className="min-h-0 flex-1">
          <HorseCard key={horse.id} horse={horse} />
        </main>
        <DecisionButtons horseName={horse.name} onNope={showNext} onLike={showNext} />
      </div>
    </div>
  )
}
