// components/section-header/section-header.md
// onDark: Picks 다크 지면(제목 흰색, 액션 pickAccent)
export function SectionHeader({ variant = 'title', title = '좋아요한 곡', action = '', onDark = false } = {}) {
  return `<div class="ds-section ds-section--${variant}${onDark ? ' is-dark' : ''}"><h3>${title}</h3>${action ? `<a>${action}</a>` : ''}</div>`
}
