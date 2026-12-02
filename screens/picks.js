// 2. Picks 흐름 화면 — 기준: Picks 1117 논의 결론(설계서 v1.0 2026-11-17) > 설계서 이미지 > Features/Picks/*.swift. 픽 재생은 FeedView(mode: .pick)
import { Device, Scroll, Sheet } from './device.js'
import { Button } from '../components/button/button.js'
import { MenuSheet } from '../components/menu-sheet/menu-sheet.js'
import { FeedTrack } from '../components/feed-track/feed-track.js'
import { FeedHeader } from '../components/feed-header/feed-header.js'
import { NavBar } from '../components/nav-bar/nav-bar.js'
import { SearchBar } from '../components/search-bar/search-bar.js'
import { SectionHeader } from '../components/section-header/section-header.js'
import { TrackRow } from '../components/track-row/track-row.js'
import { TextField } from '../components/text-field/text-field.js'
import { PickTile } from '../components/pick-tile/pick-tile.js'
import { PickHero } from '../components/pick-hero/pick-hero.js'
import { PickTrackRow } from '../components/pick-track-row/pick-track-row.js'
import { CoverOption } from '../components/cover-option/cover-option.js'
import { Keyboard } from '../components/keyboard/keyboard.js'
import { Toast } from '../components/toast/toast.js'
import { PopupLayer } from '../components/popup/popup.js'
import { PICKS_MATCH, PICKS_NEW } from './data.js'

// Picks 1117 — 메인(두 섹션) · 전체보기 · 상세. 픽 한 개의 모양은 screens/data.js PICKS_MATCH 주석
const tile = (p, variant) => PickTile({ variant, title: p.title, cover: p.cover, photo: p.photo, nickname: p.nickname, kind: p.kind, genres: p.genres, trackCount: p.tracks.length, reacted: p.reacted, mine: p.mine })
const rail = picks => `<div style="display:flex;gap:12px;overflow-x:auto;padding:12px 16px 0;scrollbar-width:none">${picks.map(p => tile(p, 'rail')).join('')}</div>`
const fab = `<div style="position:absolute;left:50%;bottom:99px;transform:translateX(-50%);z-index:91">${Button({ variant: 'fab', label: '새 픽', icon: 'plus' })}</div>`
// 길게 누르기 메뉴 — 기존 로직: 남의 픽 신고·차단, 내 픽 제목 수정·삭제
const menuLayer = m => m ? `<div class="dim" style="background:rgba(0,0,0,.45)"></div><div style="position:absolute;left:8px;bottom:8px;z-index:93">${MenuSheet({ rows: m.mine ? [['제목 수정', false], ['삭제', true]] : [['신고', false], [`@${m.nickname} 차단`, true]] })}</div>` : ''
// 다크 지면 내비(전체보기·상세) — 스크롤 내용이 내비 밑으로 들어가면 지면색으로 흐려진다
const darkNav = title => `<div style="position:absolute;top:54px;inset-inline:0;z-index:50"><div style="position:absolute;inset:-54px 0 -14px;background:linear-gradient(color-mix(in srgb,var(--color-pick-background) 70%,transparent),transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);mask-image:linear-gradient(#000 75%,transparent);-webkit-mask-image:linear-gradient(#000 75%,transparent)"></div><div style="position:relative">${NavBar({ title, leading: true })}</div></div>`

// 메인 — 1번 「내 취향과 겹치는 Pick」(가로, 최대 10) + 2번 「새로 올라온 Pick」(세로, 최신 10). 1번에 나온 픽은 2번에서 뺀다(서버)
export function PicksScreen({ match = PICKS_MATCH, fresh = PICKS_NEW, scroll = 0, menu = null, toast = '', toastLeaving = false } = {}) {
  return Device({ surface: 'dark', time: '12:56', battery: 41, tab: 'picks',
    children: Scroll({ top: 62, scroll, children: `${SectionHeader({ title: '내 취향과 겹치는 Pick', action: '전체보기', onDark: true })}${rail(match.slice(0, 10))}
      <div style="height:32px"></div>${SectionHeader({ title: '새로 올라온 Pick', action: '전체보기', onDark: true })}
      <div style="display:flex;flex-direction:column;gap:16px;padding:14px 16px 160px">${fresh.slice(0, 10).map(p => tile(p, 'row')).join('')}</div>` }),
    overlay: fab + (toast ? `<div class="ds-toast-slot" style="bottom:155px">${Toast({ kind: toast, leaving: toastLeaving })}</div>` : '') + menuLayer(menu) })
}

// 전체보기 — match: 1열 큰 카드(페이지 10, 후보 11+면 같은 순서 반복) · new·user: 2열 그리드. user = 상세 「@닉네임의 다른 픽」 전체보기(title로 제목)
export function PicksAllScreen({ section = 'match', picks = PICKS_MATCH, scroll = 0, menu = null, title = '' } = {}) {
  const body = section === 'match'
    ? `<div style="display:flex;flex-direction:column;gap:28px;padding:8px 16px 48px">${picks.map(p => tile(p, 'wide')).join('')}</div>`
    : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px 12px;padding:8px 16px 48px">${picks.map(p => tile(p, 'grid')).join('')}</div>`
  return Device({ surface: 'dark', time: '12:56', battery: 41,
    children: Scroll({ top: 106, scroll, children: body }) + darkNav(title || (section === 'match' ? '내 취향과 겹치는 Pick' : '새로 올라온 Pick')), overlay: menuLayer(menu) })
}

// 상세 — 자동재생 없음. 전체 재생 = 첫 곡부터, 곡 행 = 그 곡부터(피드 UI .pick). 아래: 에디터 「Dignify의 다른 픽」 · 주간 「지난 주간 추천」 · 유저 「@닉네임의 다른 픽」
// speed·pause: 곡 행 마키 속도(pt/s)·멈춤(초) — 시안에서 조절 중
export function PickDetailScreen({ pick = PICKS_MATCH[1], expanded = false, scroll = 0, others = [], speed = 30, pause = 1.5 } = {}) {
  const p = pick
  const hero = PickHero({ title: p.title, cover: p.cover, photo: p.photo, nickname: p.nickname, kind: p.kind, reactions: p.reactions, reacted: p.reacted, mine: p.mine, genres: p.genres, desc: p.desc, expanded })
  const tracks = `<div style="padding:28px 16px 0"><div style="font:var(--typography-label);font-weight:400;color:var(--color-text-on-dark-tertiary);padding-bottom:4px">${p.tracks.length}곡</div>
    ${p.tracks.map((t, i) => PickTrackRow({ ...t, delay: +(i * .6).toFixed(1), speed, pause })).join('')}</div>`
  // 아래 「다른 픽」 — 140 카드 + 곡 수(Figma Pick 상세_스크롤) + 전체보기. 유저 픽은 「@닉네임의 다른 픽」, 다른 픽이 3개 이상일 때만 전체보기(적은데 전체보기가 있으면 오히려 비어 보인다 — 기획 피드백 2026-11-30)
  const moreTitle = { weekly: '지난 주간 추천', editor: 'Dignify의 다른 픽', user: `@${p.nickname}의 다른 픽` }[p.kind]
  const more = others.length ? `<div style="height:32px"></div>${SectionHeader({ title: moreTitle, action: p.kind !== 'user' || others.length >= 3 ? '전체보기' : '', onDark: true })}
    <div style="display:flex;gap:12px;overflow-x:auto;padding:12px 16px 0;scrollbar-width:none">${others.map(o => tile(o, 'mini')).join('')}</div>` : ''
  return Device({ surface: 'dark', time: '12:56', battery: 41,
    children: Scroll({ scroll, children: `${hero}${tracks}${more}<div style="height:96px"></div>` }) + darkNav(p.title) })
}

export function PickPlayScreen({ track, chip = '록', hyped = true, burst = false, nickname = 'digger_lover', index = 3, total = 12 } = {}) {
  return Device({ surface: 'media', children: `<div style="position:absolute;inset:0">${FeedTrack({ ...track, chip, hyped, burst, height: 852, top: 118, bottom: 106 })}</div>
    <div style="position:absolute;top:54px;inset-inline:0;z-index:10">${FeedHeader({ pick: true, context: `${nickname === 'Dignify' ? nickname : '@' + nickname}의 픽 ${index}/${total}` })}</div>` })
}

// 메뉴 시트(길게 누르기) — 플로우 보드용 한 장
export function PickMenuScreen({ mine = false, nickname = 'wavelover' } = {}) { return PicksScreen({ menu: { mine, nickname } }) }

// 새 픽 시트 공통: Picks 위에 큰 시트
const composeSheet = (children, over = '') => Device({ surface: 'media', time: '12:58', battery: 41, status: 'light',
  children: '<div class="modal-under" style="position:absolute;inset:0;background:var(--color-pick-background);transform:scale(.92) translateY(14px);border-radius:30px;opacity:.6"></div>',
  overlay: Sheet({ kind: 'large', dim: false, children }) + over })

export function PickComposeScreen({ sections = [], selected = 3 } = {}) {
  const rows = sections.map(({ date, tracks }, i) => `<div style="padding:${i ? 10 : 0}px 0 6px;font-size:12px;font-weight:600;color:var(--color-text-tertiary)">${date}</div>${tracks.map(TrackRow).join('')}`).join('')
  return composeSheet(`<div class="grabber"></div><div style="margin-top:4px">${NavBar({ title: '새 픽', back: false, left: '취소' })}</div>
    <div style="padding:8px 20px 20px">${SearchBar({})}</div>${SectionHeader({ variant: 'label', title: '좋아요한 곡' })}
    <div style="flex:1;overflow:hidden;padding:14px 20px 0;display:flex;flex-direction:column;gap:6px">${rows}</div>
    <div style="display:flex;align-items:center;gap:14px;padding:12px 20px 42px;border-top:1px solid rgba(0,0,0,.06)"><span style="flex:1;font-size:14px;color:${selected ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)'}">${selected ? `${selected}곡 선택됨` : '곡을 선택해주세요'}</span>${Button({ variant: 'small', label: '다음', disabled: !selected })}</div>`)
}

// 새 픽 설정(곡 고르기 → 다음) — 커버 · 제목 · 한 줄 소개(선택) · 곡 순서. 제목을 비우면 fallback(PickTitle.fallback)으로 저장
// cover: 지금 커버(앨범 a-* 또는 올린 사진 ph-*). 앨범 커버면 곡 순서를 바꿨을 때 새 첫 곡을 따라간다 — 화면을 부르는 쪽이 정한다
// focus: '' | title | desc — 입력 중인 칸(brand 테두리 + 키보드)
// popup: 검수 차단 팝업(false | true | 'leaving') — 「올리기」를 눌렀을 때 서버가 사진 커버를 막으면 · toast: 일반 실패(올리지 못했어요)
const label = (t, top = 24) => `<div style="margin-top:${top}px;font:var(--typography-label);color:var(--color-text-secondary)">${t}</div>`
export function PickSettingsScreen({ tracks = [], cover = '', title = '', desc = '', focus = '', fallback = 'wave to earth 외 2명', popup = false, toast = '', toastLeaving = false } = {}) {
  const bottom = focus ? Keyboard({ returnKey: '완료' }) : `<div style="padding:12px 16px 42px;border-top:1px solid rgba(0,0,0,.05)">${Button({ variant: 'primary', label: '올리기' })}</div>`
  return composeSheet(`<div style="margin-top:10px">${NavBar({ title: '새 픽 설정' })}</div>
    <div style="flex:1;overflow:auto;padding:0 16px 24px;scrollbar-width:none">
      ${label('커버', 8)}<div style="margin-top:8px">${CoverOption({ art: cover || tracks[0]?.cover, edit: true, size: 96 })}</div>
      <div style="margin-top:24px">${TextField({ label: '제목', value: title, placeholder: fallback, focused: focus === 'title', outline: true })}</div>
      <div style="margin-top:20px">${TextField({ label: '한 줄 소개 (선택)', value: desc, placeholder: '예) 비 오는 날 퇴근길에 듣는 노래', focused: focus === 'desc', multiline: true, outline: true })}</div>
      ${label(`${tracks.length}곡`)}
      <div class="pick-order" style="margin-top:8px;display:flex;flex-direction:column;gap:6px">${tracks.map(t => TrackRow({ ...t, number: 0, handle: true })).join('')}</div>
    </div>${bottom}`, (toast ? `<div class="ds-toast-slot" style="bottom:110px">${Toast({ kind: toast, leaving: toastLeaving })}</div>` : '') + (popup ? blockedPopup(popup) : ''))
}
// 검수 차단 팝업 — Figma 「커버 고르기_차단」(node 52-1094): 동의형 카드에 버튼 한 칸 「확인」(→ 커버 고르기)
const blockedPopup = popup => PopupLayer({ row: true, z: 95, leaving: popup === 'leaving', title: '다른 사진을 업로드해 주세요', message: '커뮤니티 가이드라인에 맞지 않기 때문에,<br>커버로 쓸 수 없는 사진이에요.', accept: '확인', decline: '' })

// 커버 고르기 — 위 큰 미리보기 · 고른 곡의 앨범 커버 · 내 사진(내가 픽 커버로 올렸던 사진, 최신순) · 아래 확인 줄
// current: 들어올 때의 커버 · picked: 여기서 고른 칸('' = 아직 안 고름 — 테두리 없음). 「내 사진」 맨 앞은 늘 + 칸(OS 앨범) — 사진이 있어도 남는다
// 검수는 여기서가 아니라 새 픽 설정 「올리기」 때(PickSettingsScreen popup)
export function PickCoverScreen({ tracks = [], current = '', picked = '', photos = [] } = {}) {
  const shown = picked || current || tracks[0]?.cover
  const head = (t, action = '') => `<div style="display:flex;justify-content:space-between;align-items:center;padding:0 20px;margin-top:24px"><span style="font:var(--typography-label);color:var(--color-text-secondary)">${t}</span>${action ? `<span class="pick-cover-add" style="font:var(--typography-callout);color:var(--color-brand);cursor:pointer">${action}</span>` : ''}</div>`
  const row = items => `<div style="display:flex;gap:16px;overflow-x:auto;padding:10px 20px 0;scrollbar-width:none">${items}</div>`
  const albums = tracks.map(t => CoverOption({ art: t.cover, title: t.title, artist: t.artist, selected: picked === t.cover, size: 72 })).join('')
  const mine = CoverOption({ add: true, size: 72 }) + photos.map(ph => CoverOption({ art: ph, selected: picked === ph, size: 72 })).join('')
  return Device({ surface: 'media', time: '12:58', battery: 41, status: 'light',
    children: '<div class="modal-under" style="position:absolute;inset:0;background:var(--color-pick-background);transform:scale(.92) translateY(14px);border-radius:30px;opacity:.6"></div>',
    overlay: Sheet({ kind: 'large', dim: false, children: `<div style="margin-top:10px">${NavBar({ title: '커버 고르기' })}</div>
      <div style="flex:1;overflow:auto;scrollbar-width:none">
        <i class="art ${shown}" style="width:240px;height:240px;margin:12px auto 0;border-radius:var(--radius-large);box-shadow:0 10px 28px rgba(0,0,0,.12)"></i>
        ${head('고른 곡의 앨범 커버')}${row(albums)}
        ${head('내 사진', photos.length ? '추가' : '')}${row(mine)}
      </div>
      <div style="display:flex;align-items:center;gap:14px;padding:12px 20px 42px;border-top:1px solid rgba(0,0,0,.06)"><span style="flex:1;font:var(--typography-body);color:var(--color-text-primary)">${shown.startsWith('ph-') ? '사진으로 커버 설정' : '앨범으로 커버 설정'}</span>${Button({ variant: 'small', label: '확인' })}</div>` }) })
}
