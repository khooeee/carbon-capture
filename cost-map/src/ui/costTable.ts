import type { Cost, Method } from '../model/types.ts'
import { element } from './element.ts'
import { dollars } from './format.ts'
import { parts } from './parts.ts'

/** The comparison chart's numbers as a table. */
export function costTable(rows: { method: Method; cost: Cost }[]): HTMLElement {
  const head = element('tr', {}, element('th', { scope: 'col' }, 'Dollars per net ton'))
  for (const { method } of rows) head.append(element('th', { scope: 'col' }, method.name))
  const body = element('tbody')
  const addRow = (name: string, cell: (cost: Cost) => string) => {
    const row = element('tr', {}, element('th', { scope: 'row' }, name))
    for (const { cost } of rows) row.append(element('td', {}, cell(cost)))
    body.append(row)
  }
  for (const part of parts) {
    addRow(part.name, (cost) => (cost.total === null ? '–' : dollars(cost.parts[part.id] ?? 0)))
  }
  addRow('Total', (cost) => (cost.total === null ? 'Removes nothing' : dollars(cost.total)))
  return element('div', { class: 'table' }, element('table', {}, element('thead', {}, head), body))
}
