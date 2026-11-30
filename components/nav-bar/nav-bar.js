// components/nav-bar/nav-bar.md
// rightDisabled: 오른쪽 글자 버튼 비활성(저장할 게 없을 때)
// leading: 제목을 뒤로 버튼 옆 왼쪽에(Picks 다크 지면 — 전체보기·픽 상세). 바탕은 투명
export function NavBar({ title = '디깅 프로필', back = true, left = '', right = '', rightIcon = '', rightDisabled = false, leading = false } = {}) {
  const l = back ? '<span class="glass-btn"><i class="ic ic-chevron-left"></i></span>' : left ? `<span class="glass-btn text ds-nav__secondary">${left}</span>` : ''
  if (leading) return `<div class="ds-nav ds-nav--leading">${l}<h1>${title}</h1></div>`
  return `<div class="ds-nav"><span class="ds-nav__side">${l}</span><h1>${title}</h1><span class="ds-nav__side is-right">${right ? `<span class="glass-btn text ds-nav__action${rightDisabled ? ' is-disabled' : ''}">${right}</span>` : ''}${rightIcon ? `<span class="glass-btn"><i class="ic ic-${rightIcon}"></i></span>` : ''}</span></div>`
}
