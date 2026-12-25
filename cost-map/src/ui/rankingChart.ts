import type { Ranking } from '../model/rankImprovements.ts'
import { element } from './element.ts'
import { amount, dollars, withUnit } from './format.ts'

/** One bar per improvement, longest saving first, then what they reach together. */
export function rankingChart({ improvements, allTogether }: Ranking, now: number | null): HTMLElement[] {
  if (improvements.length === 0) {
    return [element('p', {}, 'Every slider is already at or beyond the best published value.')]
  }
  // From a method that removes nothing, any fix that makes it work saves an unlimited amount.
  const finite = improvements.filter((item) => Number.isFinite(item.saving))
  const longest = Math.max(...finite.map((item) => item.saving), 1)
  const list = element('ol', { class: 'ranking' })
  for (const { lever, from, to, saving } of improvements) {
    const width = Number.isFinite(saving) ? (saving / longest) * 100 : 100
    list.append(
      element(
        'li',
        {},
        element(
          'div',
          { class: 'change' },
          element('strong', {}, lever.label),
          element('span', {}, `${amount(from)} → ${withUnit(to, lever.unit)}`),
        ),
        element(
          'div',
          { class: 'saving' },
          element('i', { style: `width:${width}%` }),
          element('span', {}, Number.isFinite(saving) ? `−${dollars(saving)}` : 'Starts to work'),
        ),
        element('p', {}, `${lever.better!.why} (${lever.better!.source}).`),
      ),
    )
  }
  const result =
    allTogether === null
      ? 'Even with all of these at once, it would emit more than it removes.'
      : `All of these at once: ${dollars(allTogether)} per net ton${now === null ? '' : `, down from ${dollars(now)}`}. ` +
        'That is a best case, since one project may not reach every one of them.'
  return [list, element('p', { class: 'together' }, result)]
}
