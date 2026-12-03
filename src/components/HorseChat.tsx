import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Horse } from '../data/horses'
import { pickReply } from '../lib/chat'

type HorseChatProps = {
  horse: Horse
  onClose: () => void
}

type Message = { id: number; from: 'you' | 'horse'; text: string }

export function HorseChat({ horse, onClose }: HorseChatProps) {
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: 0, from: 'horse', text: `Íhaha! Tady ${horse.name}. Konečně shoda! 🐴` },
  ])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const logRef = useRef<HTMLOListElement>(null)
  const timers = useRef<number[]>([])
  const nextId = useRef(1)

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), [])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, typing])

  const send = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    setMessages((current) => [...current, { id: nextId.current++, from: 'you', text }])
    setDraft('')
    setTyping(true)

    const timer = window.setTimeout(
      () => {
        setMessages((current) => {
          const lastReply = current.findLast((message) => message.from === 'horse')?.text
          return [...current, { id: nextId.current++, from: 'horse', text: pickReply(lastReply) }]
        })
        setTyping(false)
      },
      700 + Math.random() * 700,
    )
    timers.current.push(timer)
  }

  return (
    <div className="flex max-h-[min(36rem,85dvh)] flex-col">
      <div className="flex items-center gap-3 border-b-[3px] border-ink px-4 py-3 short:py-2">
        <img
          src={horse.photoUrl}
          alt=""
          className="size-11 rounded-pill border-2 border-ink bg-hay object-cover object-[50%_40%]"
        />
        <h2 id="match-title" className="flex-1 font-display text-2xl font-bold">
          {horse.name}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 rounded-pill border-2 border-ink bg-white px-4 py-1 font-bold"
        >
          Zavřít
        </button>
      </div>

      <ol
        ref={logRef}
        role="log"
        aria-label={`Chat s koněm ${horse.name}`}
        className="flex min-h-56 flex-1 flex-col short:min-h-16 gap-2 overflow-y-auto px-4 py-4"
      >
        {messages.map((message) => (
          <li
            key={message.id}
            className={`max-w-[85%] rounded-card border-2 border-ink px-4 py-2 leading-snug ${
              message.from === 'you' ? 'self-end bg-sun' : 'self-start bg-white'
            }`}
          >
            <span className="sr-only">{message.from === 'you' ? 'Ty: ' : `${horse.name}: `}</span>
            {message.text}
          </li>
        ))}
      </ol>
      <p className="h-6 px-4 text-sm text-ink-soft" aria-hidden="true">
        {typing && `${horse.name} píše kopytem…`}
      </p>

      <form onSubmit={send} className="flex gap-2 border-t-[3px] border-ink p-3">
        <label htmlFor="chat-input" className="sr-only">
          Zpráva pro koně {horse.name}
        </label>
        <input
          id="chat-input"
          autoFocus
          autoComplete="off"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Napiš něco hezkého…"
          className="min-w-0 flex-1 rounded-pill border-2 border-ink bg-white px-4 py-2"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="rounded-pill border-2 border-ink bg-cherry px-4 py-2 font-bold text-white disabled:opacity-50"
        >
          Poslat
        </button>
      </form>
    </div>
  )
}
