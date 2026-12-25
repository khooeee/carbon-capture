import { methods } from './data/methods.ts'
import { sharedLevers } from './data/sharedLevers.ts'
import { sources } from './data/sources.ts'
import { rankImprovements } from './model/rankImprovements.ts'
import { startingValues } from './model/startingValues.ts'
import { comparisonChart } from './ui/comparisonChart.ts'
import { element } from './ui/element.ts'
import { leverControls } from './ui/leverControls.ts'
import { rankingChart } from './ui/rankingChart.ts'

const byId = (id: string) => document.getElementById(id)!
const start = () => startingValues([...sharedLevers, ...methods.flatMap((method) => method.levers)])

let values = start()
let selected = methods[0]!

function drawCharts() {
  const rows = methods.map((method) => ({ method, cost: method.cost(values) }))
  const tableOpen = byId('compare').querySelector('details')?.open ?? false
  byId('compare').replaceChildren(
    ...comparisonChart({ rows, selected: selected.id, tableOpen, onSelect: select }),
  )
  const ranking = rankImprovements(selected, sharedLevers, values)
  byId('ranking').replaceChildren(...rankingChart(ranking, selected.cost(values).total))
}

function drawMethod() {
  byId('method-title').textContent = selected.name
  byId('method-summary').textContent = selected.summary
  byId('method-levers').replaceChildren(...leverControls(selected.levers, values, drawCharts))
  byId('caveats').replaceChildren(...selected.caveats.map((caveat) => element('li', {}, caveat)))
}

function select(id: string) {
  selected = methods.find((method) => method.id === id)!
  drawMethod()
  drawCharts()
  byId('compare').querySelector<HTMLElement>('[aria-pressed="true"]')?.focus()
}

function drawAll() {
  byId('shared').replaceChildren(...leverControls(sharedLevers, values, drawCharts))
  drawMethod()
  drawCharts()
}

byId('reset').addEventListener('click', () => {
  values = start()
  drawAll()
})
byId('sources').replaceChildren(
  ...Object.values(sources).map(({ title, year, url }) =>
    element('li', {}, element('a', { href: url, target: '_blank', rel: 'noreferrer' }, title), ` (${year})`),
  ),
)
drawAll()
