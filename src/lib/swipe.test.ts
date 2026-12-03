import { describe, expect, it } from 'vitest'
import {
  decide,
  initialSwipeState,
  matchedHorses,
  remainingHorses,
  restart,
  upcomingSlots,
} from './swipe'

const bara = { id: 'bara', likesYou: true }
const pepik = { id: 'pepik', likesYou: false }
const herd = [bara, pepik]

describe('decide', () => {
  it('♥ koni, který tě chce, je shoda', () => {
    const { state, isMatch } = decide(initialSwipeState, bara, 'like')
    expect(isMatch).toBe(true)
    expect(state.matches).toEqual(['bara'])
    expect(state.decisions).toEqual({ bara: 'like' })
  })

  it('♥ koni, který tě nechce, shoda není', () => {
    const { state, isMatch } = decide(initialSwipeState, pepik, 'like')
    expect(isMatch).toBe(false)
    expect(state.matches).toEqual([])
    expect(state.decisions).toEqual({ pepik: 'like' })
  })

  it('✕ není shoda ani u koně, který tě chce', () => {
    const { state, isMatch } = decide(initialSwipeState, bara, 'nope')
    expect(isMatch).toBe(false)
    expect(state.matches).toEqual([])
    expect(state.decisions).toEqual({ bara: 'nope' })
  })

  it('o jednom koni se nedá rozhodnout dvakrát', () => {
    const first = decide(initialSwipeState, bara, 'nope').state
    const second = decide(first, bara, 'like')
    expect(second.isMatch).toBe(false)
    expect(second.state).toBe(first)
  })

  it('nemění původní stav', () => {
    decide(initialSwipeState, bara, 'like')
    expect(initialSwipeState).toEqual({ decisions: {}, matches: [] })
  })
})

describe('remainingHorses', () => {
  it('vynechá koně, o kterých už je rozhodnuto', () => {
    const { state } = decide(initialSwipeState, bara, 'nope')
    expect(remainingHorses(herd, state)).toEqual([pepik])
  })

  it('vynechá koně ve shodě, i když o nich rozhodnutí chybí', () => {
    const state = { decisions: {}, matches: ['bara'] }
    expect(remainingHorses(herd, state)).toEqual([pepik])
  })
})

describe('matchedHorses', () => {
  it('vrátí koně ve shodě v pořadí, jak shody vznikly, a přeskočí neznámé', () => {
    const hvezda = { id: 'hvezda', likesYou: true }
    const state = { decisions: {}, matches: ['hvezda', 'zmizely', 'bara'] }
    expect(matchedHorses([bara, pepik, hvezda], state)).toEqual([hvezda, bara])
  })
})

describe('restart', () => {
  it('zapomene rozhodnutí, ale shody nechá a koně ve shodě znovu nenabídne', () => {
    const { state } = decide(decide(initialSwipeState, bara, 'like').state, pepik, 'nope')
    const fresh = restart(state)
    expect(fresh.decisions).toEqual({})
    expect(fresh.matches).toEqual(['bara'])
    expect(remainingHorses(herd, fresh)).toEqual([pepik])
  })

  it('♥ koni, se kterým už shodu máš, se neslaví znovu ani nezdvojí', () => {
    const afterRestart = restart(decide(initialSwipeState, bara, 'like').state)
    const { state, isMatch } = decide(afterRestart, bara, 'like')
    expect(isMatch).toBe(false)
    expect(state.matches).toEqual(['bara'])
  })
})

describe('upcomingSlots', () => {
  it('ukáže nejvýš dva prázdné kroužky', () => {
    expect(upcomingSlots(10)).toBe(2)
    expect(upcomingSlots(2)).toBe(2)
  })

  it('neslibuje víc kroužků, než kolik zbývá koní', () => {
    expect(upcomingSlots(1)).toBe(1)
    expect(upcomingSlots(0)).toBe(0)
  })

  it('záporný počet bere jako nulu', () => {
    expect(upcomingSlots(-3)).toBe(0)
  })
})
