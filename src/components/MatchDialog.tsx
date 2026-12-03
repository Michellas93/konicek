import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { Horse } from '../data/horses'
import { HorseChat } from './HorseChat'

type MatchDialogProps = {
  horse: Horse | null
  onClose: () => void
}

const primaryButton =
  'w-full rounded-pill border-[3px] border-ink bg-cherry px-5 py-3 font-display text-xl font-semibold text-white shadow-toy motion-safe:transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none'

export function MatchDialog({ horse, onClose }: MatchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [shownHorse, setShownHorse] = useState(horse)

  if (horse && horse !== shownHorse) {
    setShownHorse(horse)
    setChatOpen(false)
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (horse && !dialog.open) dialog.showModal()
    if (!horse && dialog.open) dialog.close()
  }, [horse])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="match-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm overflow-y-auto wide:max-w-md rounded-card border-[3px] border-ink bg-cream p-0 text-ink shadow-toy-lg backdrop:bg-ink/60"
    >
      {shownHorse &&
        (chatOpen ? (
          <HorseChat horse={shownHorse} onClose={onClose} />
        ) : (
          <motion.div
            key={shownHorse.id}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="flex flex-col items-center gap-5 px-6 pt-7 pb-6 text-center short:gap-2 short:pt-4 short:pb-3"
          >
            <h2 id="match-title" className="font-display text-4xl font-bold short:text-3xl">
              Je to shoda! <span aria-hidden="true">💘</span>
            </h2>
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="grid size-28 place-items-center rounded-pill border-[3px] border-ink bg-sun font-display text-3xl font-bold short:size-20 short:text-2xl">
                TY
              </span>
              <img
                src={shownHorse.photoUrl}
                alt=""
                className="size-28 rounded-pill border-[3px] border-ink bg-hay object-cover object-[50%_40%] short:size-20"
              />
            </div>
            <p className="text-lg text-balance">
              Ty a {shownHorse.name} se máte rádi. Kopyto na srdce!
            </p>
            <div className="flex w-full flex-col items-center gap-2">
              <button type="button" className={primaryButton} onClick={() => setChatOpen(true)}>
                Napsat zprávu
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 px-3 py-1 font-bold underline decoration-2 underline-offset-4"
              >
                Hledat dál
              </button>
            </div>
          </motion.div>
        ))}
    </dialog>
  )
}
