import type { Cost, Method } from '../model/types.ts'
import { axisMax } from './axisMax.ts'
import { costTable } from './costTable.ts'
import { element } from './element.ts'
import { dollars } from './format.ts'
import { parts } from './parts.ts'
import { tooltip } from './tooltip.ts'

const TARGET = 100

interface Options {
  rows: { method: Method; cost: Cost }[]
  selected: string
  tableOpen: boolean
  onSelect: (id: string) => void
}

/** Stacked bars of what makes up each method's cost, with the $100 target marked. */
export function comparisonChart({ rows, selected, tableOpen, onSelect }: Options): HTMLElement[] {
  const max = axisMax(Math.max(TARGET * 2, ...rows.map(({ cost }) => (cost.total ?? 0) * 1.08)))
  const percent = (value: number) => `${(value / max) * 100}%`

  const legend = element('ul', { class: 'legend' })
  for (const part of parts) legend.append(element('li', {}, element('i', { class: `part-${part.id}` }), part.name))

  const chart = element('div', { class: 'chart' })
  for (const { method, cost } of rows) {
    const button = element('button', { type: 'button', 'aria-pressed': String(method.id === selected) }, method.name)
    button.addEventListener('click', () => onSelect(method.id))
    const plot = element('div', { class: 'plot' })
    if (cost.total === null) {
      plot.append(element('span', { class: 'removes-nothing' }, 'Emits more than it removes'))
    } else {
      const bar = element('div', { class: 'stack', style: `width:${percent(cost.total)}` })
      for (const part of parts) {
        const value = cost.parts[part.id] ?? 0
        if (value < 0.5) continue
        const label = `${method.name}: ${part.name.toLowerCase()}`
        const segment = element('div', {
          class: `segment part-${part.id}`,
          style: `flex-grow:${value}`,
          tabindex: '0',
          role: 'img',
          'aria-label': `${label}, ${dollars(value)}`,
        })
        tooltip(segment, dollars(value), label)
        bar.append(segment)
      }
      plot.append(bar, element('span', { class: 'total' }, dollars(cost.total)))
    }
    chart.append(element('div', { class: 'row' }, button, plot))
  }

  const axis = element('div', { class: 'axis' })
  const lines = element('div', { class: 'lines', 'aria-hidden': 'true' })
  for (let tick = 0; tick <= 4; tick++) {
    const value = (max / 4) * tick
    axis.append(element('span', { style: `left:${percent(value)}` }, dollars(value)))
    lines.append(element('i', { style: `left:${percent(value)}` }))
  }
  lines.append(element('b', { style: `left:${percent(TARGET)}` }, element('span', {}, `Common target ${dollars(TARGET)}`)))
  chart.prepend(lines)
  chart.append(axis)

  const table = element('details', { class: 'as-table' }, element('summary', {}, 'Show as a table'), costTable(rows))
  table.open = tableOpen
  return [legend, chart, table]
}
