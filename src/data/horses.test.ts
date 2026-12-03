import { describe, expect, it } from 'vitest'
import { horses } from './horses'

describe('data koní', () => {
  it('obsahuje aspoň jednoho koně', () => {
    expect(horses.length).toBeGreaterThan(0)
  })

  it('má unikátní id', () => {
    const ids = horses.map((horse) => horse.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it.each(horses.map((horse) => [horse.id, horse] as const))('%s má vyplněné údaje', (_, horse) => {
    expect(horse.name.trim()).not.toBe('')
    expect(horse.breed.trim()).not.toBe('')
    expect(horse.bio.trim()).not.toBe('')
    expect(horse.age).toBeGreaterThan(0)
    expect(horse.distanceKm).toBeGreaterThan(0)
    expect(typeof horse.likesYou).toBe('boolean')
    expect(horse.interests).toHaveLength(3)
    expect([...horse.bio].length).toBeLessThanOrEqual(90)
  })

  it.each(horses.map((horse) => [horse.id, horse] as const))(
    '%s má existující obrázek pojmenovaný podle id',
    (id, horse) => {
      expect(horse.photo).toBe(`kone/${id}.svg`)
      expect(horse.photoUrl).not.toBe('')
    },
  )
})
