import { describe, expect, it } from 'vitest'
import { decisionFromDrag, decisionFromKey, FLICK_MIN_DISTANCE, SWIPE_DISTANCE } from './gesture'

describe('decisionFromDrag', () => {
  it('dost daleko doprava je ano, doleva ne', () => {
    expect(decisionFromDrag(SWIPE_DISTANCE, 0)).toBe('like')
    expect(decisionFromDrag(-SWIPE_DISTANCE, 0)).toBe('nope')
  })

  it('kousek bez švihu kartu vrátí', () => {
    expect(decisionFromDrag(SWIPE_DISTANCE - 1, 100)).toBeNull()
    expect(decisionFromDrag(0, 0)).toBeNull()
  })

  it('rychlý švih stačí i na kratší vzdálenost', () => {
    expect(decisionFromDrag(FLICK_MIN_DISTANCE, 900)).toBe('like')
    expect(decisionFromDrag(-FLICK_MIN_DISTANCE, -900)).toBe('nope')
  })

  it('švih proti směru tažení ani krátké cuknutí se nepočítá', () => {
    expect(decisionFromDrag(FLICK_MIN_DISTANCE, -900)).toBeNull()
    expect(decisionFromDrag(FLICK_MIN_DISTANCE - 1, 2000)).toBeNull()
  })
})

describe('decisionFromKey', () => {
  it('šipky rozhodují, ostatní klávesy ne', () => {
    expect(decisionFromKey('ArrowRight')).toBe('like')
    expect(decisionFromKey('ArrowLeft')).toBe('nope')
    expect(decisionFromKey('ArrowUp')).toBeNull()
    expect(decisionFromKey('Enter')).toBeNull()
  })
})
