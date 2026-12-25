import type { Lever, Method, Values } from './types.ts'

export interface Improvement {
  lever: Lever
  from: number
  to: number
  /** Dollars per net ton saved by this change alone. */
  saving: number
}

export interface Ranking {
  improvements: Improvement[]
  /** Cost with every improvement at once, or null if it still removes nothing. */
  allTogether: number | null
}

/** Moves each lever to its best published value, one at a time, and sorts by dollars saved. */
export function rankImprovements(method: Method, shared: Lever[], values: Values): Ranking {
  const now = method.cost(values).total
  const levers = [...method.levers, ...shared.filter((lever) => method.uses.includes(lever.id))]
  const improved: Values = { ...values }
  const improvements: Improvement[] = []
  for (const lever of levers) {
    if (!lever.better) continue
    const from = values[lever.id]!
    const to = lever.better.value
    const then = method.cost({ ...values, [lever.id]: to }).total
    const saving = then === null ? 0 : (now ?? Infinity) - then
    if (saving <= 0) continue
    improved[lever.id] = to
    improvements.push({ lever, from, to, saving })
  }
  improvements.sort((a, b) => b.saving - a.saving)
  return { improvements, allTogether: method.cost(improved).total }
}
