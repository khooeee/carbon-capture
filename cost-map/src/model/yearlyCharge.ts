/** Share of the build cost to pay back each year, given a yearly return in percent. */
export function yearlyCharge(returnPercent: number, years = 25): number {
  const rate = returnPercent / 100
  if (rate === 0) return 1 / years
  return rate / (1 - (1 + rate) ** -years)
}
