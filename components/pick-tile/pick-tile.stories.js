import { PickTile } from './pick-tile.js'
import spec from './pick-tile.md?raw'
import { docs, onDark, COVERS } from '../_story.js'

export default {
  title: 'Components/Content/PickTile', tags: ['autodocs'], parameters: docs(spec), decorators: onDark(),
  render: a => `<div style="width:${{ mini: 140, rail: 185, wide: 361, grid: 174, row: 361 }[a.variant]}px">${PickTile(a)}</div>`,
  argTypes: { variant: { control: 'inline-radio', options: ['mini', 'rail', 'wide', 'grid', 'row'] }, kind: { control: 'inline-radio', options: ['user', 'editor', 'weekly'] },
    cover: { control: 'select', options: COVERS }, photo: { control: 'select', options: ['', 'ph-1', 'ph-2', 'ph-3', 'ph-4', 'ph-5'] } },
  args: { variant: 'rail', title: '모두가 사랑하는 밴드', cover: 'a-loveya', photo: '', nickname: 'wavelover', kind: 'user', genres: ['록', '힙합/랩', '인디'], trackCount: 12, reacted: false, mine: false },
}
export const Rail = {}
export const RailLongTitle = { args: { title: '오래 걷고 싶은 날 2줄까지도 됩니다! 그거보다 더 길면 말줄임', cover: 'a-farewell' } }
export const Wide = { args: { variant: 'wide' } }
export const Grid = { args: { variant: 'grid', title: '비 오는 날 틀어두는 실리카겔', cover: 'a-bigvoid' } }
export const Row = { args: { variant: 'row', title: '국내 브릿팝 루키', cover: 'a-billann' } }
export const RowReacted = { args: { variant: 'row', reacted: true } }
export const RowMine = { args: { variant: 'row', mine: true, photo: 'ph-4', nickname: 'digger_lover' } }
export const Editor = { args: { variant: 'wide', kind: 'editor' } }
export const Mini = { args: { variant: 'mini', title: '새벽에 듣는 재즈', cover: 'a-billann', trackCount: 8 } }
