// components/cover-option/cover-option.md — 새 픽 커버. 커버 고르기의 고를 칸(앨범 커버·내 사진·추가) + 새 픽 설정의 커버 칸(edit)
// art: 앨범 커버 클래스(a-*) 또는 사진 클래스(ph-*) · title·artist: 아래 두 줄(앨범 커버만) · selected: 고름 · add: + 칸 · edit: 연필 배지(새 픽 설정)
export function CoverOption({ art = 'a-seasons', title = '', artist = '', selected = false, add = false, edit = false, size = 80 } = {}) {
  const box = add ? '<span class="ds-cover-opt__add" aria-label="사진 추가"><i class="ic ic-plus"></i></span>'
    : `<i class="art ${art}"></i>${edit ? '<span class="ds-cover-opt__edit" aria-label="커버 바꾸기"><i class="ic ic-pencil"></i></span>' : ''}`
  return `<div class="ds-cover-opt${selected ? ' is-on' : ''}${edit ? ' is-edit' : ''}" style="--s:${size}px"><div class="ds-cover-opt__box">${box}</div>${title ? `<b>${title}</b><span>${artist}</span>` : ''}</div>`
}
