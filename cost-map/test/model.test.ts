import assert from 'node:assert/strict'
import { test } from 'node:test'
import { methods } from '../src/data/methods.ts'
import { sharedLevers } from '../src/data/sharedLevers.ts'
import { solidSorbent } from '../src/data/solidSorbent.ts'
import { netCost } from '../src/model/netCost.ts'
import { rankImprovements } from '../src/model/rankImprovements.ts'
import { startingValues } from '../src/model/startingValues.ts'

const start = startingValues([...sharedLevers, ...methods.flatMap((method) => method.levers)])

test('own emissions raise the cost of each net ton', () => {
  assert.equal(netCost({ energy: 80 }, 0.2).total, 100)
  assert.equal(netCost({ energy: 80 }, 1).total, null)
})

test('solid sorbent on average US grid power emits more than it captures', () => {
  const cost = solidSorbent.cost({ ...start, powerCarbon: 356 })
  assert.ok(cost.emitted > 1)
  assert.equal(cost.total, null)
})

test('parts add up to the total', () => {
  for (const method of methods) {
    const { parts, total } = method.cost(start)
    const sum = Object.values(parts).reduce((a, b) => a + b, 0)
    assert.ok(Math.abs(sum - total!) < 1e-6, method.name)
  }
})

test('improvements are sorted, and all together beat any single one', () => {
  for (const method of methods) {
    const { improvements, allTogether } = rankImprovements(method, sharedLevers, start)
    assert.ok(improvements.length > 0, method.name)
    const savings = improvements.map((item) => item.saving)
    assert.deepEqual(savings, savings.toSorted((a, b) => b - a))
    assert.ok(allTogether! <= method.cost(start).total! - savings[0]!)
  }
})

test('lever ids are unique and their values fit on the slider', () => {
  const levers = [...sharedLevers, ...methods.flatMap((method) => method.levers)]
  assert.equal(new Set(levers.map((lever) => lever.id)).size, levers.length)
  for (const lever of levers) {
    for (const value of [lever.base, lever.better?.value ?? lever.base]) {
      assert.ok(value >= lever.min && value <= lever.max, lever.id)
    }
  }
})
