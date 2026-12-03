import { describe, expect, it } from 'vitest'
import { loadSwipeState, saveSwipeState, STORAGE_KEY } from './storage'
import { initialSwipeState } from './swipe'

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  }
}

const brokenStorage = {
  getItem: () => {
    throw new Error('úložiště zakázané')
  },
  setItem: () => {
    throw new Error('úložiště plné')
  },
}

const knownIds = new Set(['bara', 'pepik'])

describe('ukládání stavu', () => {
  it('bez uloženého stavu začíná od nuly', () => {
    expect(loadSwipeState(memoryStorage(), knownIds)).toEqual(initialSwipeState)
  })

  it('uložený stav se po načtení vrátí beze změny', () => {
    const storage = memoryStorage()
    const state = {
      decisions: { bara: 'like' as const, pepik: 'nope' as const },
      matches: ['bara'],
    }
    saveSwipeState(storage, state)
    expect(loadSwipeState(storage, knownIds)).toEqual(state)
  })

  it.each(['tohle není JSON', 'null', '42', '[]', '{"decisions":"seno","matches":"oves"}'])(
    'rozbitá data %s vrátí čistý stav',
    (raw) => {
      expect(loadSwipeState(memoryStorage({ [STORAGE_KEY]: raw }), knownIds)).toEqual(
        initialSwipeState,
      )
    },
  )

  it('zahodí neznámé koně, neplatná rozhodnutí a duplicitní shody', () => {
    const raw = JSON.stringify({
      decisions: { bara: 'like', pepik: 'mozna', zmizely: 'like' },
      matches: ['bara', 'bara', 'zmizely', 7],
    })
    expect(loadSwipeState(memoryStorage({ [STORAGE_KEY]: raw }), knownIds)).toEqual({
      decisions: { bara: 'like' },
      matches: ['bara'],
    })
  })

  it('nefunkční úložiště appku neshodí', () => {
    expect(loadSwipeState(brokenStorage, knownIds)).toEqual(initialSwipeState)
    expect(() => saveSwipeState(brokenStorage, initialSwipeState)).not.toThrow()
  })

  it('bez úložiště (undefined) funguje taky', () => {
    expect(loadSwipeState(undefined, knownIds)).toEqual(initialSwipeState)
    expect(() => saveSwipeState(undefined, initialSwipeState)).not.toThrow()
  })
})
