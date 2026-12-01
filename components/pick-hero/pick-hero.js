// components/pick-hero/pick-hero.md — 픽 상세 윗부분: 흐린 커버 배경 · 커버 · 제목 · 작성자·🔥수 · 장르 칩 · 한 줄 소개 · 재생 줄
// kind: user | editor | weekly — 주간·에디터는 작성자 Dignify, 🔥 버튼·숫자 없음(공유는 있음)
export function PickHero({ title = '모두가 사랑하는 밴드', cover = 'a-loveya', photo = '', nickname = 'digger_lover', kind = 'user', reactions = 300, reacted = false, mine = false,
  genres = ['인디', '록'], desc = '', expanded = false } = {}) {
  const user = kind === 'user'
  // 🔥 수: 앱 반응 버블(PickListView.reactionBubble)과 같은 순서 — 이모지 앞, 숫자 뒤(semibold). 0이면 안 그린다
  const count = reactions > 0 ? `<i class="ds-pick-hero__dot" aria-hidden="true"></i><span class="ds-pick-hero__fire-count" aria-label="🔥 ${reactions}개"><i aria-hidden="true">🔥</i>${reactions.toLocaleString('ko-KR')}</span>` : ''
  const meta = user ? `<span>@${nickname}</span>${count}` : 'Dignify'
  const about = desc ? `<p class="ds-pick-hero__desc${expanded ? ' is-open' : ''}">${desc}</p>${expanded ? '' : '<span class="ds-pick-hero__more">더보기</span>'}` : ''
  const fire = user ? `<span class="ds-pick-hero__btn ds-pick-hero__fire${reacted ? ' is-on' : ''}${mine ? ' is-static' : ''}" aria-label="🔥 반응" aria-pressed="${reacted}">🔥</span>` : ''
  return `<section class="ds-pick-hero">
  <i class="art ${photo || cover} ds-pick-hero__bg"></i>
  <i class="art ${photo || cover} ds-pick-hero__cover"></i>
  <h2>${title}</h2>
  <div class="ds-pick-hero__meta">${meta}</div>
  <div class="ds-pick-hero__chips">${genres.map(g => `<span>${g}</span>`).join('')}</div>
  ${about}
  <div class="ds-pick-hero__actions"><button class="ds-button ds-button--primary ds-pick-hero__play"><i class="ic ic-play"></i>전체 재생</button>${fire}<span class="ds-pick-hero__btn ds-pick-hero__share" aria-label="공유"><i class="ic ic-share"></i></span></div>
</section>`
}
