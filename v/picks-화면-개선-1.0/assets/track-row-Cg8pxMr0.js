function $({cover:r="a-seasons",title:t="seasons",artist:n="wave to earth",genre:a="",number:s=0,playing:i=!1,check:c=!1,play:e=!0,disabled:o=!1,handle:p=!1}={}){const l=c?s>0:s;return`<div class="ds-track-row${o&&!l?" is-disabled":""}">
  <span class="ds-track-row__thumb"><i class="art ${r}"></i>${e?`<i class="ic ic-${i?"pause":"play"}${i?" is-playing":""}"></i>`:""}</span>
  <span class="ds-track-row__text"><b>${t}</b><span>${n}${a?` · ${a}`:""}</span></span>
  ${p?'<span class="ds-track-row__handle" aria-label="순서 바꾸기"><i class="ic ic-grip"></i></span>':`<span class="ds-track-row__select">${l?`<i class="is-on">${c?'<i class="ic ic-checkmark"></i>':s}</i>`:"<i></i>"}</span>`}
</div>`}export{$ as T};
