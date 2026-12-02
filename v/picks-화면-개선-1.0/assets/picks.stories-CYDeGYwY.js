import{l as N,b as q,g as Y}from"./live-DCCRicyX.js";import{c as K,a as b,e as W,t as R,D as G}from"./motion-DlH_cEOZ.js";import{P as z,a as U,b as J,c as Q,d as V,e as X,f as Z}from"./picks-CK83adhl.js";import{T as o,M as j,P as x,a as P}from"./data-noQGLjdR.js";import"./button-WsS0bk8m.js";import"./menu-sheet-CLnGtBRH.js";import"./feed-track-DIy1RR0S.js";import"./pill-on-dark-AFKXiiFh.js";import"./feed-header-BjcC2jIn.js";import"./nav-bar-DAzBf0YD.js";import"./search-bar-B9JuTYWr.js";import"./section-header-Ci2RYh2a.js";import"./track-row-Cg8pxMr0.js";import"./text-field-B3BeJLiE.js";import"./pick-tile-aRZ5P0Fq.js";import"./pick-hero-DdjGqNuV.js";import"./marquee-D4C3kCsd.js";import"./pick-track-row-BYA3jBK_.js";import"./cover-option-f7P45mGT.js";import"./keyboard-C8TAjGT_.js";import"./toast-_TdRpESI.js";import"./popup-CCqPWgic.js";import"./tab-bar-BI7PIY6z.js";const d=(e,t,n={},u)=>({...Y(e,t,n,u),saved:[...e.saved||[],Object.fromEntries(Object.keys(n).map(r=>[r,e[r]]))]}),B=(e,t={})=>e.stack?.length?{...q(e),...e.saved?.at(-1)||{},...t,saved:(e.saved||[]).slice(0,-1)}:e,Me={title:"Screens/2. Picks",parameters:{layout:"centered"}},T=[{date:"2026년 10월 7일",tracks:[o.seasons,o.cheeky,o.bulssi]},{date:"2026년 10월 5일",tracks:[o.bluff,o.always,o.fireworks,o.comedown]}],v=T.flatMap(e=>e.tracks),ee=["록","인디","힙합/랩","R&B/소울","팝","재즈","일렉트로닉","포크/어쿠스틱","발라드","클래식","메탈","J-Pop"],w=(e,t)=>t?e.map((n,u)=>({...n,genres:ee.slice(u%3,u%3+t)})):e,ne="digger_lover",O=[["w47","11월 4주차 주간 추천",[o.farewell,o.friends,o.intro,o.lonely,o.findme]],["w46","11월 3주차 주간 추천",[o.truth,o.cannons,o.cheeky,o.bluff,o.always]]].map(([e,t,n])=>({id:e,kind:"weekly",title:t,nickname:"Dignify",tracks:n,cover:n[0].cover,genres:["인디"],reactions:0,desc:""})),f=(e,t)=>[...e.match,...e.fresh,...O,...e.extras||[]].find(n=>n.id===t),te=(e,t)=>{const n=[...e.match,...e.fresh].filter(u=>u.kind==="user"&&u.nickname===t);return e.otherN==="sample"?n:[...n,...(e.extras||[]).filter(u=>u.nickname===t)].slice(0,+e.otherN+1)},A=(e,t)=>t.kind==="weekly"?O.filter(n=>n.id!==t.id):t.kind==="editor"?e.match.filter(n=>n.kind==="editor"&&n.id!==t.id):te(e,t.nickname).filter(n=>n.id!==t.id).slice(0,e.otherN==="sample"?99:+e.otherN),ue=(e,t)=>t==="sample"?[]:[...new Set(e.filter(n=>n.kind==="user").map(n=>n.nickname))].flatMap(n=>e.filter(u=>u.kind==="user"&&u.nickname!==n).slice(0,10).map((u,r)=>({...u,id:`x-${n}-${r}`,nickname:n,mine:!1,reacted:!1}))),$=e=>e.section==="match"?e.match:e.section==="new"?e.fresh:A(e,f(e,e.fromPick)),se=e=>({weekly:"지난 주간 추천",editor:"Dignify의 다른 픽",user:`@${e.nickname}의 다른 픽`})[e.kind],re=e=>e.screen==="list"?[...e.match.slice(0,10),...e.fresh.slice(0,10)]:e.screen==="all"?$(e):e.screen==="detail"?A(e,f(e,e.pickId)):[],g=(e,t)=>re(e)[[...t.closest(".sb-live").querySelectorAll(".ds-pick-tile")].indexOf(t.closest(".ds-pick-tile"))],S=(e,t,n)=>({match:e.match.map(u=>u.id===t?n(u):u),fresh:e.fresh.map(u=>u.id===t?n(u):u)}),L=e=>({...e,reacted:!e.reacted,reactions:e.reactions+(e.reacted?-1:1)}),C=e=>e.order.map(t=>v.find(n=>n.cover===t)),y=e=>`${e[0].artist}${e.length>1?` 외 ${e.length-1}명`:""}`,ce=(e,t,n)=>{const u=[...e.order];return u.splice(n,0,u.splice(t,1)[0]),{...e,order:u,cover:e.cover.startsWith("ph-")?e.cover:""}},oe=(e,t)=>{const n=document.createElement("div");return n.style.display="contents",n.innerHTML=e,n.querySelectorAll(".ds-track-row__handle").forEach((u,r)=>u.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation();const c=[...n.querySelectorAll(".pick-order .ds-track-row")],i=c[r],a=i.offsetHeight+6,H=s.clientY;try{u.setPointerCapture(s.pointerId)}catch{}i.classList.add("is-dragging");let l=r;const D=p=>{const k=p.clientY-H;i.style.transform=`translateY(${k}px)`,l=Math.max(0,Math.min(c.length-1,r+Math.round(k/a))),c.forEach((_,m)=>{m!==r&&(_.style.transition="transform .2s cubic-bezier(.23,1,.32,1)",_.style.transform=m>r&&m<=l?`translateY(${-a}px)`:m<r&&m>=l?`translateY(${a}px)`:"")})},E=()=>{["pointermove","pointerup","pointercancel"].forEach((p,k)=>u.removeEventListener(p,k?E:D)),l!==r?t(p=>ce(p,r,l)):(i.classList.remove("is-dragging"),i.style.transform="")};u.addEventListener("pointermove",D),u.addEventListener("pointerup",E),u.addEventListener("pointercancel",E)})),n},F=(e,t,n=e.track,u={})=>{const r=t.tracks.length,s=(n%r+r)%r;return Z({track:t.tracks[s],chip:t.genres[0],nickname:t.kind==="user"?t.nickname:"Dignify",index:s+1,total:r,hyped:!1,...u})};let I=0;const ie=(e,t,n)=>{const u=document.createElement("div");u.style.touchAction="none",u.innerHTML=F(e,t,e.track,{hyped:e.hyped,burst:e.burst});const r=R(u,{can:()=>!0,skip:".ds-feed-header, .ds-feed-track__act, .ds-feed-track__hype",layer:s=>F(e,t,e.track+s),done:s=>n(c=>({...c,track:c.track+s,hyped:!1,burst:!1}))});return u.addEventListener("pointerup",s=>{if(r.busy())return;const c=performance.now();if(r.release(c)||s.target.closest(".ds-feed-header, .ds-feed-track__act, .ds-feed-track__hype"))return;const i=c-I<G;I=i?0:c,i&&n(a=>({...a,hyped:!a.hyped,burst:!a.hyped}))}),u},M={title:{max:30,lines:0},desc:{max:100,lines:3}},ae=(e,t)=>{const n=t.focus,u=n&&e.querySelector(".ds-field.is-focused .ds-field__box");if(!u)return e;const r=u.querySelector(".is-placeholder")?.textContent??(n==="title"?y(C(t)):""),s=document.createElement(n==="desc"?"textarea":"input");s.className="pick-input",s.value=t[n],s.maxLength=M[n].max,s.rows=1,s.placeholder=n==="title"?y(C(t)):r||"예) 비 오는 날 퇴근길에 듣는 노래",s.style.cssText="all:unset;flex:1;min-width:0;font:inherit;color:inherit;caret-color:var(--color-brand);white-space:pre-wrap;field-sizing:content";let c=s.value;s.addEventListener("input",()=>{if((s.value.match(/\n/g)||[]).length>M[n].lines){s.value=c;return}c=s.value,t[n]=s.value}),s.addEventListener("keydown",a=>{a.key==="Enter"&&n==="title"&&a.preventDefault()}),u.replaceChildren(s);const i=document.createElement("style");return i.textContent=".pick-input::placeholder{color:var(--color-text-tertiary)}",u.append(i),requestAnimationFrame(()=>{s.focus(),s.setSelectionRange(s.value.length,s.value.length)}),e},de=(e,t,{set:n})=>{const u=e.pickId&&f(e,e.pickId);if(e.screen==="play")return ie(e,u,n);if(e.screen==="detail"){const r=document.createElement("div");r.style.display="contents",r.innerHTML=z({pick:u,expanded:e.expanded,others:A(e,u),speed:t.speed,pause:t.pause});const s=e.descFrom;return e.descFrom=0,requestAnimationFrame(()=>{const c=r.querySelector(".ds-pick-hero__desc");c&&!e.expanded&&c.scrollHeight<=c.clientHeight&&(c.nextElementSibling?.matches(".ds-pick-hero__more")&&c.nextElementSibling.remove(),c.classList.add("is-open")),s&&W(c,s)}),r}return e.screen==="all"?U({section:e.section,picks:$(e),menu:e.menu,title:e.section==="user"?se(f(e,e.fromPick)):""}):e.screen==="compose"?J({selected:e.chosen.length,sections:T.map(r=>({...r,tracks:r.tracks.map(s=>({...s,number:e.chosen.indexOf(s.cover)+1,playing:e.playing===s.cover}))}))}):e.screen==="settings"?ae(oe(Q({tracks:C(e),cover:e.cover,title:e.title,desc:e.desc,focus:e.focus,fallback:y(C(e)),popup:e.popup,toast:e.toast,toastLeaving:e.toastLeaving}),n),e):e.screen==="cover"?V({tracks:C(e),current:e.cover||C(e)[0].cover,picked:e.picked,photos:e.photos}):X({match:e.match,fresh:e.fresh,menu:e.menu,toast:e.toast,toastLeaving:e.toastLeaving})},h={name:"Picks",args:{myPhotos:!1,upload:"pass",otherPicks:"sample",genres:0,speed:30,pause:1.5},argTypes:{myPhotos:{name:"내 사진 있음",control:"boolean",description:"전에 픽 커버로 올린 사진이 있는 유저인가(커버 고르기 「내 사진」)"},upload:{name:"올리기 결과",options:["pass","block","fail"],control:{type:"inline-radio",labels:{pass:"통과",block:"차단",fail:"실패"}},description:"새 픽 설정 「올리기」를 눌렀을 때 서버 결과. 차단 = 검수(SafeSearch) 차단 팝업(앱에선 새로 올린 사진 커버만 — 시안은 커버와 상관없이 보여 준다) · 실패 = 「올리지 못했어요」 토스트(시트는 그대로 — 「올리기」 다시 누르면 재시도). + · 추가는 OS 사진 앨범(시안 밖)이라 눌러도 아무 일 없음"},otherPicks:{name:"유저의 다른 픽 수",options:["sample","0","1","2","3","4","6","10"],control:{type:"select",labels:{sample:"샘플 그대로"}},description:"유저 픽 상세 아래 「@닉네임의 다른 픽」 개수. 0 = 섹션 없음 · 1~2 = 전체보기 없음 · 3 이상 = 전체보기"},genres:{name:"장르 수",control:{type:"range",min:0,max:10,step:1},description:"모든 픽의 장르 개수(0 = 샘플 그대로). 목록 정보줄은 최대 2개, 상세는 칩 전부(줄바꿈)"},speed:{name:"마키 속도(pt/s)",control:{type:"range",min:10,max:80,step:5}},pause:{name:"마키 멈춤(초)",control:{type:"range",min:.5,max:3,step:.5}}},render:N({init:e=>({otherN:e.otherPicks??"sample",extras:ue([...P,...x],e.otherPicks??"sample"),screen:"list",match:w(P,e.genres),fresh:w(x,e.genres),section:"match",pickId:"",expanded:!1,track:0,hyped:!1,burst:!1,menu:null,toast:"",chosen:[],playing:"",order:[],cover:"",title:"",desc:"",focus:"",photos:e.myPhotos?j:[],picked:"",popup:!1}),view:de,holds:[[".ds-pick-tile",(e,{el:t})=>{const n=g(e,t);return n&&n.kind==="user"?{menu:{mine:!!n.mine,nickname:n.nickname}}:void 0}]],taps:[[".ds-feed-header__close",e=>e.screen==="play"?B(e):void 0],[".ds-feed-track__hype",e=>e.screen==="play"?{hyped:!e.hyped,burst:!e.hyped}:void 0],[".ds-menu-sheet__row, .ds-menu-sheet__cancel, .dim",e=>e.menu?{menu:null}:void 0],[".ds-popup .ds-button--primary",(e,{later:t})=>e.popup===!0?K(t,"ios",n=>d({...n,popup:!1},"cover",{picked:""})):e.popup?{}:void 0],[".ds-section a",(e,{i:t})=>e.screen==="list"?d(e,"all",{section:t?"new":"match"}):e.screen==="detail"?d(e,"all",{section:"user",fromPick:e.pickId}):void 0],[".ds-pick-tile__fire",(e,{el:t})=>{const n=g(e,t);return n&&!n.mine?S(e,n.id,L):{}}],[".ds-pick-tile",(e,{el:t})=>{const n=g(e,t);return n?d(e,"detail",{pickId:n.id,expanded:!1}):void 0}],[".ds-button--fab",e=>d(e,"compose",{chosen:[],playing:""},"sheet")],[".ds-pick-hero__more",(e,{el:t})=>({expanded:!0,descFrom:t.previousElementSibling?.getBoundingClientRect().height||0})],[".ds-pick-hero__fire",e=>{const t=f(e,e.pickId);return t.mine?{}:S(e,t.id,L)}],[".ds-pick-hero__play",e=>d(e,"play",{track:0,hyped:!1,burst:!1},"cover")],[".ds-pick-hero__share, .ds-pick-track__more",()=>({})],[".ds-pick-track",(e,{i:t})=>d(e,"play",{track:t,hyped:!1,burst:!1},"cover")],[".ds-nav__secondary",e=>B(e)],[".ds-track-row__select",(e,{i:t})=>{if(e.screen!=="compose")return;const n=v[t].cover;return{chosen:e.chosen.includes(n)?e.chosen.filter(u=>u!==n):[...e.chosen,n]}}],[".ds-track-row",(e,{i:t})=>e.screen==="compose"?{playing:e.playing===v[t].cover?"":v[t].cover}:{}],[".ds-button--small:not(.is-disabled)",e=>e.screen==="compose"?d(e,"settings",{order:e.chosen,cover:"",title:"",desc:"",focus:"",picked:""}):void 0],[".ds-keyboard__return",e=>e.focus?{focus:""}:void 0],[".ds-keyboard",e=>e.focus?{}:void 0],[".ds-field",(e,{i:t})=>e.screen!=="settings"?void 0:e.focus===(t?"desc":"title")?n=>n:{focus:t?"desc":"title"}],[".ds-cover-opt",e=>e.screen==="settings"?d(e,"cover",{picked:"",popup:!1}):void 0],[".ds-button--primary",(e,{args:t,later:n})=>{if(e.screen!=="settings")return;if(t.upload==="block")return{popup:!0};if(t.upload==="fail")return b("upload-fail",n);const u=C(e),r={id:`u${Date.now()}`,kind:"user",title:e.title||y(u),nickname:ne,tracks:u,cover:u[0].cover,photo:e.cover.startsWith("ph-")?e.cover:"",genres:["인디","록"],reactions:0,reacted:!1,mine:!0,desc:e.desc};return{...e,screen:"list",stack:[],hows:[],saved:[],nav:"back-sheet",fresh:[r,...e.fresh],menu:null,...b("pick-uploaded",n)}}],[".ds-cover-opt__add, .pick-cover-add",e=>e.screen==="cover"?{}:void 0],[".ds-cover-opt",(e,{i:t})=>e.screen==="cover"?{picked:[...C(e).map(n=>n.cover),"",...e.photos][t]||e.picked}:void 0],[".ds-button--small",e=>e.screen==="cover"?B(e,{cover:e.picked||e.cover}):void 0],[".ds-nav .glass-btn",e=>B(e,{focus:""})]]})},Te=["Picks"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Picks',
  args: {
    myPhotos: false,
    upload: 'pass',
    otherPicks: 'sample',
    genres: 0,
    speed: 30,
    pause: 1.5
  },
  argTypes: {
    myPhotos: {
      name: '내 사진 있음',
      control: 'boolean',
      description: '전에 픽 커버로 올린 사진이 있는 유저인가(커버 고르기 「내 사진」)'
    },
    upload: {
      name: '올리기 결과',
      options: ['pass', 'block', 'fail'],
      control: {
        type: 'inline-radio',
        labels: {
          pass: '통과',
          block: '차단',
          fail: '실패'
        }
      },
      description: '새 픽 설정 「올리기」를 눌렀을 때 서버 결과. 차단 = 검수(SafeSearch) 차단 팝업(앱에선 새로 올린 사진 커버만 — 시안은 커버와 상관없이 보여 준다) · 실패 = 「올리지 못했어요」 토스트(시트는 그대로 — 「올리기」 다시 누르면 재시도). + · 추가는 OS 사진 앨범(시안 밖)이라 눌러도 아무 일 없음'
    },
    otherPicks: {
      name: '유저의 다른 픽 수',
      options: ['sample', '0', '1', '2', '3', '4', '6', '10'],
      control: {
        type: 'select',
        labels: {
          sample: '샘플 그대로'
        }
      },
      description: '유저 픽 상세 아래 「@닉네임의 다른 픽」 개수. 0 = 섹션 없음 · 1~2 = 전체보기 없음 · 3 이상 = 전체보기'
    },
    genres: {
      name: '장르 수',
      control: {
        type: 'range',
        min: 0,
        max: 10,
        step: 1
      },
      description: '모든 픽의 장르 개수(0 = 샘플 그대로). 목록 정보줄은 최대 2개, 상세는 칩 전부(줄바꿈)'
    },
    speed: {
      name: '마키 속도(pt/s)',
      control: {
        type: 'range',
        min: 10,
        max: 80,
        step: 5
      }
    },
    pause: {
      name: '마키 멈춤(초)',
      control: {
        type: 'range',
        min: 0.5,
        max: 3,
        step: 0.5
      }
    }
  },
  render: live({
    init: a => ({
      otherN: a.otherPicks ?? 'sample',
      extras: extrasFor([...PICKS_MATCH, ...PICKS_NEW], a.otherPicks ?? 'sample'),
      screen: 'list',
      match: withGenres(PICKS_MATCH, a.genres),
      fresh: withGenres(PICKS_NEW, a.genres),
      section: 'match',
      pickId: '',
      expanded: false,
      track: 0,
      hyped: false,
      burst: false,
      menu: null,
      toast: '',
      chosen: [],
      playing: '',
      order: [],
      cover: '',
      title: '',
      desc: '',
      focus: '',
      photos: a.myPhotos ? MY_PHOTOS : [],
      picked: '',
      popup: false
    }),
    view,
    holds: [['.ds-pick-tile', (s, {
      el
    }) => {
      const p = pickAt(s, el);
      return p && p.kind === 'user' ? {
        menu: {
          mine: !!p.mine,
          nickname: p.nickname
        }
      } : undefined;
    }]],
    taps: [
    // 픽 재생
    ['.ds-feed-header__close', s => s.screen === 'play' ? back(s) : undefined], ['.ds-feed-track__hype', s => s.screen === 'play' ? {
      hyped: !s.hyped,
      burst: !s.hyped
    } : undefined],
    // 길게 누르기 메뉴 — 어느 줄이든 닫힌다(신고·차단·수정·삭제는 기존 앱 로직, 시안 범위 밖)
    ['.ds-menu-sheet__row, .ds-menu-sheet__cancel, .dim', s => s.menu ? {
      menu: null
    } : undefined],
    // 커버 고르기 — 검수 차단 팝업
    ['.ds-popup .ds-button--primary', (s, {
      later
    }) => s.popup === true ? closePopup(later, 'ios', x => go({
      ...x,
      popup: false
    }, 'cover', {
      picked: ''
    })) : s.popup ? {} : undefined],
    // 확인 = 커버 고르기로
    // 메인·전체보기
    ['.ds-section a', (s, {
      i
    }) => s.screen === 'list' ? go(s, 'all', {
      section: i ? 'new' : 'match'
    }) : s.screen === 'detail' ? go(s, 'all', {
      section: 'user',
      fromPick: s.pickId
    }) : undefined], ['.ds-pick-tile__fire', (s, {
      el
    }) => {
      const p = pickAt(s, el);
      return p && !p.mine ? patchPick(s, p.id, toggleFire) : {};
    }], ['.ds-pick-tile', (s, {
      el
    }) => {
      const p = pickAt(s, el);
      return p ? go(s, 'detail', {
        pickId: p.id,
        expanded: false
      }) : undefined;
    }], ['.ds-button--fab', s => go(s, 'compose', {
      chosen: [],
      playing: ''
    }, 'sheet')],
    // 상세
    ['.ds-pick-hero__more', (s, {
      el
    }) => ({
      expanded: true,
      descFrom: el.previousElementSibling?.getBoundingClientRect().height || 0
    })], ['.ds-pick-hero__fire', s => {
      const p = findPick(s, s.pickId);
      return p.mine ? {} : patchPick(s, p.id, toggleFire);
    }], ['.ds-pick-hero__play', s => go(s, 'play', {
      track: 0,
      hyped: false,
      burst: false
    }, 'cover')], ['.ds-pick-hero__share, .ds-pick-track__more', () => ({})], ['.ds-pick-track', (s, {
      i
    }) => go(s, 'play', {
      track: i,
      hyped: false,
      burst: false
    }, 'cover')],
    // 새 픽 — 곡 고르기
    ['.ds-nav__secondary', s => back(s)], ['.ds-track-row__select', (s, {
      i
    }) => {
      if (s.screen !== 'compose') return undefined;
      const c = ALL[i].cover;
      return {
        chosen: s.chosen.includes(c) ? s.chosen.filter(x => x !== c) : [...s.chosen, c]
      };
    }], ['.ds-track-row', (s, {
      i
    }) => s.screen === 'compose' ? {
      playing: s.playing === ALL[i].cover ? '' : ALL[i].cover
    } : {}], ['.ds-button--small:not(.is-disabled)', s => s.screen === 'compose' ? go(s, 'settings', {
      order: s.chosen,
      cover: '',
      title: '',
      desc: '',
      focus: '',
      picked: ''
    }) : undefined],
    // 새 픽 설정
    ['.ds-keyboard__return', s => s.focus ? {
      focus: ''
    } : undefined], ['.ds-keyboard', s => s.focus ? {} : undefined],
    // 다른 키 = 입력칸에 커서 되돌림(글자는 맥 키보드로)
    ['.ds-field', (s, {
      i
    }) => s.screen !== 'settings' ? undefined : s.focus === (i ? 'desc' : 'title') ? x => x : {
      focus: i ? 'desc' : 'title'
    }],
    // 입력 중인 칸을 다시 누르면 그대로(커서 위치 유지)
    ['.ds-cover-opt', s => s.screen === 'settings' ? go(s, 'cover', {
      picked: '',
      popup: false
    }) : undefined], ['.ds-button--primary', (s, {
      args,
      later
    }) => {
      if (s.screen !== 'settings') return undefined;
      // 검수·업로드는 「올리기」 때. 앱에선 새로 올린 사진 커버만 검수하지만, 시안은 OS 앨범(새 사진)을 못 그려서 「차단」이면 커버와 상관없이 막는다
      if (args.upload === 'block') return {
        popup: true
      };
      if (args.upload === 'fail') return toast('upload-fail', later);
      const ts = order(s);
      const mine = {
        id: \`u\${Date.now()}\`,
        kind: 'user',
        title: s.title || fallback(ts),
        nickname: ME,
        tracks: ts,
        cover: ts[0].cover,
        photo: s.cover.startsWith('ph-') ? s.cover : '',
        genres: ['인디', '록'],
        reactions: 0,
        reacted: false,
        mine: true,
        desc: s.desc
      };
      return {
        ...s,
        screen: 'list',
        stack: [],
        hows: [],
        saved: [],
        nav: 'back-sheet',
        fresh: [mine, ...s.fresh],
        menu: null,
        ...toast('pick-uploaded', later)
      };
    }],
    // 커버 고르기
    ['.ds-cover-opt__add, .pick-cover-add', s => s.screen === 'cover' ? {} : undefined],
    // OS 사진 앨범(시안 밖)
    ['.ds-cover-opt', (s, {
      i
    }) => s.screen === 'cover' ? {
      picked: [...order(s).map(t => t.cover), '', ...s.photos][i] || s.picked
    } : undefined],
    // '' = + 칸
    ['.ds-button--small', s => s.screen === 'cover' ? back(s, {
      cover: s.picked || s.cover
    }) : undefined],
    // 뒤로(전체보기·상세·새 픽 설정·커버 고르기)
    ['.ds-nav .glass-btn', s => back(s, {
      focus: ''
    })]]
  })
}`,...h.parameters?.docs?.source}}};export{h as Picks,Te as __namedExportsOrder,Me as default};
