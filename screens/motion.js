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
