import { Marquee } from './marquee.js'
import spec from './marquee.md?raw'
import { docs, onDark } from '../_story.js'

export default {
  title: 'Components/Content/Marquee', tags: ['autodocs'], parameters: docs(spec), decorators: onDark(),
  render: a => `<div style="width:${a.width}px;font-size:${a.size}px;font-weight:${a.weight};color:#fff">${Marquee(a)}</div>`,
  args: { text: 'Farewell to Arms! + Hymn for the Cradle', width: 253, size: 15, weight: 500, delay: 0, speed: 30, pause: 1.5 },
}
export const Overflowing = {}
export const Fits = { args: { text: 'LOVE YA!' } }
