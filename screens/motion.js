// 프로토타입 공용 모션(Storybook 전용) — 같은 UI는 어느 흐름에서 나와도 같은 모션이다. 프로토타입마다 따로 짜지 말고 여기 것을 쓴다.
// - trackSwipe: 피드 지면(FeedTrack) 곡 넘기기 — 피드(feed-live.js)·픽 재생(picks.stories.js)
// - toast: 토스트 3초 → 0.3초 페이드 아웃(Toast leaving) — live() 프로토타입
// - closePopup: 팝업 퇴장 모션(PopupLayer leaving) 뒤 닫기 — live() 프로토타입
// - DOUBLE_TAP: 더블탭 간격(ms) — 피드 좋아요

export const DOUBLE_TAP = 350

// 토스트: 상태에 { toast, toastId, toastLeaving }를 둔다. 화면 함수는 toastLeaving을 Toast leaving으로 넘긴다
// key: 토스트 칸 이름이 여럿일 때(예: 'coverToast') — leaving 키는 key + 'Leaving'
export const toast = (kind, later, key = 'toast') => {
  const id = Date.now(), idKey = key + 'Id', leave = key + 'Leaving'
  later(3000, x => x[idKey] === id ? { ...x, [leave]: true } : x)
  later(3300, x => x[idKey] === id ? { ...x, [key]: '', [leave]: false } : x)
  return { [key]: kind, [idKey]: id, [leave]: false }
}

// 팝업 닫기: popup 값을 'leaving'으로 두고(화면 함수는 PopupLayer leaving: popup === 'leaving') OS별 퇴장 시간 뒤 patch를 적용
export const closePopup = (later, os = 'ios', patch = { popup: false }) => {
  later(os === 'android' ? 150 : 200, patch)
  return { popup: 'leaving' }
}

// 곡 넘기기 — 위로 끌기 = 다음 곡, 아래로 = 이전 곡(트랙패드·휠도). 끄는 동안 화면이 손가락을 따라오고 옆 곡이 같이 들어온다.
// 20% 넘게 끌거나 빠르게 튕기면 넘어가고(320ms), 아니면 제자리로. 위에 곡이 없으면 아래로는 고무줄(1/4)
//   el: 프로토타입 루트 · layer(dir): 옆 곡 화면 HTML(1 = 다음, -1 = 이전, 없으면 '') · can(): 지금 끌 수 있나
//   done(dir): 넘어간 뒤 상태 바꾸기(다시 그리기는 부르는 쪽) · speed(): 모션 배속 · skip: 끌기를 시작하지 않을 요소(버튼 등)
// 돌려줌: busy() — 넘어가는 중, release(now) — 손 뗄 때 부른다. 끌었으면 true(탭·더블탭으로 세지 않는다)
const LAYER = '.device > div:has(> .ds-feed-track)'
export function trackSwipe(el, { layer, can, done, speed = () => 1, skip = '' }) {
  let busy = false, drag = null
  const tmp = document.createElement('div')
  const side = dir => { const html = layer(dir); if (!html) return null; tmp.innerHTML = html; return tmp.querySelector(LAYER) }
  const start = y => {
    const cur = el.querySelector(LAYER)
    if (!cur) return null
    const next = side(1), prev = side(-1)
    if (next) cur.after(next)
    if (prev) cur.after(prev)
    const coach = cur.querySelector('.ds-coach-gesture')
    if (coach) coach.style.transition = 'none'
    // 화면 살짝 올라가는 힌트(dsg-peek) 중간에 잡으면 그 위치에서 이어 끈다 — 툭 튀지 않게
    const card = cur.querySelector('.ds-feed-track'), base = new DOMMatrix(getComputedStyle(card).transform).m42
    card.style.animation = 'none'
    const hand = cur.querySelector('.ds-coach-gesture__hand')
    if (hand) hand.style.animationPlayState = 'paused'   // 손도 그 자리에 멈춘다
    return { y0: y - base, t0: performance.now(), dy: base, moved: false, cur, next, prev, coach, card, hand, H: cur.offsetHeight }
  }
  const place = (d, dy, ms = 0) => {
    const t = ms ? `transform ${ms}ms cubic-bezier(.2,.8,.2,1), opacity ${ms}ms` : 'none'
    d.cur.style.transition = t
    d.cur.style.transform = `translateY(${dy}px)`
    if (d.next) { d.next.style.transition = t; d.next.style.transform = `translateY(calc(100% + ${dy}px))` }
    if (d.prev) { d.prev.style.transition = t; d.prev.style.transform = `translateY(calc(-100% + ${dy}px))` }
    if (d.coach) { d.coach.style.transition = t; d.coach.style.opacity = Math.max(0, 1 + dy / (d.H * 0.25)) }   // 화면 1/4 끌면 다 사라짐
  }
  // 놓고 제자리로 돌아오면 손과 화면 힌트를 같은 순간에 처음부터 다시 — 박자가 안 어긋나게
  const reset = d => {
    d.next?.remove(); d.prev?.remove(); d.cur.style.transform = d.cur.style.transition = ''
    if (d.coach) d.coach.style.transition = ''
    const els = [d.card, d.hand].filter(Boolean)
    els.forEach(e => { e.style.animation = 'none' })
    void d.card.offsetWidth
    els.forEach(e => { e.style.animation = e.style.animationPlayState = '' })
  }
  // dir: 1 = 다음 곡, -1 = 이전 곡, 0 = 제자리
  const settle = (d, dir) => {
    const ms = 320 / speed()
    busy = true
    place(d, -dir * d.H, ms)
    setTimeout(() => { busy = false; if (dir) done(dir); else reset(d) }, ms)
  }
  el.addEventListener('pointerdown', e => {
    if (busy || !can() || (skip && e.target.closest(skip))) return
    drag = start(e.clientY)
    if (!drag) return
    try { el.setPointerCapture(e.pointerId) } catch {}   // 화면 밖으로 끌어도 계속 받기
    place(drag, drag.dy)
  })
  el.addEventListener('pointermove', e => {
    if (!drag) return
    let dy = e.clientY - drag.y0
    if (Math.abs(dy) > 8) drag.moved = true
    if (dy > 0 && !drag.prev) dy *= 0.25
    if (dy < 0 && !drag.next) dy *= 0.25
    drag.dy = dy
    place(drag, dy)
  })
  el.addEventListener('pointercancel', () => { if (drag) { settle(drag, 0); drag = null } })
  el.addEventListener('wheel', e => {
    if (busy || drag || !can()) return
    const d0 = start(0)
    if (!d0) return
    const dir = e.deltaY > 30 && d0.next ? 1 : e.deltaY < -30 && d0.prev ? -1 : 0
    if (!dir) return reset(d0)
    place(d0, 0); requestAnimationFrame(() => settle(d0, dir))
  }, { passive: true })
  return {
    busy: () => busy,
    release(now = performance.now()) {
      const d = drag; drag = null
      if (!d) return false
      if (d.moved) {
        const v = d.dy / (now - d.t0)
        settle(d, d.next && (d.dy < -d.H * 0.2 || v < -0.6) ? 1 : d.prev && (d.dy > d.H * 0.2 || v > 0.6) ? -1 : 0)
        return true
      }
      // 끌지 않고 뗐으면(힌트 중간에 눌렀다 뗌) 짧게 제자리로. busy를 안 걸어야 더블탭이 막히지 않는다
      const ms = 160 / speed(); place(d, 0, ms); setTimeout(() => reset(d), ms)
      return false
    },
  }
}

// ── 화면 전환(iOS 기본) ── live()가 화면 id가 바뀔 때 부른다. 종류는 go(s, id, patch, how)의 how — back은 거꾸로 돈다
//   push: 오른쪽에서 밀려 들어오고 이전 화면은 왼쪽으로 30% 밀리며 어두워짐(UINavigationController). 둘 다 큰 시트 안이면 시트 안에서만
//   sheet: 큰 시트가 아래에서 올라오고 뒤 화면은 줄어들며 어두워짐(.sheet — 새 픽). 시트 화면은 뒤 화면 자리를 .modal-under로 둔다
//   cover: 아래에서 화면 전체가 덮음, 뒤 화면은 그대로(.fullScreenCover — 픽 재생)
// 같은 화면에서 떠오르는 시트(.sheet·메뉴 시트)는 아래에서 올라오고 내려간다. 팝업은 Popup 자체 모션
const EASE = 'cubic-bezier(.32,.72,0,1)', DUR = 500   // iOS 시트·푸시 스프링 근사
const UNDER = 'scale(.92) translateY(14px)'          // 시트 뒤 화면(composeSheet 자리 표시와 같은 값)
const FIXED = '.island, .status, .home'
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const layerOf = (box, bg, sheet = false, fixed = FIXED) => {
  const l = document.createElement('div')
  l.style.cssText = `position:absolute;inset:0;background:${bg};${sheet ? 'display:flex;flex-direction:column;' : ''}`
  ;[...box.children].filter(n => !n.matches(fixed)).forEach(n => l.append(n))
  return l
}
// 떠나는 화면은 전환 중에도 눌리지 않게 — 밑에 깔린 옛 버튼이 탭을 가로채지 않도록
const inert = n => { n.style.pointerEvents = 'none'; return n }
const unwrap = l => { l.replaceWith(...l.children) }
const anim = (node, from, to) => node.animate([from, to], { duration: DUR, easing: EASE, fill: 'both' })

// el: 프로토타입 루트(새 화면이 그려진 뒤) · old: 이전 .device(떼어 낸 것) · oldBg: 이전 기기 바탕색 · kind · keep: { under } 시트 뒤 화면 보관
export function screenMotion(el, old, oldBg, kind, keep, oldTop = 0) {
  const dev = el.querySelector('.device')
  if (!dev) return
  // 시트 화면이면 뒤 화면 자리에 보관해 둔 presenter를 깐다
  const slot = dev.querySelector('.modal-under')
  if (slot && keep.under) slot.replaceWith(keep.under.cloneNode(true))
  if (!slot) keep.under = null
  if (!old || !kind || reduced()) return
  const bg = getComputedStyle(dev).backgroundColor
  const back = kind.startsWith('back-'), how = back ? kind.slice(5) : kind
  if (how === 'push') {
    const inSheet = old.querySelector('.modal-under, .sheet') && dev.querySelector('.sheet') && slot
    const box = inSheet ? dev.querySelector('.sheet') : dev, oldBox = inSheet ? old.querySelector('.sheet') : old
    const sheetBg = inSheet ? getComputedStyle(box).backgroundColor : null
    // 두 화면 다 탭바가 있으면 탭바는 제자리(UITabBarController 안 push)
    const bar = !inSheet && dev.querySelector(':scope > .tabbar') && old.querySelector(':scope > .tabbar')
    const nl = layerOf(box, sheetBg || bg, inSheet, bar ? FIXED + ', .tabbar' : FIXED), ol = inert(layerOf(oldBox, sheetBg || oldBg, inSheet))
    if (bar) ol.querySelector(':scope > .tabbar')?.remove()
    box.prepend(...(back ? [nl, ol] : [ol, nl]))   // 위에 오는 쪽 = 움직이는 화면
    const osc = ol.querySelector('.scroll'); if (osc) osc.scrollTop = oldTop   // 떼었다 붙이면 스크롤이 0으로 — 떠나는 화면이 튀지 않게
    const top = back ? ol : nl, under = back ? nl : ol
    top.style.boxShadow = '0 0 24px rgba(0,0,0,.18)'
    const a = anim(top, { transform: back ? 'none' : 'translateX(100%)' }, { transform: back ? 'translateX(100%)' : 'none' })
    anim(under, { transform: back ? 'translateX(-30%)' : 'none', filter: back ? 'brightness(.9)' : 'none' }, { transform: back ? 'none' : 'translateX(-30%)', filter: back ? 'none' : 'brightness(.9)' })
    a.onfinish = () => { ol.remove(); unwrap(nl) }
  } else if (how === 'sheet' && !back) {
    const ol = inert(layerOf(old, oldBg)), sheet = dev.querySelector('.sheet')
    ol.style.overflow = 'hidden'
    const target = dev.querySelector('.modal-under')
    if (target) target.replaceWith(ol); else dev.prepend(ol)
    anim(ol, { transform: 'none', borderRadius: '0px', opacity: 1 }, { transform: UNDER, borderRadius: '30px', opacity: .6 })
      .onfinish = () => { ol.getAnimations().forEach(x => x.cancel()); Object.assign(ol.style, { transform: UNDER, borderRadius: '30px', opacity: .6 }); keep.under = ol.cloneNode(true) }
    if (sheet) anim(sheet, { transform: 'translateY(100%)' }, { transform: 'none' })
  } else if (how === 'sheet' && back) {
    const nl = layerOf(dev, bg), oldSheet = old.querySelector('.sheet')
    nl.style.overflow = 'hidden'
    dev.prepend(nl)
    if (oldSheet) { dev.append(inert(oldSheet)); anim(oldSheet, { transform: 'none' }, { transform: 'translateY(100%)' }).onfinish = () => oldSheet.remove() }
    anim(nl, { transform: UNDER, borderRadius: '30px', opacity: .6 }, { transform: 'none', borderRadius: '0px', opacity: 1 }).onfinish = () => unwrap(nl)
  } else if (how === 'cover') {
    const nl = layerOf(dev, bg), ol = inert(layerOf(old, oldBg))
    dev.prepend(...(back ? [nl, ol] : [ol, nl]))
    const a = back ? anim(ol, { transform: 'none' }, { transform: 'translateY(100%)' }) : anim(nl, { transform: 'translateY(100%)' }, { transform: 'none' })
    a.onfinish = () => { ol.remove(); unwrap(nl) }
  }
}

// 같은 화면 안에서 시트가 뜨고 닫힘 — 아래에서 올라옴 / 내려감, 딤은 페이드
const SHEETS = '.sheet.floating, .ds-menu-sheet'
export function sheetMotion(el, old) {
  if (!old || reduced()) return
  const dev = el.querySelector('.device')
  if (!dev) return
  const now = dev.querySelector(SHEETS), was = old.querySelector(SHEETS)
  const dimOf = d => [...d.querySelectorAll('.dim')].find(x => !x.matches('.ds-popup-layer'))
  if (now && !was) {
    const box = now.closest('.device > *') || now
    anim(box, { transform: 'translateY(110%)' }, { transform: 'none' })
    const dim = dimOf(dev); if (dim) anim(dim, { opacity: 0 }, { opacity: 1 })
  } else if (was && !now) {
    const box = was.closest('.device > *') || was, dim = dimOf(old)
    const out = [dim, box].filter(Boolean).map(inert)
    dev.append(...out)
    if (dim) anim(dim, { opacity: 1 }, { opacity: 0 })
    anim(box, { transform: 'none' }, { transform: 'translateY(110%)' }).onfinish = () => out.forEach(n => n.remove())
  }
}

// 글 펼치기(「더보기」) — 접힌 높이에서 전체 높이로 늘어나고, 늘어나는 동안 아래 내용이 같이 밀려 내려간다(UIView.animate 근사)
//   node: 새로 그린 펼친 글 · from: 접혀 있던 높이(px, 다시 그리기 전에 잰 값)
export function expandText(node, from) {
  if (!node || !from || reduced()) return
  const to = node.getBoundingClientRect().height
  if (to <= from) return
  node.animate([{ height: `${from}px`, overflow: 'hidden' }, { height: `${to}px`, overflow: 'hidden' }], { duration: 350, easing: EASE })
}
