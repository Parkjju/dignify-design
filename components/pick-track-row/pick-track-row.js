// components/pick-track-row/pick-track-row.md — 픽 상세 곡 행(다크). 곡명·가수 중 잘리는 줄만 흐른다(Marquee)
import { Marquee } from '../marquee/marquee.js'
const TEXT_W = 253   // 393 - 좌우 16×2 - 썸네일 52 - 간격 12 - ••• 44

export function PickTrackRow({ cover = 'a-farewell', title = 'Farewell to Arms! + Hymn for the Cradle', artist = '잔나비', delay = 0, speed = 30, pause = 1.5 } = {}) {
  return `<div class="ds-pick-track"><i class="art ${cover}"></i>
  <span class="ds-pick-track__text"><b>${Marquee({ text: title, width: TEXT_W, size: 15, weight: 500, delay, speed, pause })}</b><span>${Marquee({ text: artist, width: TEXT_W, size: 13, delay: delay + .8, speed, pause })}</span></span>
  <span class="ds-pick-track__more" aria-label="곡 상세"><i class="ic ic-ellipsis"></i></span></div>`
}
