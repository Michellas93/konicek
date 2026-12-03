import { describe, expect, it } from 'vitest'
import { formatAge, formatDistance, formatMatchCount, formatNumber } from './format'

const nbsp = ' '

describe('formatNumber', () => {
  it('odděluje tisíce pevnou mezerou', () => {
    expect(formatNumber(1840)).toBe(`1${nbsp}840`)
  })

  it('používá desetinnou čárku', () => {
    expect(formatNumber(2.5)).toBe('2,5')
  })
})

describe('formatDistance', () => {
  it('pod kilometr ukazuje metry', () => {
    expect(formatDistance(0.2)).toBe('200 m od tebe')
  })

  it('jinak ukazuje kilometry', () => {
    expect(formatDistance(3)).toBe('3 km od tebe')
    expect(formatDistance(1840)).toBe(`1${nbsp}840 km od tebe`)
  })
})

describe('formatAge', () => {
  it.each([
    [1, '1 rok'],
    [2, '2 roky'],
    [4, '4 roky'],
    [5, '5 let'],
    [14, '14 let'],
    [3200, `3${nbsp}200 let`],
  ])('%i → %s', (age, expected) => {
    expect(formatAge(age)).toBe(expected)
  })
})

describe('formatMatchCount', () => {
  it.each([
    [0, '0 shod'],
    [1, '1 shodu'],
    [3, '3 shody'],
    [5, '5 shod'],
    [12, '12 shod'],
  ])('%i → %s', (count, expected) => {
    expect(formatMatchCount(count)).toBe(expected)
  })
})
