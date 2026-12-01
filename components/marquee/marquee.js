// components/marquee/marquee.md — 한 줄에 안 들어가는 글자만 천천히 흐른다(픽 상세 곡 행).
// width: 글자가 들어갈 칸 폭(pt) · size·weight: 글자 크기·굵기 — 넘침을 재서 흐를지·속도를 정한다. 실제로 움직이는 거리는 CSS가 잰다(100cqw - 글자 폭).
// delay: 시작 지연(초) — 한 화면 안 여러 줄이 동시에 움직이지 않게 엇갈린다.
// 넘침은 실제 글꼴로 잰다(canvas measureText) — 글자 수 어림은 영문 긴 제목을 짧게 쳐서 잘린 줄이 안 흘렀다. 브라우저 밖(빌드 검사)에서만 어림
const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Apple SD Gothic Neo", "Pretendard", sans-serif'   // generated/web/ds.css 본문 글꼴
const charW = (c, s) => /[ㄱ-힝]/.test(c) ? s * .92 : c === ' ' ? s * .27 : /[A-Z]/.test(c) ? s * .66 : s * .55
let ctx
export const textWidth = (text, size, weight = 400) => {
  if (typeof document === 'undefined') return [...text].reduce((w, c) => w + charW(c, size), 0)
  ctx ??= document.createElement('canvas').getContext('2d')
  ctx.font = `${weight} ${size}px ${FONT}`
  return ctx.measureText(text).width
}

export function Marquee({ text = 'Farewell to Arms! + Hymn for the Cradle', width = 253, size = 15, weight = 400, delay = 0, speed = 30, pause = 1.5 } = {}) {
  const over = textWidth(text, size, weight) - width
  if (over <= 0) return `<span class="ds-marquee"><span class="ds-marquee__text">${text}</span></span>`
  // 멈춤 → 끝까지 → 멈춤 → 처음으로. 구간 비율이 줄마다 달라 키프레임을 줄마다 만든다(같은 값이면 이름이 같아 하나로 합쳐진다)
  const move = over / speed, T = pause * 2 + move * 2
  const p = v => (v / T * 100).toFixed(1) + '%'
  const name = `ds-mq-${Math.round(T * 10)}-${Math.round(move * 10)}`
  const end = 'transform: translateX(min(0px, calc(100cqw - 100%)))'
  return `<span class="ds-marquee is-moving"><span class="ds-marquee__text" style="animation: ${name} ${T.toFixed(2)}s linear ${delay}s infinite">${text}</span></span><style>@keyframes ${name} { 0%, ${p(pause)} { transform: none } ${p(pause + move)}, ${p(pause * 2 + move)} { ${end} } 100% { transform: none } }</style>`
}
