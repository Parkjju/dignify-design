// Picks (1117) — 프로토타입 하나로 직접 해 본다(screens/live.js).
// 메인: 카드 탭 = 픽 상세, 길게 누르기 = 메뉴(주간·에디터 제외), 🔥 = 반응, 전체보기 = 섹션 목록
// 상세: 더보기 · 🔥 · 전체 재생(첫 곡부터) · 곡 행(그 곡부터) — 재생 화면은 피드와 같은 모션(motion.js): 위로 끌기·휠 = 다음 곡, 아래로 = 이전 곡, 더블탭·하트 = 좋아요, ✕ = 닫기
// 새 픽: 곡 고르기 → 다음 → 새 픽 설정(커버 ✎ → 커버 고르기 · 제목·한 줄 소개 탭 = 입력(맥 키보드로 친다, 화면 키보드 「완료」 = 끝) · ≡ 끌기 = 순서) → 올리기
import { live, go as goTo, back as backTo } from './live.js'
// 뒤로 가면 그 화면으로 올 때 바꾼 값(pickId·section 등)도 되돌린다 — 상세 → 다른 픽 전체보기 → 다른 픽 상세 → 뒤로 × 2 = 처음 픽 상세
const go = (s, id, patch = {}, how) => ({ ...goTo(s, id, patch, how), saved: [...(s.saved || []), Object.fromEntries(Object.keys(patch).map(k => [k, s[k]]))] })
const back = (s, patch = {}) => s.stack?.length ? { ...backTo(s), ...(s.saved?.at(-1) || {}), ...patch, saved: (s.saved || []).slice(0, -1) } : s
import { trackSwipe, toast, closePopup, expandText, DOUBLE_TAP } from './motion.js'
import { PicksScreen, PicksAllScreen, PickDetailScreen, PickPlayScreen, PickComposeScreen, PickSettingsScreen, PickCoverScreen } from './picks.js'
import { T, PICKS_MATCH, PICKS_NEW, MY_PHOTOS } from './data.js'
export default { title: 'Screens/2. Picks', parameters: { layout: 'centered' } }

const POOL = [
  { date: '2026년 10월 7일', tracks: [T.seasons, T.cheeky, T.bulssi] },
  { date: '2026년 10월 5일', tracks: [T.bluff, T.always, T.fireworks, T.comedown] },
]
const ALL = POOL.flatMap(d => d.tracks)
// Controls 「장르 수」 — 모든 픽의 장르를 앞에서 N개로 바꿔 본다(정보줄 최대 2개 · 상세 칩 줄바꿈). 0 = 샘플 그대로
const GENRES = ['록', '인디', '힙합/랩', 'R&B/소울', '팝', '재즈', '일렉트로닉', '포크/어쿠스틱', '발라드', '클래식', '메탈', 'J-Pop']
const withGenres = (picks, n) => n ? picks.map((p, k) => ({ ...p, genres: GENRES.slice(k % 3, k % 3 + n) })) : picks
const ME = 'digger_lover'
// 주간 추천 상세 아래 「지난 주간 추천」 — 제목은 릴리즈 때 정한다(임시값)
const PAST_WEEKLY = [['w47', '11월 4주차 주간 추천', [T.farewell, T.friends, T.intro, T.lonely, T.findme]], ['w46', '11월 3주차 주간 추천', [T.truth, T.cannons, T.cheeky, T.bluff, T.always]]]
  .map(([id, title, tracks]) => ({ id, kind: 'weekly', title, nickname: 'Dignify', tracks, cover: tracks[0].cover, genres: ['인디'], reactions: 0, desc: '' }))

const findPick = (s, id) => [...s.match, ...s.fresh, ...PAST_WEEKLY, ...(s.extras || [])].find(p => p.id === id)
// 유저 픽 아래 「@닉네임의 다른 픽」 — Controls 「유저의 다른 픽 수」가 'sample'이 아니면 그 유저 픽을 N+1개로 맞춘다(모자라면 다른 픽을 빌려 이름만 바꿈)
const userPicks = (s, nick) => { const real = [...s.match, ...s.fresh].filter(x => x.kind === 'user' && x.nickname === nick)
  return s.otherN === 'sample' ? real : [...real, ...(s.extras || []).filter(x => x.nickname === nick)].slice(0, +s.otherN + 1) }
const others = (s, p) => p.kind === 'weekly' ? PAST_WEEKLY.filter(x => x.id !== p.id) : p.kind === 'editor' ? s.match.filter(x => x.kind === 'editor' && x.id !== p.id)
  : userPicks(s, p.nickname).filter(x => x.id !== p.id).slice(0, s.otherN === 'sample' ? 99 : +s.otherN)
// 빌려 쓸 픽 — 닉네임마다 10개(id = x-닉네임-k)
const extrasFor = (picks, n) => n === 'sample' ? [] : [...new Set(picks.filter(p => p.kind === 'user').map(p => p.nickname))]
  .flatMap(nick => picks.filter(p => p.kind === 'user' && p.nickname !== nick).slice(0, 10).map((p, k) => ({ ...p, id: `x-${nick}-${k}`, nickname: nick, mine: false, reacted: false })))
// 전체보기 목록 — match: 1번 · new: 2번 · user: 상세 「@닉네임의 다른 픽」 전체보기(그 픽을 뺀 같은 유저 픽, 최신순)
const allPicks = s => s.section === 'match' ? s.match : s.section === 'new' ? s.fresh : others(s, findPick(s, s.fromPick))
const moreTitle = p => ({ weekly: '지난 주간 추천', editor: 'Dignify의 다른 픽', user: `@${p.nickname}의 다른 픽` })[p.kind]
// 지금 화면에 깔린 픽 순서(카드 index → 픽)
const shownPicks = s => s.screen === 'list' ? [...s.match.slice(0, 10), ...s.fresh.slice(0, 10)]
  : s.screen === 'all' ? allPicks(s)
  : s.screen === 'detail' ? others(s, findPick(s, s.pickId)) : []
const pickAt = (s, el) => shownPicks(s)[[...el.closest('.sb-live').querySelectorAll('.ds-pick-tile')].indexOf(el.closest('.ds-pick-tile'))]
const patchPick = (s, id, f) => ({ match: s.match.map(p => p.id === id ? f(p) : p), fresh: s.fresh.map(p => p.id === id ? f(p) : p) })
const toggleFire = p => ({ ...p, reacted: !p.reacted, reactions: p.reactions + (p.reacted ? -1 : 1) })

const order = s => s.order.map(c => ALL.find(t => t.cover === c))
const fallback = ts => `${ts[0].artist}${ts.length > 1 ? ` 외 ${ts.length - 1}명` : ''}`   // PickTitle.fallback
// 앨범 커버면 곡 순서를 따라간다 — 올린 사진일 때만 유지
const reorder = (s, from, to) => { const o = [...s.order]; o.splice(to, 0, o.splice(from, 1)[0]); return { ...s, order: o, cover: s.cover.startsWith('ph-') ? s.cover : '' } }

// 새 픽 설정: ≡ 손잡이를 끌어 순서를 바꾼다(포인터 이벤트 — 이 화면에서만)
const withDrag = (html, set) => {
  const box = document.createElement('div'); box.style.display = 'contents'; box.innerHTML = html
  box.querySelectorAll('.ds-track-row__handle').forEach((h, i) => h.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation()
    const rows = [...box.querySelectorAll('.pick-order .ds-track-row')], row = rows[i], step = row.offsetHeight + 6, y0 = e.clientY
    try { h.setPointerCapture(e.pointerId) } catch {} row.classList.add('is-dragging')
    let to = i
    const move = ev => {
      const dy = ev.clientY - y0
      row.style.transform = `translateY(${dy}px)`
      to = Math.max(0, Math.min(rows.length - 1, i + Math.round(dy / step)))
      rows.forEach((r, j) => { if (j === i) return; r.style.transition = 'transform .2s cubic-bezier(.23,1,.32,1)'
        r.style.transform = j > i && j <= to ? `translateY(${-step}px)` : j < i && j >= to ? `translateY(${step}px)` : '' })
    }
    const up = () => {
      ['pointermove', 'pointerup', 'pointercancel'].forEach((t, k) => h.removeEventListener(t, k ? up : move))
      if (to !== i) set(st => reorder(st, i, to)); else { row.classList.remove('is-dragging'); row.style.transform = '' }
    }
    h.addEventListener('pointermove', move); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up)
  }))
  return box
}

// 픽 재생 — 피드와 같은 곡 넘기기·더블탭 좋아요(motion.js). 픽 곡 목록은 끝에서 처음으로 이어진다
const playScreen = (s, p, track = s.track, extra = {}) => { const n = p.tracks.length, j = ((track % n) + n) % n
  return PickPlayScreen({ track: p.tracks[j], chip: p.genres[0], nickname: p.kind === 'user' ? p.nickname : 'Dignify', index: j + 1, total: n, hyped: false, ...extra }) }
let lastUp = 0
const withSwipe = (s, p, set) => {
  const box = document.createElement('div'); box.style.touchAction = 'none'
  box.innerHTML = playScreen(s, p, s.track, { hyped: s.hyped, burst: s.burst })
  const swipe = trackSwipe(box, {
    can: () => true, skip: '.ds-feed-header, .ds-feed-track__act, .ds-feed-track__hype',
    layer: dir => playScreen(s, p, s.track + dir),
    done: dir => set(st => ({ ...st, track: st.track + dir, hyped: false, burst: false })),
  })
  box.addEventListener('pointerup', e => {
    if (swipe.busy()) return
    const now = performance.now()
    if (swipe.release(now) || e.target.closest('.ds-feed-header, .ds-feed-track__act, .ds-feed-track__hype')) return
    const dbl = now - lastUp < DOUBLE_TAP
    lastUp = dbl ? 0 : now
    if (dbl) set(st => ({ ...st, hyped: !st.hyped, burst: !st.hyped }))
  })
  return box
}

// 새 픽 설정 입력 — 고른 칸에 진짜 입력칸을 깐다(맥 키보드로 친다). 비우면 플레이스홀더(제목 = PickTitle.fallback, 새 첫 곡 기준)
// 제목 최대 30자 · 한 줄 소개 최대 100자·줄바꿈 3개. 화면 키보드 「완료」 = 입력 끝
const LIMIT = { title: { max: 30, lines: 0 }, desc: { max: 100, lines: 3 } }
const withInput = (box, s) => {
  const f = s.focus, slot = f && box.querySelector('.ds-field.is-focused .ds-field__box')
  if (!slot) return box
  const holder = slot.querySelector('.is-placeholder')?.textContent ?? (f === 'title' ? fallback(order(s)) : '')
  const input = document.createElement(f === 'desc' ? 'textarea' : 'input')
  input.className = 'pick-input'; input.value = s[f]; input.maxLength = LIMIT[f].max; input.rows = 1
  input.placeholder = f === 'title' ? fallback(order(s)) : holder || '예) 비 오는 날 퇴근길에 듣는 노래'
  input.style.cssText = 'all:unset;flex:1;min-width:0;font:inherit;color:inherit;caret-color:var(--color-brand);white-space:pre-wrap;field-sizing:content'
  let prev = input.value
  input.addEventListener('input', () => {
    if ((input.value.match(/\n/g) || []).length > LIMIT[f].lines) { input.value = prev; return }
    prev = input.value
    s[f] = input.value   // ponytail: 치는 동안 다시 그리지 않으려고 상태를 직접 고친다(다음 set이 이 값을 이어받음)
  })
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && f === 'title') e.preventDefault() })
  slot.replaceChildren(input)
  const css = document.createElement('style'); css.textContent = '.pick-input::placeholder{color:var(--color-text-tertiary)}'
  slot.append(css)
  requestAnimationFrame(() => { input.focus(); input.setSelectionRange(input.value.length, input.value.length) })
  return box
}

const view = (s, a, { set }) => {
  const p = s.pickId && findPick(s, s.pickId)
  if (s.screen === 'play') return withSwipe(s, p, set)
  if (s.screen === 'detail') {
    const box = document.createElement('div'); box.style.display = 'contents'
    box.innerHTML = PickDetailScreen({ pick: p, expanded: s.expanded, others: others(s, p), speed: a.speed, pause: a.pause })
    const from = s.descFrom; s.descFrom = 0
    requestAnimationFrame(() => {
      const d = box.querySelector('.ds-pick-hero__desc')
      // 컴포넌트는 글자 폭으로 줄 수를 어림한다 — 그려 보니 3줄 안에 들어가면 「더보기」를 뺀다(앱은 실제 줄 수로 정함)
      if (d && !s.expanded && d.scrollHeight <= d.clientHeight) { d.nextElementSibling?.matches('.ds-pick-hero__more') && d.nextElementSibling.remove(); d.classList.add('is-open') }
      if (from) expandText(d, from)   // 「더보기」를 막 눌렀으면 접힌 높이에서 펼친다(motion.js) — 한 번만
    })
    return box
  }
  if (s.screen === 'all') return PicksAllScreen({ section: s.section, picks: allPicks(s), menu: s.menu, title: s.section === 'user' ? moreTitle(findPick(s, s.fromPick)) : '' })
  if (s.screen === 'compose') return PickComposeScreen({ selected: s.chosen.length, sections: POOL.map(d => ({ ...d,
    tracks: d.tracks.map(t => ({ ...t, number: s.chosen.indexOf(t.cover) + 1, playing: s.playing === t.cover })) })) })
  if (s.screen === 'settings') return withInput(withDrag(PickSettingsScreen({ tracks: order(s), cover: s.cover, title: s.title, desc: s.desc, focus: s.focus, fallback: fallback(order(s)), popup: s.popup, toast: s.toast, toastLeaving: s.toastLeaving }), set), s)
  if (s.screen === 'cover') return PickCoverScreen({ tracks: order(s), current: s.cover || order(s)[0].cover, picked: s.picked, photos: s.photos })
  return PicksScreen({ match: s.match, fresh: s.fresh, menu: s.menu, toast: s.toast, toastLeaving: s.toastLeaving })
}


export const Picks = { name: 'Picks',
  args: { myPhotos: false, upload: 'pass', otherPicks: 'sample', genres: 0, speed: 30, pause: 1.5 },
  argTypes: {
    myPhotos: { name: '내 사진 있음', control: 'boolean', description: '전에 픽 커버로 올린 사진이 있는 유저인가(커버 고르기 「내 사진」)' },
    upload: { name: '올리기 결과', options: ['pass', 'block', 'fail'], control: { type: 'inline-radio', labels: { pass: '통과', block: '차단', fail: '실패' } }, description: '새 픽 설정 「올리기」를 눌렀을 때 서버 결과. 차단 = 검수(SafeSearch) 차단 팝업(앱에선 새로 올린 사진 커버만 — 시안은 커버와 상관없이 보여 준다) · 실패 = 「올리지 못했어요」 토스트. + · 추가는 OS 사진 앨범(시안 밖)이라 눌러도 아무 일 없음' },
    otherPicks: { name: '유저의 다른 픽 수', options: ['sample', '0', '1', '2', '3', '4', '6', '10'], control: { type: 'select', labels: { sample: '샘플 그대로' } }, description: '유저 픽 상세 아래 「@닉네임의 다른 픽」 개수. 0 = 섹션 없음 · 1~2 = 전체보기 없음 · 3 이상 = 전체보기' },
    genres: { name: '장르 수', control: { type: 'range', min: 0, max: 10, step: 1 }, description: '모든 픽의 장르 개수(0 = 샘플 그대로). 목록 정보줄은 최대 2개, 상세는 칩 전부(줄바꿈)' },
    speed: { name: '마키 속도(pt/s)', control: { type: 'range', min: 10, max: 80, step: 5 } },
    pause: { name: '마키 멈춤(초)', control: { type: 'range', min: 0.5, max: 3, step: 0.5 } },
  },
  render: live({
    init: a => ({ otherN: a.otherPicks ?? 'sample', extras: extrasFor([...PICKS_MATCH, ...PICKS_NEW], a.otherPicks ?? 'sample'), screen: 'list', match: withGenres(PICKS_MATCH, a.genres), fresh: withGenres(PICKS_NEW, a.genres), section: 'match', pickId: '', expanded: false, track: 0, hyped: false, burst: false, menu: null, toast: '',
      chosen: [], playing: '', order: [], cover: '', title: '', desc: '', focus: '', photos: a.myPhotos ? MY_PHOTOS : [], picked: '', popup: false }),
    view,
    holds: [
      ['.ds-pick-tile', (s, { el }) => { const p = pickAt(s, el); return p && p.kind === 'user' ? { menu: { mine: !!p.mine, nickname: p.nickname } } : undefined }],
    ],
    taps: [
      // 픽 재생
      ['.ds-feed-header__close', s => s.screen === 'play' ? back(s) : undefined],
      ['.ds-feed-track__hype', s => s.screen === 'play' ? { hyped: !s.hyped, burst: !s.hyped } : undefined],
      // 길게 누르기 메뉴 — 어느 줄이든 닫힌다(신고·차단·수정·삭제는 기존 앱 로직, 시안 범위 밖)
      ['.ds-menu-sheet__row, .ds-menu-sheet__cancel, .dim', s => s.menu ? { menu: null } : undefined],
      // 커버 고르기 — 검수 차단 팝업
      ['.ds-popup .ds-button--primary', (s, { later }) => s.popup === true ? closePopup(later, 'ios', x => go({ ...x, popup: false }, 'cover', { picked: '' })) : s.popup ? {} : undefined],   // 다른 사진 고르기 = 커버 고르기로
      ['.ds-popup__decline', (s, { later }) => s.popup === true ? closePopup(later) : s.popup ? {} : undefined],
      // 메인·전체보기
      ['.ds-section a', (s, { i }) => s.screen === 'list' ? go(s, 'all', { section: i ? 'new' : 'match' }) : s.screen === 'detail' ? go(s, 'all', { section: 'user', fromPick: s.pickId }) : undefined],
      ['.ds-pick-tile__fire', (s, { el }) => { const p = pickAt(s, el); return p && !p.mine ? patchPick(s, p.id, toggleFire) : {} }],
      ['.ds-pick-tile', (s, { el }) => { const p = pickAt(s, el); return p ? go(s, 'detail', { pickId: p.id, expanded: false }) : undefined }],
      ['.ds-button--fab', s => go(s, 'compose', { chosen: [], playing: '' }, 'sheet')],
      // 상세
      ['.ds-pick-hero__more', (s, { el }) => ({ expanded: true, descFrom: el.previousElementSibling?.getBoundingClientRect().height || 0 })],
      ['.ds-pick-hero__fire', s => { const p = findPick(s, s.pickId); return p.mine ? {} : patchPick(s, p.id, toggleFire) }],
      ['.ds-pick-hero__play', s => go(s, 'play', { track: 0, hyped: false, burst: false }, 'cover')],
      ['.ds-pick-hero__share, .ds-pick-track__more', () => ({})],
      ['.ds-pick-track', (s, { i }) => go(s, 'play', { track: i, hyped: false, burst: false }, 'cover')],
      // 새 픽 — 곡 고르기
      ['.ds-nav__secondary', s => back(s)],
      ['.ds-track-row__select', (s, { i }) => {
        if (s.screen !== 'compose') return undefined
        const c = ALL[i].cover
        return { chosen: s.chosen.includes(c) ? s.chosen.filter(x => x !== c) : [...s.chosen, c] }
      }],
      ['.ds-track-row', (s, { i }) => s.screen === 'compose' ? { playing: s.playing === ALL[i].cover ? '' : ALL[i].cover } : {}],
      ['.ds-button--small:not(.is-disabled)', s => s.screen === 'compose' ? go(s, 'settings', { order: s.chosen, cover: '', title: '', desc: '', focus: '', picked: '' }) : undefined],
      // 새 픽 설정
      ['.ds-keyboard__return', s => s.focus ? { focus: '' } : undefined],
      ['.ds-keyboard', s => s.focus ? {} : undefined],   // 다른 키 = 입력칸에 커서 되돌림(글자는 맥 키보드로)
      ['.ds-field', (s, { i }) => s.screen !== 'settings' ? undefined : s.focus === (i ? 'desc' : 'title') ? (x => x) : { focus: i ? 'desc' : 'title' }],   // 입력 중인 칸을 다시 누르면 그대로(커서 위치 유지)
      ['.ds-cover-opt', s => s.screen === 'settings' ? go(s, 'cover', { picked: '', popup: false }) : undefined],
      ['.ds-button--primary', (s, { args, later }) => {
        if (s.screen !== 'settings') return undefined
        // 검수·업로드는 「올리기」 때. 앱에선 새로 올린 사진 커버만 검수하지만, 시안은 OS 앨범(새 사진)을 못 그려서 「차단」이면 커버와 상관없이 막는다
        if (args.upload === 'block') return { popup: true }
        if (args.upload === 'fail') return toast('upload-fail', later)
        const ts = order(s)
        const mine = { id: `u${Date.now()}`, kind: 'user', title: s.title || fallback(ts), nickname: ME, tracks: ts, cover: ts[0].cover, photo: s.cover.startsWith('ph-') ? s.cover : '',
          genres: ['인디', '록'], reactions: 0, reacted: false, mine: true, desc: s.desc }
        return { ...s, screen: 'list', stack: [], hows: [], saved: [], nav: 'back-sheet', fresh: [mine, ...s.fresh], menu: null, ...toast('pick-uploaded', later) }
      }],
      // 커버 고르기
      ['.ds-cover-opt__add, .pick-cover-add', s => s.screen === 'cover' ? {} : undefined],   // OS 사진 앨범(시안 밖)
      ['.ds-cover-opt', (s, { i }) => s.screen === 'cover' ? { picked: [...order(s).map(t => t.cover), '', ...s.photos][i] || s.picked } : undefined],   // '' = + 칸
      ['.ds-button--small', s => s.screen === 'cover' ? back(s, { cover: s.picked || s.cover }) : undefined],
      // 뒤로(전체보기·상세·새 픽 설정·커버 고르기)
      ['.ds-nav .glass-btn', s => back(s, { focus: '' })],
    ],
  }) }
