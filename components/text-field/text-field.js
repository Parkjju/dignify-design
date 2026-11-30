// components/text-field/text-field.md
// outline: 흰 바탕 + 회색 테두리(새 픽 설정, Figma 새 픽 설정_기본)
// focused: 입력 중 — brand 테두리 + 커서 · multiline: 여러 줄(한 줄 소개) — 높이가 글자를 따라 늘어난다
export function TextField({ value = '', placeholder = '', label = '', count = '', focused = false, compact = false, multiline = false, outline = false } = {}) {
  const head = label ? `<div class="ds-field__head"><b>${label}</b>${count ? `<span>${count}</span>` : ''}</div>` : ''
  return `<label class="ds-field${compact ? ' is-compact' : ''}${focused ? ' is-focused' : ''}${multiline ? ' is-multiline' : ''}${outline ? ' is-outline' : ''}">${head}<span class="ds-field__box"><span class="${value ? '' : 'is-placeholder'}">${value || placeholder}</span>${focused ? '<i class="ds-field__caret"></i>' : ''}</span></label>`
}
