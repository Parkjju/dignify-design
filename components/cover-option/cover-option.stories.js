import { CoverOption } from './cover-option.js'
import spec from './cover-option.md?raw'
import { docs, COVERS } from '../_story.js'

export default {
  title: 'Components/Inputs/CoverOption', tags: ['autodocs'], parameters: docs(spec),
  render: CoverOption, argTypes: { art: { control: 'select', options: [...COVERS, 'ph-1', 'ph-2', 'ph-3', 'ph-4', 'ph-5'] } },
  args: { art: 'a-seasons', title: 'seasons', artist: 'wave to earth', selected: false, add: false, edit: false, size: 80 },
}
export const Album = {}
export const Selected = { args: { selected: true } }
export const Photo = { args: { art: 'ph-1', title: '', artist: '' } }
export const Add = { args: { add: true, title: '', artist: '' } }
export const Edit = { args: { edit: true, size: 96, title: '', artist: '' } }
