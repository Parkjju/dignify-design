// 흐름 프로토타입 공용 틀(Storybook 전용). 화면 함수에 상태를 넣어 그리고, 탭은 CSS 선택자로 받아 상태를 바꾼다 — 컴포넌트는 손대지 않는다.
//   live({ init: args => 상태, view: (상태, args) => HTML | Element, taps: [[선택자, (상태, ctx) => 바꿀 값]], holds: [[선택자, 핸들러]] })
// - holds: 길게 누르기(0.5초). 형식은 taps와 같다. 길게 누른 뒤 손을 떼며 생기는 클릭은 무시한다. 8px 넘게 움직이면 취소
// - taps는 위에서부터 처음 맞는 것 하나만. 핸들러가 undefined를 돌려주면 다음 선택자로 넘어간다(그 화면에서 안 쓰는 탭).
// - 바꿀 값: 객체(합침) 또는 함수(상태 → 새 상태). ctx = { i: 같은 선택자 중 몇 번째, el, target: 실제로 누른 요소, later(ms, 바꿀 값), args }
// - 화면 id(state.screen)가 그대로면 스크롤 위치를 지킨다(세로 .scroll + 가로 스크롤 줄). .scroll은 여기서만 실제로 스크롤된다.
// - 가로 스크롤 줄(overflow-x: auto — 장르 칩 등)은 마우스로도 민다: 끌기·세로 휠. 끌었으면 그 클릭은 무시한다
// - 뒤로 가기: go(s, 'id', 덧붙일 값, how)는 지금 화면을 stack에 쌓고, back(s)는 꺼낸다.
//   how = 전환 모션(motion.js screenMotion): push(기본) | sheet(큰 시트, 뒤 화면 줄어듦) | cover(전체 화면 덮기). back은 같은 모션을 거꾸로
//   stack을 직접 비우며 화면을 바꿀 땐 nav: 'back-sheet'처럼 적는다. nav가 없으면 모션 없이 바뀐다
import { screenMotion, sheetMotion } from './motion.js'
export const go = (s, screen, patch = {}, how = 'push') => ({ ...s, ...patch, screen, stack: [...(s.stack || []), s.screen], hows: [...(s.hows || []), how], nav: how })
export const back = (s, patch = {}) => s.stack?.length ? { ...s, ...patch, screen: s.stack.at(-1), stack: s.stack.slice(0, -1), hows: (s.hows || []).slice(0, -1), nav: 'back-' + (s.hows?.at(-1) || 'push') } : s

export function live({ init, view, taps = [], holds = [] }) {
  return args => {
    const el = document.createElement('div')
    el.className = 'sb-live'
    let s = init(args), shown = null
    const timers = []
    const apply = p => (p == null ? s : typeof p === 'function' ? p(s) : { ...s, ...p })
    const set = p => { const next = apply(p); if (next !== s) { s = next; draw() } }
    const later = (ms, p) => timers.push(setTimeout(() => el.isConnected && set(p), ms))
    const rows = () => [...el.querySelectorAll('*')].filter(n => getComputedStyle(n).overflowX === 'auto')
    const keep = {}   // 시트 뒤 화면 보관(screenMotion)
    const draw = () => {
      const top = el.querySelector('.scroll')?.scrollTop ?? 0, lefts = rows().map(n => n.scrollLeft)
      const oldDev = el.querySelector('.device'), oldBg = oldDev ? getComputedStyle(oldDev).backgroundColor : ''
      const out = view(s, args, { set, later })
      if (out instanceof Element) el.replaceChildren(out)
      else el.innerHTML = out
      // 같은 화면 id라도 go/back으로 왔으면(상세 → 다른 픽 상세) 새 화면 — 전환 모션을 돌리고 스크롤은 맨 위
      const moved = shown !== null && (shown !== s.screen || !!s.nav)
      screenMotion(el, moved ? oldDev : null, oldBg, moved ? s.nav : '', keep, top)
      if (!moved) sheetMotion(el, oldDev)
      if (s.nav) s.nav = ''   // 모션은 한 번만 — 다음 그리기(같은 화면)에서 다시 돌지 않게. 새 객체로 바꾸면 화면이 쥔 상태 참조가 끊긴다
      const sc = el.querySelector('.scroll')
      if (!moved) { if (sc) sc.scrollTop = top; rows().forEach((n, j) => { n.scrollLeft = lefts[j] ?? 0 }) }
      // 고른 칩(.is-on)이 가로 줄 밖에 걸쳐 있으면 다 보이게 민다
      rows().forEach(r => { const on = r.querySelector('.is-on'); if (!on) return
        const x = on.offsetLeft - r.offsetLeft - r.scrollLeft
        if (x < 0 || x + on.offsetWidth > r.clientWidth) r.scrollTo({ left: on.offsetLeft - r.offsetLeft - (x < 0 ? 20 : r.clientWidth - on.offsetWidth - 20), behavior: 'smooth' }) })
      shown = s.screen
    }
    // 가로 스크롤 줄: 마우스 끌기·세로 휠로 민다
    const hrow = t => { const n = t.closest('*'); for (let x = n; x && x !== el; x = x.parentElement) if (getComputedStyle(x).overflowX === 'auto' && x.scrollWidth > x.clientWidth) return x }
    let pan = null, panned = false
    el.addEventListener('pointerdown', e => { const r = hrow(e.target); pan = r && { r, x: e.clientX, left: r.scrollLeft }; panned = false })
    el.addEventListener('pointermove', e => { if (!pan) return; const dx = e.clientX - pan.x; if (Math.abs(dx) > 5) panned = true; if (panned) pan.r.scrollLeft = pan.left - dx })
    el.addEventListener('pointerup', () => { pan = null })
    el.addEventListener('wheel', e => { const r = hrow(e.target); if (r && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { r.scrollLeft += e.deltaY; e.preventDefault() } }, { passive: false })
    // 길게 누르기
    let hold = null, held = 0   // held: 길게 누르기가 끝난 시각 — 직후 0.4초 안의 클릭은 그 손 뗌이다
    const unhold = () => { if (hold) clearTimeout(hold.t); hold = null }
    el.addEventListener('pointerdown', e => {
      held = 0; unhold()
      for (const [sel, fn] of holds) {
        const t = e.target.closest(sel)
        if (!t || !el.contains(t)) continue
        const i = [...el.querySelectorAll(sel)].indexOf(t)
        hold = { x: e.clientX, y: e.clientY, t: setTimeout(() => { hold = null; const r = fn(s, { i, el: t, target: e.target, later, args }); if (r !== undefined) { held = Date.now(); set(r) } }, 500) }
        return
      }
    })
    el.addEventListener('pointermove', e => { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 8) unhold() })
    el.addEventListener('pointerup', unhold)
    el.addEventListener('pointercancel', unhold)
    el.addEventListener('contextmenu', e => { if (holds.some(([sel]) => e.target.closest(sel))) e.preventDefault() })
    el.addEventListener('click', e => {
      if (held && Date.now() - held < 400) { held = 0; return }
      if (panned) { panned = false; return }
      for (const [sel, fn] of taps) {
        const t = e.target.closest(sel)
        if (!t || !el.contains(t)) continue
        const r = fn(s, { i: [...el.querySelectorAll(sel)].indexOf(t), el: t, target: e.target, later, args })
        if (r !== undefined) return set(r)
      }
    })
    draw()
    return el
  }
}
