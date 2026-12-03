import type { Decision } from './swipe'

export const SWIPE_DISTANCE = 110
export const SWIPE_VELOCITY = 600
export const FLICK_MIN_DISTANCE = 60

export function decisionFromDrag(offsetX: number, velocityX: number): Decision | null {
  const farEnough = Math.abs(offsetX) >= SWIPE_DISTANCE
  const flicked =
    Math.abs(velocityX) >= SWIPE_VELOCITY &&
    Math.abs(offsetX) >= FLICK_MIN_DISTANCE &&
    Math.sign(velocityX) === Math.sign(offsetX)

  if (!farEnough && !flicked) return null
  return offsetX > 0 ? 'like' : 'nope'
}

export function decisionFromKey(key: string): Decision | null {
  if (key === 'ArrowRight') return 'like'
  if (key === 'ArrowLeft') return 'nope'
  return null
}
