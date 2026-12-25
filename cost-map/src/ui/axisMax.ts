/** Rounds up to 1, 2 or 5 times a power of ten, so axis ticks are clean numbers. */
export function axisMax(largest: number): number {
  const power = 10 ** Math.floor(Math.log10(Math.max(largest, 1)))
  const factor = [1, 2, 5, 10].find((step) => step * power >= largest)!
  return factor * power
}
