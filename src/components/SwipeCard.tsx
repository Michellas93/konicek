import { motion, useMotionValue, useTransform, type PanInfo } from 'motion/react'
import type { Horse } from '../data/horses'
import { decisionFromDrag } from '../lib/gesture'
import type { Decision } from '../lib/swipe'
import { HorseCard } from './HorseCard'

export type ExitDirection = 1 | -1

type SwipeCardProps = {
  horse: Horse
  isTop: boolean
  onDecide: (decision: Decision) => void
}

const variants = {
  waiting: { scale: 0.94, y: 14 },
  top: { scale: 1, y: 0 },
  exit: (direction: ExitDirection) => ({
    x: direction * 700,
    rotate: direction * 24,
    opacity: 0,
    zIndex: 3,
    transition: { duration: 0.35, ease: 'easeIn' as const },
  }),
}

export function SwipeCard({ horse, isTop, onDecide }: SwipeCardProps) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-300, 0, 300], [-14, 0, 14])
  const likeOpacity = useTransform(x, [20, 100], [0, 1])
  const nopeOpacity = useTransform(x, [-100, -20], [1, 0])

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const decision = decisionFromDrag(info.offset.x, info.velocity.x)
    if (decision) onDecide(decision)
  }

  return (
    <motion.div
      className={`absolute inset-0 select-none ${isTop ? 'cursor-grab active:cursor-grabbing' : ''}`}
      style={{ x, rotate, zIndex: isTop ? 2 : 1 }}
      variants={variants}
      initial="waiting"
      animate={isTop ? 'top' : 'waiting'}
      exit="exit"
      drag={isTop ? 'x' : false}
      dragSnapToOrigin
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      aria-hidden={!isTop}
      inert={!isTop}
    >
      <HorseCard horse={horse} />
      <motion.span
        aria-hidden="true"
        style={{ opacity: likeOpacity }}
        className="pointer-events-none absolute top-6 left-5 -rotate-12 rounded-pill border-4 border-cherry bg-white px-4 py-1 font-display text-3xl font-bold text-cherry"
      >
        ANO ♥
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: nopeOpacity }}
        className="pointer-events-none absolute top-6 right-5 rotate-12 rounded-pill border-4 border-ink bg-white px-4 py-1 font-display text-3xl font-bold text-ink"
      >
        NE ✕
      </motion.span>
    </motion.div>
  )
}
