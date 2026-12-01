// 시안 공통 샘플 데이터 — 커버 클래스는 Foundations › 앨범 커버. Controls에서 JSON으로 바꿀 수 있다.
export const T = {
  cannons: { cover: 'a-cannons', title: 'Cannons', artist: 'Phil Wickham' },
  seasons: { cover: 'a-seasons', title: 'seasons', artist: 'wave to earth' },
  loveya: { cover: 'a-loveya', title: 'LOVE YA!', artist: '혁오' },
  ohio: { cover: 'a-ohio', title: 'Ohio', artist: '혁오' },
  tomboy: { cover: 'a-tomboy', title: 'TOMBOY', artist: '혁오' },
  bigvoid: { cover: 'a-bigvoid', title: 'BIG VOID', artist: '실리카겔' },
  billann: { cover: 'a-billann', title: 'Bill Loves Ann', artist: '퍼플웨일' },
  truth: { cover: 'a-truth', title: 'Truthbuster', artist: '놀이도감' },
  farewell: { cover: 'a-farewell', title: 'Farewell to Arms!', artist: '잔나비' },
  friends: { cover: 'a-friends', title: 'FRIENDS (feat. Friends)', artist: 'shinjihang' },
  intro: { cover: 'a-intro', title: 'Introduction to a Man', artist: '윤상' },
  blame: { cover: 'a-blame', title: 'Blame', artist: 'creespy' },
  shanty: { cover: 'a-shanty', title: 'Shanty', artist: 'Jio' },
  lonely: { cover: 'a-lonely', title: 'Lonely Town, Lonely Street', artist: 'Bill Withers' },
  findme: { cover: 'a-findme', title: 'Find Me!', artist: 'The Poles' },
  wss: { cover: 'a-wss', title: 'work, shit, sleep', artist: 'jisokuryClub' },
  comedown: { cover: 'a-comedown', title: 'Comedown', artist: 'Jazzbois' },
  cheeky: { cover: 'a-cheeky', title: 'Cheeky Bastard (feat. Michael Britt…', artist: 'Bart Dietvorst' },
  bulssi: { cover: 'a-bulssi', title: '불씨', artist: '컨파인드 화이트' },
  bluff: { cover: 'a-bluff', title: 'BLUFF', artist: '존박' },
  always: { cover: 'a-always', title: 'Always You', artist: 'Supertaste' },
  fireworks: { cover: 'a-fireworks', title: '주저하는 연인들을 위해', artist: '잔나비' },
}

export const PICKS = [
  { nickname: 'digger_lover', verified: true, time: '12분 전', title: '모두가 사랑하는 밴드', covers: ['a-loveya', 'a-ohio', 'a-tomboy'], trackCount: 12, reactions: 3, reacted: true },
  { nickname: 'wavelover', time: '1시간 전', title: '국내 브릿팝 루키 🔥', covers: ['a-bigvoid', 'a-billann', 'a-truth'], trackCount: 10, reactions: 1 },
]

export const CRATE = [
  { date: '2026년 10월 7일', items: [T.farewell, T.friends, T.intro, T.seasons, T.bulssi] },
  { date: '2026년 10월 5일', items: [T.blame, T.shanty] },
  { date: '2026년 10월 1일', items: [T.lonely, T.ohio, T.bigvoid, T.findme, T.wss] },
  { date: '2026년 9월 28일', items: [T.comedown, T.truth, T.billann] },
  { date: '2026년 9월 24일', items: [T.cannons, T.tomboy] },
]

// 좋아요한 곡(최근 순) + 장르 — 마이 「추천 기준 곡」
export const LIKED = [
  { ...T.farewell, genre: '록' }, { ...T.ohio, genre: '록' }, { ...T.blame, genre: 'R&B/소울' }, { ...T.friends, genre: '힙합/랩' },
  { ...T.intro, genre: '팝' }, { ...T.seasons, genre: '인디' }, { ...T.bulssi, genre: '록' }, { ...T.shanty, genre: 'R&B/소울' },
  { ...T.loveya, genre: '록' }, { ...T.wss, genre: '인디' }, { ...T.lonely, genre: 'R&B/소울' }, { ...T.billann, genre: '인디' },
]

// ── Picks 1117 ── 픽 한 개 = { id, kind: user | editor | weekly, title, nickname, cover(첫 곡 커버) | photo(올린 사진 ph-*), tracks, genres(곡 장르 개수 내림차순 전부), reactions, reacted, desc }
// 주간·에디터(Dignify) 픽은 🔥·길게 누르기가 없다. 주간 추천 제목은 릴리즈 때 정한다(임시값).
const L = Object.values(T)
const tr = (from, n) => Array.from({ length: n }, (_, i) => L[(from + i) % L.length])
const pick = (id, kind, title, nickname, tracks, genres, more = {}) => ({ id, kind, title, nickname, tracks, cover: tracks[0].cover, genres, reactions: 0, reacted: false, desc: '', ...more })

export const PICKS_MATCH = [
  pick('w48', 'weekly', '11월 5주차 주간 추천', 'Dignify', [T.ohio, T.seasons, T.bigvoid, T.blame, T.shanty], ['록', '인디', 'R&B/소울'],
    { desc: '지난주에 좋아요한 곡을 바탕으로 고른 다섯 곡이에요.' }),
  pick('e12', 'editor', '모두가 사랑하는 밴드', 'Dignify', [...tr(2, 6), { ...T.farewell, title: 'Farewell to Arms! + Hymn for the Cradle (Live at Olympic Hall)', artist: '잔나비 (JANNABI) & The Seoul Philharmonic' }, ...tr(9, 5)], ['록', '인디', '힙합/랩', 'R&B/소울'],
    { desc: '한 번쯤 들어 봤을 밴드들의, 한 번도 안 들어 봤을 곡. 공연장에서 떼창이 나오는 곡보다 앨범 B면에 숨어 있던 곡 위주로 골랐어요. 처음 듣는 사람도 두 번째 곡쯤에서 밴드 이름을 검색하게 될 거예요.\n이어폰보다는 스피커로, 볼륨은 조금 크게 들어 주세요.' }),
  pick('e11', 'editor', '오래 걷고 싶은 날 2줄까지도 됩니다! 그거보다 더 길면 말줄임', 'Dignify', tr(8, 8), ['인디', '록']),
  pick('e10', 'editor', '비 오는 날 틀어두는 실리카겔', 'Dignify', [T.bigvoid, ...tr(12, 6)], ['록']),
  pick('u31', 'user', '새벽 세 시의 시티팝', 'citynight', tr(15, 7), ['팝', 'R&B/소울'], { reactions: 41 }),
  pick('u29', 'user', '혁오 입문 6곡인데 두 줄은 넘어가는 제목', 'hyuk_fan', [T.tomboy, T.loveya, T.ohio, ...tr(18, 3)], ['록'], { reactions: 128, reacted: true }),
  pick('e09', 'editor', '재즈힙합으로 시작하는 아침', 'Dignify', [T.comedown, ...tr(4, 9)], ['재즈', '힙합/랩']),
]

export const PICKS_NEW = [
  pick('u40', 'user', '국내 브릿팝 루키', 'wavelover', [T.billann, ...tr(6, 9)], ['록', '인디'], { reactions: 3 }),
  pick('u39', 'user', '재즈힙합으로 시작하는 아침', 'moonbeat', [T.wss, ...tr(10, 9)], ['힙합/랩', '재즈'], { reactions: 12, reacted: true }),
  pick('u38', 'user', '제목은 최대 길이보다 길어지면 아마 이렇게 말줄임', 'citynight', [T.always, ...tr(1, 6)], ['팝'], { reactions: 1 }),
  pick('u37', 'user', '잔잔한 밤 산책 플레이리스트', 'digger_lover', [T.fireworks, ...tr(14, 7)], ['인디', '록'], { photo: 'ph-4', mine: true }),
  pick('u36', 'user', '고백 전날 듣는 노래', 'loveletter', [T.lonely, ...tr(3, 8)], ['R&B/소울', '재즈'], { reactions: 7 }),
  pick('u35', 'user', '친구들이랑 드라이브', 'roadtrip', [T.friends, ...tr(9, 13)], ['팝', '힙합/랩'], { reactions: 25 }),
  pick('u34', 'user', '여름밤 시티팝', 'citynight', [T.intro, ...tr(16, 5)], ['팝'], { reactions: 0 }),
  pick('u33', 'user', '퍼플웨일 처음 듣는 사람', 'deepdiver', [T.billann, ...tr(5, 4)], ['인디']),
  // 「@닉네임의 다른 픽」 전체보기 보기용 — citynight는 다른 픽 3개(전체보기 있음), moonbeat는 1개(없음)
  pick('u32', 'user', '퇴근길 시티팝 B면', 'citynight', [T.truth, ...tr(7, 5)], ['팝', 'R&B/소울'], { reactions: 4 }),
  pick('u30', 'user', '비트만 들어도 좋은 재즈힙합', 'moonbeat', [T.comedown, ...tr(11, 6)], ['재즈', '힙합/랩'], { reactions: 9 }),
]

// 「내 사진」 — 내가 픽 커버로 올렸던 사진(서버, 최신순)
export const MY_PHOTOS = ['ph-1', 'ph-2', 'ph-3', 'ph-4']
