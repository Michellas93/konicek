import { initialSwipeState, type Decision, type SwipeState } from './swipe'

export const STORAGE_KEY = 'konicek:v1'

type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem'>

function isDecision(value: unknown): value is Decision {
  return value === 'like' || value === 'nope'
}

export function loadSwipeState(
  storage: KeyValueStorage | undefined,
  knownIds: ReadonlySet<string>,
): SwipeState {
  try {
    const raw = storage?.getItem(STORAGE_KEY)
    if (!raw) return initialSwipeState

    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return initialSwipeState
    const { decisions, matches } = parsed as Record<string, unknown>

    const cleanDecisions: Record<string, Decision> = {}
    if (typeof decisions === 'object' && decisions !== null) {
      for (const [id, decision] of Object.entries(decisions)) {
        if (knownIds.has(id) && isDecision(decision)) cleanDecisions[id] = decision
      }
    }

    const cleanMatches = Array.isArray(matches)
      ? [
          ...new Set(
            matches.filter((id): id is string => typeof id === 'string' && knownIds.has(id)),
          ),
        ]
      : []

    return { decisions: cleanDecisions, matches: cleanMatches }
  } catch {
    return initialSwipeState
  }
}

export function saveSwipeState(storage: KeyValueStorage | undefined, state: SwipeState): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Plné nebo zakázané úložiště (anonymní okno) appku nesmí shodit.
  }
}

export function browserStorage(): KeyValueStorage | undefined {
  try {
    return window.localStorage
  } catch {
    return undefined
  }
}
