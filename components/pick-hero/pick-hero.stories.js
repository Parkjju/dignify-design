import { PickHero } from './pick-hero.js'
import spec from './pick-hero.md?raw'
import { docs, onDark, COVERS } from '../_story.js'

export default {
  title: 'Components/Content/PickHero', tags: ['autodocs'], parameters: docs(spec), decorators: [...onDark(), s => `<div style="width:393px;overflow:hidden">${s()}</div>`],
  render: PickHero,
  argTypes: { kind: { control: 'inline-radio', options: ['user', 'editor', 'weekly'] }, cover: { control: 'select', options: COVERS } },
  args: { title: '모두가 사랑하는 밴드', cover: 'a-loveya', photo: '', nickname: 'digger_lover', kind: 'user', reactions: 300, reacted: false, mine: false, genres: ['인디', '록'], desc: '', expanded: false },
}
export const Default = {}
export const WithDescription = { args: { desc: '한 번쯤 들어 봤을 밴드들의, 한 번도 안 들어 봤을 곡. 공연장에서 떼창이 나오는 곡보다 앨범 B면에 숨어 있던 곡 위주로 골랐어요. 처음 듣는 사람도 두 번째 곡쯤에서 밴드 이름을 검색하게 될 거예요.' } }
export const ManyGenres = { args: { genres: ['록', '인디', '힙합/랩', 'R&B/소울', '재즈', '팝', '일렉트로닉'], reacted: true, reactions: 301 } }
export const Editor = { args: { kind: 'editor' } }
