// components/pick-tile/pick-tile.md — Picks 1117 목록 카드. 한 픽 = 커버 + 제목 (+ 정보줄 + 🔥)
// variant: mini(상세 아래 「다른 픽」 140 + 곡 수) | rail(메인 1번 가로) | wide(1번 전체보기) | grid(2번 전체보기) | row(메인 2번 세로)
// kind: user | editor | weekly — editor·weekly는 작성자 Dignify, 🔥 없음
export const pickInfo = ({ nickname = '', kind = 'user', genres = [], trackCount = 0 }) =>
  [kind === 'user' ? `@${nickname}` : 'Dignify', genres.slice(0, 2).join(', '), `${trackCount}곡`].filter(Boolean).join(' · ')

const art = (cover, photo, cls = '') => `<i class="art ${photo || cover}${cls ? ' ' + cls : ''}"></i>`

export function PickTile({ variant = 'rail', title = '모두가 사랑하는 밴드', cover = 'a-loveya', photo = '', nickname = 'digger_lover', kind = 'user',
  genres = ['록', '힙합/랩'], trackCount = 12, reacted = false, mine = false } = {}) {
  const info = pickInfo({ nickname, kind, genres, trackCount })
  if (variant === 'rail') return `<article class="ds-pick-tile ds-pick-tile--rail">${art(cover, photo, 'ds-pick-tile__cover')}<h3>${title}</h3></article>`
  if (variant === 'wide') return `<article class="ds-pick-tile ds-pick-tile--wide"><div class="ds-pick-tile__media">${art(cover, photo, 'ds-pick-tile__blur')}${art(cover, photo, 'ds-pick-tile__cover')}</div><h3>${title}</h3><p>${info}</p></article>`
  if (variant === 'mini') return `<article class="ds-pick-tile ds-pick-tile--mini">${art(cover, photo, 'ds-pick-tile__cover')}<h3>${title}</h3><p>${trackCount}곡</p></article>`
  if (variant === 'grid') return `<article class="ds-pick-tile ds-pick-tile--grid">${art(cover, photo, 'ds-pick-tile__cover')}<h3>${title}</h3><p>${info}</p></article>`
  // row — 🔥는 숫자 없이(이번 개선 의도: 목록에선 반응 수를 숨긴다). 내 픽은 표시만
  const fire = kind === 'user' ? `<span class="ds-pick-tile__fire${reacted ? ' is-on' : ''}${mine ? ' is-static' : ''}" aria-label="🔥 반응" aria-pressed="${reacted}">🔥</span>` : ''
  return `<article class="ds-pick-tile ds-pick-tile--row">${art(cover, photo, 'ds-pick-tile__cover')}<div class="ds-pick-tile__text"><h3>${title}</h3><p>${info}</p></div>${fire}</article>`
}
