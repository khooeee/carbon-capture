import assert from 'node:assert/strict'
import { test } from 'node:test'
import { liquidSolvent } from '../src/data/liquidSolvent.ts'
import { mineralBuildFromStudy, mineralLooping } from '../src/data/mineralLooping.ts'
import { rockWeathering } from '../src/data/rockWeathering.ts'
import { sharedLevers } from '../src/data/sharedLevers.ts'
import { solidSorbent } from '../src/data/solidSorbent.ts'
import { startingValues } from '../src/model/startingValues.ts'
import type { Method, Values } from '../src/model/types.ts'
import { yearlyCharge } from '../src/model/yearlyCharge.ts'

const at = (method: Method, changes: Values) =>
  method.cost({ ...startingValues([...sharedLevers, ...method.levers]), ...changes })

const near = (actual: number | null | undefined, expected: number, share: number) =>
  assert.ok(actual != null && Math.abs(actual / expected - 1) <= share, `${actual} is not within ${share * 100}% of ${expected}`)

/** The yearly return at which our 25-year payback matches NETL's 7.07% x 1.093 charge. */
function netlReturn(): number {
  let low = 0
  let high = 20
  while (high - low > 1e-6) {
    const middle = (low + high) / 2
    if (yearlyCharge(middle) < 0.0707 * 1.093) low = middle
    else high = middle
  }
  return low
}

test("liquid solvent matches NETL's $292.5 (2020 dollars) on NETL's assumptions", () => {
  const cost = at(liquidSolvent, { returnRate: netlReturn(), gasCarbon: 0 })
  const in2019 = 255.7 / 258.8
  // Fuel and storage prices are inputs here, so only the rest was converted to 2019 dollars.
  near(cost.total, (292.5 - 46.2 - 15.6) * in2019 + 46.2 + 15.6, 0.005)
})

test("solid sorbent matches NETL's $475.4 on NETL's assumptions", () => {
  const cost = at(solidSorbent, { returnRate: netlReturn(), powerCarbon: 0, sorbentPrice: 0.2, sorbentLife: 0.5 })
  near(cost.total, 475.4, 0.005)
})

test("mineral looping parts fall inside the study's ranges for a plant near 1 Mt", () => {
  near(1840, mineralBuildFromStudy, 0.001)
  const { parts } = at(mineralLooping, { powerPrice: 28 * 3.6, powerCarbon: 1.9 * 3.6, gasPrice: 3.2, storagePrice: 12.4 })
  const within = (value: number, low: number, high: number) => assert.ok(value >= low && value <= high, `${value} not in ${low}-${high}`)
  within(parts.build!, 122, 454)
  within(parts.running!, 76, 92)
  within(parts.energy! + parts.materials! + parts.storage!, 48, 146)
  within(parts.emissions!, 31, 88)
})

test("rock weathering lands within 15% of the study's $160 for the US", () => {
  near(at(rockWeathering, {}).total, 160.3, 0.15)
})
