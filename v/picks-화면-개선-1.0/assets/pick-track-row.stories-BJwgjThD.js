import{P as a}from"./pick-track-row-BYA3jBK_.js";import{o as n,d as t,C as s}from"./_story-BijmNlD_.js";import"./marquee-D4C3kCsd.js";const c=`# PickTrackRow

> 상태: 제안 (Picks 1117)

## 언제 쓰나
픽 상세의 곡 목록. 밝은 지면에서 곡을 고르는 행은 \`TrackRow\`.

## Anatomy
\`\`\`
┌──┐ Farewell to Arms! + Hymn for the Cra░   ···
│52│ 잔나비
└──┘
\`\`\`

## 수치
| 항목 | 토큰 / 값 |
|---|---|
| 행 위아래 | \`spacing.x2-5\` |
| 썸네일 | 52, 라운드 10 |
| 곡명 | \`typography.bodyMedium\`, white |
| 가수 | 13 regular, \`color.textOnDarkTertiary\` |
| ··· | 44 터치 영역, 18, \`color.textOnDarkSecondary\` |

## 동작
- 곡명·가수 중 **칸을 넘는 줄만** 흐른다(\`Marquee\`). 보이는 행 모두, 행마다 시작을 엇갈리게(\`delay\`). 가수 줄은 곡명보다 0.8초 늦게.
- 행 탭 = 픽 재생(피드 UI \`.pick\`) 그 곡부터.
- ··· = 곡 상세(피드의 ···와 같은 기능).

## 플랫폼
| | 이름 | 위치 |
|---|---|---|
| iOS | (신규) | PickDetailView |
| Android | (신규) | |
`,p={title:"Components/Content/PickTrackRow",tags:["autodocs"],parameters:t(c),decorators:[...n(),o=>`<div style="width:361px">${o()}</div>`],render:a,argTypes:{cover:{control:"select",options:s}},args:{cover:"a-farewell",title:"Farewell to Arms! + Hymn for the Cradle",artist:"잔나비",delay:0}},r={},e={args:{cover:"a-loveya",title:"LOVE YA!",artist:"혁오"}},m=["LongTitle","Fits"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    cover: 'a-loveya',
    title: 'LOVE YA!',
    artist: '혁오'
  }
}`,...e.parameters?.docs?.source}}};export{e as Fits,r as LongTitle,m as __namedExportsOrder,p as default};
