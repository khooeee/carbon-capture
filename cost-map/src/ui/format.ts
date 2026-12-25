const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const precise = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

export const dollars = (value: number) => `$${whole.format(value)}`

export const amount = (value: number) => precise.format(value)

/** Puts the unit where it reads naturally: "$60/MWh", "85%", "3 years". */
export function withUnit(value: number, unit: string): string {
  if (unit.startsWith('$')) return `$${amount(value)}${unit.slice(1)}`
  if (unit.startsWith('%')) return `${amount(value)}${unit}`
  return `${amount(value)} ${unit}`
}
