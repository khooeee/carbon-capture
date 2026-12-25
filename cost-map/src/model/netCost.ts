import type { Cost, PartId } from './types.ts'

/**
 * Turns cost per captured ton into cost per net ton.
 * A method that emits 0.2 t per ton captured must capture 1.25 t to remove one,
 * so the extra shows up as its own part.
 */
export function netCost(gross: Partial<Record<PartId, number>>, emitted: number): Cost {
  if (emitted >= 1) return { parts: {}, emitted, total: null }
  const captured = Object.values(gross).reduce((sum, part) => sum + part, 0)
  const total = captured / (1 - emitted)
  return { parts: { ...gross, emissions: total - captured }, emitted, total }
}
