import { element } from './element.ts'

const box = () => document.getElementById('tooltip')!

function place(x: number, y: number) {
  const tip = box()
  const left = Math.min(x + 12, window.innerWidth - tip.offsetWidth - 8)
  const above = y - tip.offsetHeight - 12
  tip.style.left = `${Math.max(8, left)}px`
  tip.style.top = `${above < 8 ? y + 16 : above}px`
}

/** Shows a value and its label on hover and keyboard focus. */
export function tooltip(target: HTMLElement, value: string, label: string) {
  const show = (x: number, y: number) => {
    box().replaceChildren(element('strong', {}, value), element('span', {}, label))
    box().hidden = false
    place(x, y)
  }
  const hide = () => (box().hidden = true)
  target.addEventListener('pointermove', (event) => show(event.clientX, event.clientY))
  target.addEventListener('pointerleave', hide)
  target.addEventListener('focus', () => {
    const { left, top, width } = target.getBoundingClientRect()
    show(left + width / 2, top)
  })
  target.addEventListener('blur', hide)
}
