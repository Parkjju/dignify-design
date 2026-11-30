import { PickTrackRow } from './pick-track-row.js'
import spec from './pick-track-row.md?raw'
import { docs, onDark, COVERS } from '../_story.js'

export default {
  title: 'Components/Content/PickTrackRow', tags: ['autodocs'], parameters: docs(spec), decorators: [...onDark(), s => `<div style="width:361px">${s()}</div>`],
  render: PickTrackRow, argTypes: { cover: { control: 'select', options: COVERS } },
  args: { cover: 'a-farewell', title: 'Farewell to Arms! + Hymn for the Cradle', artist: '잔나비', delay: 0 },
}
export const LongTitle = {}
export const Fits = { args: { cover: 'a-loveya', title: 'LOVE YA!', artist: '혁오' } }
