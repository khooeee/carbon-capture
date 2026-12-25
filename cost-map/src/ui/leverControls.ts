import type { Lever, Values } from '../model/types.ts'
import { element } from './element.ts'
import { withUnit } from './format.ts'

/** Draws a slider for each lever. Dragging one updates `values` and calls `onChange`. */
export function leverControls(levers: Lever[], values: Values, onChange: () => void): HTMLElement[] {
  return levers.map((lever) => {
    const readout = element('output', { for: lever.id })
    const slider = element('input', {
      id: lever.id,
      type: 'range',
      min: String(lever.min),
      max: String(lever.max),
      step: 'any',
      'aria-describedby': `${lever.id}-help`,
    })
    const refresh = () => {
      const text = withUnit(values[lever.id]!, lever.unit)
      readout.textContent = text
      slider.setAttribute('aria-valuetext', text)
    }
    slider.value = String(values[lever.id])
    slider.addEventListener('input', () => {
      const steps = Math.round((Number(slider.value) - lever.min) / lever.step)
      values[lever.id] = Math.min(lever.max, Number((lever.min + steps * lever.step).toFixed(4)))
      refresh()
      onChange()
    })
    slider.addEventListener('keydown', (event) => {
      const direction = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]
      if (!direction) return
      event.preventDefault()
      const jump = Math.max(lever.step, (lever.max - lever.min) / 100)
      slider.value = String(values[lever.id]! + direction * jump)
      slider.dispatchEvent(new Event('input'))
    })
    refresh()
    return element(
      'div',
      { class: 'lever' },
      element('div', { class: 'lever-top' }, element('label', { for: lever.id }, lever.label), readout),
      slider,
      element('p', { id: `${lever.id}-help` }, lever.help),
      element(
        'details',
        {},
        element('summary', {}, `Starts at ${withUnit(lever.base, lever.unit)}`),
        element('p', {}, `Source: ${lever.source}.`),
        ...(lever.assumption ? [element('p', {}, `Our assumption: ${lever.assumption}`)] : []),
      ),
    )
  })
}
