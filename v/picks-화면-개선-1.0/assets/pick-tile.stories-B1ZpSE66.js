import{P as d}from"./pick-tile-aRZ5P0Fq.js";import{d as l,C as p,o as m}from"./_story-BijmNlD_.js";const g=`# PickTile

> 상태: 제안 (Picks 1117) — 기존 \`PickCard\`(커버 3장 겹침 카드)를 Picks 메인·전체보기에서 대신한다

## 언제 쓰나
Picks 메인 두 섹션과 두 전체보기. 한 픽 = 커버 한 장 + 제목 (+ 정보줄 + 🔥).

| variant | 자리 | 내용 |
|---|---|---|
| \`rail\` | 메인 「내 취향과 겹치는 Pick」 가로 스크롤 | 커버 + 제목 2줄 |
| \`wide\` | 「내 취향과 겹치는 Pick」 전체보기, 1열 | 1.7:1 커버 + 제목 2줄 + 정보줄 |
| \`grid\` | 「새로 올라온 Pick」 전체보기, 2열 | 정사각 커버 + 제목 1줄 + 정보줄 |
| \`row\` | 메인 「새로 올라온 Pick」 세로 목록 | 썸네일 + 제목 1줄 + 정보줄 + 🔥 |
| \`mini\` | 상세 아래 「다른 픽」 가로 줄 | 140 정사각 + 제목 1줄 + 곡 수 |

## Anatomy
\`\`\`
rail            wide                               row
┌───────┐       ┌───────────────────────────┐      ┌────┐ 국내 브릿팝 루키            (🔥)
│ 185²  │       │ 361×212 커버(가운데 크롭)  │      │ 64 │ @wavelover · 록, 인디 · 10곡
└───────┘       └───────────────────────────┘      └────┘
제목 2줄         제목 2줄(17 semibold)
                @user · 록, 힙합/랩 · 10곡
\`\`\`

## 정보줄
\`@유저 · 장르1, 장르2 · N곡\` — 장르는 픽 곡 장르를 개수 내림차순으로 최대 2개(동수면 앞 곡 장르 먼저, \`genre_name_ko\`). 주간·에디터 픽은 \`Dignify\`(@ 없음). 곡 수는 여기 한 번만 쓴다(커버 위 +N 없음).

## 수치
| 항목 | 토큰 / 값 |
|---|---|
| 커버 라운드 | \`radius.medium\` (row 썸네일은 \`radius.small\`) |
| rail | 폭 185, 커버 185×185, 카드 간격 12, 제목 \`typography.body\` 2줄 |
| wide | 높이 212(361 폭에서 1.7:1), 뒤 흐린 커버 blur 28, 제목 \`typography.body\` 2줄(줄바꿈 가능) |
| grid | 2열 간격 12, 정사각 커버, 제목 \`typography.bodyMedium\` 1줄 |
| row | 썸네일 64, 간격 14, 제목 \`typography.bodyMedium\` 1줄 |
| 정보줄 | 13 regular, \`color.textOnDarkTertiary\`, 1줄 말줄임 |
| 🔥 | 원 32, \`color.fillOnDarkSubtle\`. 누름 = \`color.brand\` 채움. **숫자 없음** |

## 동작
- 탭 = 픽 상세.
- 길게 누르기 = 메뉴 시트(남의 픽 신고·차단 / 내 픽 제목 수정·삭제 — 기존 로직). 주간·에디터 픽은 막는다.
- 🔥 = 곡 좋아요와 같은 동작(토글·눌림·게스트 로그인 유도). 내 픽은 표시만. 주간·에디터 픽엔 없다.
- 눌림: 커버 0.97 (wide는 카드 0.98), 🔥 0.9.

## 플랫폼
| | 이름 | 위치 |
|---|---|---|
| iOS | (신규) | \`Features/Picks/PickListView.swift\` |
| Android | (신규) | Picks 화면 |

## 하지 말 것
- 목록에 🔥 개수를 쓰지 않는다 — 상세에서만 \`300🔥\`.
- 커버 위에 곡 수(+N)를 겹치지 않는다.
`,w={title:"Components/Content/PickTile",tags:["autodocs"],parameters:l(g),decorators:m(),render:u=>`<div style="width:${{mini:140,rail:185,wide:361,grid:174,row:361}[u.variant]}px">${d(u)}</div>`,argTypes:{variant:{control:"inline-radio",options:["mini","rail","wide","grid","row"]},kind:{control:"inline-radio",options:["user","editor","weekly"]},cover:{control:"select",options:p},photo:{control:"select",options:["","ph-1","ph-2","ph-3","ph-4","ph-5"]}},args:{variant:"rail",title:"모두가 사랑하는 밴드",cover:"a-loveya",photo:"",nickname:"wavelover",kind:"user",genres:["록","힙합/랩","인디"],trackCount:12,reacted:!1,mine:!1}},r={},e={args:{title:"오래 걷고 싶은 날 2줄까지도 됩니다! 그거보다 더 길면 말줄임",cover:"a-farewell"}},a={args:{variant:"wide"}},n={args:{variant:"grid",title:"비 오는 날 틀어두는 실리카겔",cover:"a-bigvoid"}},o={args:{variant:"row",title:"국내 브릿팝 루키",cover:"a-billann"}},i={args:{variant:"row",reacted:!0}},s={args:{variant:"row",mine:!0,photo:"ph-4",nickname:"digger_lover"}},t={args:{variant:"wide",kind:"editor"}},c={args:{variant:"mini",title:"새벽에 듣는 재즈",cover:"a-billann",trackCount:8}},k=["Rail","RailLongTitle","Wide","Grid","Row","RowReacted","RowMine","Editor","Mini"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    title: '오래 걷고 싶은 날 2줄까지도 됩니다! 그거보다 더 길면 말줄임',
    cover: 'a-farewell'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'wide'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'grid',
    title: '비 오는 날 틀어두는 실리카겔',
    cover: 'a-bigvoid'
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'row',
    title: '국내 브릿팝 루키',
    cover: 'a-billann'
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'row',
    reacted: true
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'row',
    mine: true,
    photo: 'ph-4',
    nickname: 'digger_lover'
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'wide',
    kind: 'editor'
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'mini',
    title: '새벽에 듣는 재즈',
    cover: 'a-billann',
    trackCount: 8
  }
}`,...c.parameters?.docs?.source}}};export{t as Editor,n as Grid,c as Mini,r as Rail,e as RailLongTitle,o as Row,s as RowMine,i as RowReacted,a as Wide,k as __namedExportsOrder,w as default};
