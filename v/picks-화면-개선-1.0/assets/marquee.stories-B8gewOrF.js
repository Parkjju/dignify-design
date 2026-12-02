import{M as t}from"./marquee-D4C3kCsd.js";import{d as s,o}from"./_story-BijmNlD_.js";const a=`# Marquee

> 상태: 제안 (Picks 1117)

## 언제 쓰나
픽 상세 곡 행의 곡명·가수처럼 **한 줄로 끝까지 읽혀야 하는** 짧은 글자. 말줄임(…)으로 충분한 곳(카드 제목 등)엔 쓰지 않는다.

## Anatomy
\`\`\`
┌ 칸(width) ───────────────┐
│ Farewell to Arms! + Hymn░│  ← 넘치는 줄만 흐르고 오른쪽 끝 12pt가 흐려진다
└──────────────────────────┘
\`\`\`

## 동작
| 항목 | 값 |
|---|---|
| 흐르는 조건 | 글자 폭 > 칸 폭. 들어가는 줄은 가만히 있다 |
| 순서 | 1.5초 멈춤 → 끝이 보일 때까지 흐름 → 1.5초 멈춤 → 처음으로, 반복 |
| 속도 | 약 30pt/s (시안에서 조절 중) |
| 엇갈림 | 보이는 행마다 시작 지연을 다르게(\`delay\`) — 여러 줄이 한꺼번에 움직이지 않게 |
| 범위 | 화면에 보이는 행만 흐른다 |
| 동작 줄이기 | 흐르지 않고 말줄임(…) |

## 수치
| 항목 | 값 |
|---|---|
| 끝 흐림 | 오른쪽 12pt 그라데이션 마스크 (흐르는 줄만) |

## 플랫폼
| | 이름 | 위치 |
|---|---|---|
| iOS | (신규) \`MarqueeText\` | 픽 상세 곡 행 |
| Android | (신규) \`Modifier.basicMarquee\` 기반 | 같음 |

## 하지 말 것
- 넘치지 않는 줄을 흐르게 하지 않는다.
- 한 행의 곡명·가수가 같은 순간에 같이 출발하게 두지 않는다(둘 다 넘치면 가수 줄은 조금 늦게).
`,c={title:"Components/Content/Marquee",tags:["autodocs"],parameters:s(a),decorators:o(),render:e=>`<div style="width:${e.width}px;font-size:${e.size}px;font-weight:${e.weight};color:#fff">${t(e)}</div>`,args:{text:"Farewell to Arms! + Hymn for the Cradle",width:253,size:15,weight:500,delay:0,speed:30,pause:1.5}},n={},r={args:{text:"LOVE YA!"}},p=["Overflowing","Fits"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'LOVE YA!'
  }
}`,...r.parameters?.docs?.source}}};export{r as Fits,n as Overflowing,p as __namedExportsOrder,c as default};
