import{t as m}from"./marquee-D4C3kCsd.js";function y({title:t="모두가 사랑하는 밴드",cover:e="a-loveya",photo:c="",nickname:p="digger_lover",kind:l="user",reactions:s=300,reacted:r=!1,mine:d=!1,genres:_=["인디","록"],desc:i="",expanded:h=!1}={}){const o=l==="user",$=s>0?`<i class="ds-pick-hero__dot" aria-hidden="true"></i><span class="ds-pick-hero__fire-count" aria-label="🔥 ${s}개"><i aria-hidden="true">🔥</i>${s.toLocaleString("ko-KR")}</span>`:"",k=o?`<span>@${p}</span>${$}`:"Dignify",n=i.split(`
`).reduce((a,f)=>a+Math.max(1,Math.ceil(m(f,13)/(361*.92))),0)>3&&!h,u=i?`<p class="ds-pick-hero__desc${n?"":" is-open"}">${i}</p>${n?'<span class="ds-pick-hero__more">더보기</span>':""}`:"",b=o?`<span class="ds-pick-hero__btn ds-pick-hero__fire${r?" is-on":""}${d?" is-static":""}" aria-label="🔥 반응" aria-pressed="${r}">🔥</span>`:"";return`<section class="ds-pick-hero">
  <i class="art ${c||e} ds-pick-hero__bg"></i>
  <i class="art ${c||e} ds-pick-hero__cover"></i>
  <h2>${t}</h2>
  <div class="ds-pick-hero__meta">${k}</div>
  <div class="ds-pick-hero__chips">${_.map(a=>`<span>${a}</span>`).join("")}</div>
  ${u}
  <div class="ds-pick-hero__actions"><button class="ds-button ds-button--primary ds-pick-hero__play"><i class="ic ic-play"></i>전체 재생</button>${b}<span class="ds-pick-hero__btn ds-pick-hero__share" aria-label="공유"><i class="ic ic-share"></i></span></div>
</section>`}export{y as P};
