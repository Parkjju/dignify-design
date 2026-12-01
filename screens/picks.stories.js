// Picks (1117) — 프로토타입 하나로 직접 해 본다(screens/live.js).
// 메인: 카드 탭 = 픽 상세, 길게 누르기 = 메뉴(주간·에디터 제외), 🔥 = 반응, 전체보기 = 섹션 목록
// 상세: 더보기 · 🔥 · 전체 재생(첫 곡부터) · 곡 행(그 곡부터) — 재생 화면은 피드와 같은 모션(motion.js): 위로 끌기·휠 = 다음 곡, 아래로 = 이전 곡, 더블탭·하트 = 좋아요, ✕ = 닫기
// 새 픽: 곡 고르기 → 다음 → 새 픽 설정(커버 ✎ → 커버 고르기 · 제목·한 줄 소개 탭 = 입력, 키보드 탭 = 예시 입력 · ≡ 끌기 = 순서) → 올리기
import { live, go, back } from './live.js'
import { trackSwipe, toast, closePopup, DOUBLE_TAP } from './motion.js'
import { PicksScreen, PicksAllScreen, PickDetailScreen, PickPlayScreen, PickComposeScreen, PickSettingsScreen, PickCoverScreen } from './picks.js'
import { T, PICKS_MATCH, PICKS_NEW, MY_PHOTOS } from './data.js'
export default { title: 'Screens/2. Picks', parameters: { layout: 'centered' } }

const POOL = [
  { date: '2026년 10월 7일', tracks: [T.seasons, T.cheeky, T.bulssi] },
  { date: '2026년 10월 5일', tracks: [T.bluff, T.always, T.fireworks, T.comedown] },
]
const ALL = POOL.flatMap(d => d.tracks)
const ME = 'digger_lover'
const PHOTOS = ['ph-5', 'ph-1', 'ph-2', 'ph-3', 'ph-4']
// 주간 추천 상세 아래 「지난 주간 추천」 — 제목은 릴리즈 때 정한다(임시값)
const PAST_WEEKLY = [['w47', '11월 4주차 주간 추천', [T.farewell, T.friends, T.intro, T.lonely, T.findme]], ['w46', '11월 3주차 주간 추천', [T.truth, T.cannons, T.cheeky, T.bluff, T.always]]]
  .map(([id, title, tracks]) => ({ id, kind: 'weekly', title, nickname: 'Dignify', tracks, cover: tracks[0].cover, genres: ['인디'], reactions: 0, desc: '' }))

const findPick = (s, id) => [...s.match, ...s.fresh, ...PAST_WEEKLY].find(p => p.id === id)
const others = (s, p) => p.kind === 'weekly' ? PAST_WEEKLY.filter(x => x.id !== p.id) : p.kind === 'editor' ? s.match.filter(x => x.kind === 'editor' && x.id !== p.id) : [...s.match, ...s.fresh].filter(x => x.kind === 'user' && x.nickname === p.nickname && x.id !== p.id)
// 지금 화면에 깔린 픽 순서(카드 index → 픽)
const shownPicks = s => s.screen === 'list' ? [...s.match.slice(0, 10), ...s.fresh.slice(0, 10)]
  : s.screen === 'all' ? (s.section === 'match' ? s.match : s.fresh)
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

const view = (s, a, { set }) => {
  const p = s.pickId && findPick(s, s.pickId)
  if (s.screen === 'play') return withSwipe(s, p, set)
  if (s.screen === 'detail') return PickDetailScreen({ pick: p, expanded: s.expanded, others: others(s, p), speed: a.speed, pause: a.pause })
  if (s.screen === 'all') return PicksAllScreen({ section: s.section, picks: s.section === 'match' ? s.match : s.fresh, menu: s.menu })
  if (s.screen === 'compose') return PickComposeScreen({ selected: s.chosen.length, sections: POOL.map(d => ({ ...d,
    tracks: d.tracks.map(t => ({ ...t, number: s.chosen.indexOf(t.cover) + 1, playing: s.playing === t.cover })) })) })
  if (s.screen === 'settings') return withDrag(PickSettingsScreen({ tracks: order(s), cover: s.cover, title: s.title, desc: s.desc, focus: s.focus, fallback: fallback(order(s)) }), set)
  if (s.screen === 'cover') return PickCoverScreen({ tracks: order(s), current: s.cover || order(s)[0].cover, picked: s.picked, photos: s.photos, popup: s.popup, toast: s.coverToast, toastLeaving: s.coverToastLeaving })
  return PicksScreen({ match: s.match, fresh: s.fresh, menu: s.menu, toast: s.toast, toastLeaving: s.toastLeaving })
}

// + / 추가 = 기기 사진 고르기(시스템 화면은 건너뜀) → 업로드 → 검수
const upload = (s, a, later) => {
  if (a.upload === 'block') return { popup: true }
  if (a.upload === 'fail') return toast('upload-fail', later, 'coverToast')
  const ph = PHOTOS.find(x => !s.photos.includes(x)) || 'ph-5'
  return { photos: [ph, ...s.photos], picked: ph }
}

export const Picks = { name: 'Picks',
  args: { myPhotos: false, upload: 'pass', speed: 30, pause: 1.5 },
  argTypes: {
    myPhotos: { name: '내 사진 있음', control: 'boolean', description: '전에 픽 커버로 올린 사진이 있는 유저인가(커버 고르기 「내 사진」)' },
    upload: { name: '사진 올리기 결과', options: ['pass', 'block', 'fail'], control: { type: 'inline-radio', labels: { pass: '통과', block: '차단', fail: '실패' } }, description: '차단 = 검수(SafeSearch) 차단 팝업 · 실패 = 일반 실패 토스트' },
    speed: { name: '마키 속도(pt/s)', control: { type: 'range', min: 10, max: 80, step: 5 } },
    pause: { name: '마키 멈춤(초)', control: { type: 'range', min: 0.5, max: 3, step: 0.5 } },
  },
  render: live({
    init: a => ({ screen: 'list', match: PICKS_MATCH, fresh: PICKS_NEW, section: 'match', pickId: '', expanded: false, track: 0, hyped: false, burst: false, menu: null, toast: '',
      chosen: [], playing: '', order: [], cover: '', title: '', desc: '', focus: '', photos: a.myPhotos ? MY_PHOTOS : [], picked: '', popup: false, coverToast: '' }),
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
      ['.ds-popup .ds-button--primary', (s, { args, later }) => s.popup === true ? closePopup(later, 'ios', x => ({ ...x, popup: false, ...upload(x, { ...args, upload: 'pass' }, later) })) : s.popup ? {} : undefined],
      ['.ds-popup__decline', (s, { later }) => s.popup === true ? closePopup(later) : s.popup ? {} : undefined],
      // 메인·전체보기
      ['.ds-section a', (s, { i }) => s.screen === 'list' ? go(s, 'all', { section: i ? 'new' : 'match' }) : undefined],
      ['.ds-pick-tile__fire', (s, { el }) => { const p = pickAt(s, el); return p && !p.mine ? patchPick(s, p.id, toggleFire) : {} }],
      ['.ds-pick-tile', (s, { el }) => { const p = pickAt(s, el); return p ? go(s, 'detail', { pickId: p.id, expanded: false }) : undefined }],
      ['.ds-button--fab', s => go(s, 'compose', { chosen: [], playing: '' })],
      // 상세
      ['.ds-pick-hero__more', () => ({ expanded: true })],
      ['.ds-pick-hero__fire', s => { const p = findPick(s, s.pickId); return p.mine ? {} : patchPick(s, p.id, toggleFire) }],
      ['.ds-pick-hero__play', s => go(s, 'play', { track: 0, hyped: false, burst: false })],
      ['.ds-pick-hero__share, .ds-pick-track__more', () => ({})],
      ['.ds-pick-track', (s, { i }) => go(s, 'play', { track: i, hyped: false, burst: false })],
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
      ['.ds-keyboard', s => s.focus === 'title' ? { title: '비 오는 날 창밖 보면서 듣는 노래', focus: '' }
        : s.focus === 'desc' ? { desc: '비 오는 날 창밖 보면서 듣는 노래예요.\n한 줄 소개는 100자·줄바꿈 3개까지.', focus: '' } : undefined],
      ['.ds-field', (s, { i }) => s.screen === 'settings' ? { focus: i ? 'desc' : 'title' } : undefined],
      ['.ds-cover-opt', s => s.screen === 'settings' ? go(s, 'cover', { picked: '', popup: false }) : undefined],
      ['.ds-button--primary', (s, { later }) => {
        if (s.screen !== 'settings') return undefined
        const ts = order(s)
        const mine = { id: `u${Date.now()}`, kind: 'user', title: s.title || fallback(ts), nickname: ME, tracks: ts, cover: ts[0].cover, photo: s.cover.startsWith('ph-') ? s.cover : '',
          genres: ['인디', '록'], reactions: 0, reacted: false, mine: true, desc: s.desc }
        return { ...s, screen: 'list', stack: [], fresh: [mine, ...s.fresh], menu: null, ...toast('pick-uploaded', later) }
      }],
      // 커버 고르기
      ['.ds-cover-opt__add, .pick-cover-add', (s, { args, later }) => s.screen === 'cover' ? upload(s, args, later) : undefined],
      ['.ds-cover-opt', (s, { i }) => s.screen === 'cover' ? { picked: [...order(s).map(t => t.cover), ...s.photos][i] } : undefined],
      ['.ds-button--small', s => s.screen === 'cover' ? back(s, { cover: s.picked || s.cover }) : undefined],
      // 뒤로(전체보기·상세·새 픽 설정·커버 고르기)
      ['.ds-nav .glass-btn', s => back(s, { focus: '' })],
    ],
  }) }
