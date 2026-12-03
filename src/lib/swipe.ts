export type Decision = 'like' | 'nope'

export type SwipeState = {
  decisions: Record<string, Decision>
  matches: string[]
}

type Decidable = { id: string; likesYou: boolean }

export const initialSwipeState: SwipeState = { decisions: {}, matches: [] }

export function decide(
  state: SwipeState,
  horse: Decidable,
  decision: Decision,
): { state: SwipeState; isMatch: boolean } {
  if (state.decisions[horse.id]) return { state, isMatch: false }

  // Shoda, kterou už máš, se znovu neslaví.
  const isMatch = decision === 'like' && horse.likesYou && !state.matches.includes(horse.id)
  return {
    isMatch,
    state: {
      decisions: { ...state.decisions, [horse.id]: decision },
      matches: isMatch ? [...state.matches, horse.id] : state.matches,
    },
  }
}

/** Koně, o kterých ještě není rozhodnuto. Se shodami už se znovu neseznamuješ ani po restartu. */
export function remainingHorses<T extends { id: string }>(horses: T[], state: SwipeState): T[] {
  return horses.filter((horse) => !state.decisions[horse.id] && !state.matches.includes(horse.id))
}

export function matchedHorses<T extends { id: string }>(horses: T[], state: SwipeState): T[] {
  const byId = new Map(horses.map((horse) => [horse.id, horse]))
  return state.matches.flatMap((id) => byId.get(id) ?? [])
}

export function restart(state: SwipeState): SwipeState {
  return { decisions: {}, matches: state.matches }
}

/** Kolik prázdných kroužků „na další lásku“ ukázat v seznamu shod: jen když ještě zbývají koně. */
export function upcomingSlots(remainingCount: number, max = 2): number {
  return Math.max(0, Math.min(max, remainingCount))
}
