import type { Lever, Values } from './types.ts'

export function startingValues(levers: Lever[]): Values {
  return Object.fromEntries(levers.map((lever) => [lever.id, lever.base]))
}
