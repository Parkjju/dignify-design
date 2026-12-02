import{S as f,r as x}from"./registry-pjmfY0GK.js";import"./data-noQGLjdR.js";import"./tab-bar-BI7PIY6z.js";import"./feed-DDArblh4.js";import"./feed-track-DIy1RR0S.js";import"./pill-on-dark-AFKXiiFh.js";import"./feed-header-BjcC2jIn.js";import"./search-bar-B9JuTYWr.js";import"./recent-searches-DcMiK4AA.js";import"./keyboard-C8TAjGT_.js";import"./track-detail-BoXY4nYS.js";import"./button-WsS0bk8m.js";import"./popup-CCqPWgic.js";import"./coach-gesture-Dq0F-jUF.js";import"./release-notes-CceGxtLd.js";import"./consent-sheet-DkmxDOj2.js";import"./toast-_TdRpESI.js";import"./system-alert-CRt7fUDq.js";import"./picks-CK83adhl.js";import"./menu-sheet-CLnGtBRH.js";import"./nav-bar-DAzBf0YD.js";import"./section-header-Ci2RYh2a.js";import"./track-row-Cg8pxMr0.js";import"./text-field-B3BeJLiE.js";import"./pick-tile-aRZ5P0Fq.js";import"./pick-hero-DdjGqNuV.js";import"./marquee-D4C3kCsd.js";import"./pick-track-row-BYA3jBK_.js";import"./cover-option-f7P45mGT.js";import"./my-BgCoLwTl.js";import"./settings-row-BQgDJDqd.js";import"./segmented-D7ZHsLpe.js";import"./type-hero-BJMtIFIO.js";import"./stat-pair-HIKxk1E3.js";import"./lens-columns-CaUKUx6_.js";import"./my-pick-row-743uoX8l.js";import"./crate-cell-Oc_AW0U_.js";import"./seed-tray-ibQD2q-w.js";import"./filter-chip-CQBSxEKR.js";import"./tooltip-CwYDS6Q8.js";import"./empty-state-CSFNeurQ.js";import"./link-row-CsaWuRq8.js";import"./pick-card-C10KLQzv.js";import"./request-row-DPksExhh.js";import"./artist-request-form-Dukquq6B.js";import"./user-row-DefBl9Ex.js";import"./seed-tile-MVKHPOZQ.js";import"./feed-building-D3I5_bGi.js";import"./share-card-BszQgYcY.js";function S({steps:E=[],scale:m=.5,wrap:F=!1}={}){const h=Math.round(440*m),y=Math.round(900*m),w=(u,e)=>{const v=u.label??f[u.screen]?.[0]??u.screen;return`<figure class="flow__step">
      <div class="flow__frame" style="width:${h}px;height:${y}px"><div style="transform:scale(${m});transform-origin:0 0;width:440px;height:900px;display:grid;place-items:center">${x(u.screen,u.args)}</div></div>
      <figcaption><b>${e+1}. ${v}</b><code>${u.screen}</code>${u.note?`<span>${u.note}</span>`:""}</figcaption></figure>`};return`<style>
    .flow { display: flex; ${F?"flex-wrap: wrap;":""} align-items: flex-start; gap: 8px; padding: 24px; font-family: -apple-system, sans-serif; }
    .flow__step { margin: 0; display: flex; flex-direction: column; gap: 10px; width: ${h}px; flex: none; }
    .flow__frame { overflow: hidden; }
    .flow figcaption { display: flex; flex-direction: column; gap: 3px; padding: 0 6px; }
    .flow figcaption b { font-size: 14px; color: #111827; } .flow figcaption code { font-size: 11px; color: #9CA3AF; }
    .flow figcaption span { font-size: 12px; color: #6B7280; line-height: 1.45; }
    .flow__arrow { flex: none; align-self: center; margin-top: -40px; font-size: 22px; color: var(--color-brand); }
  </style><div class="flow">${E.map((u,e)=>(e?'<span class="flow__arrow">→</span>':"")+w(u,e)).join("")}</div>`}const yu={title:"Flows",render:S,parameters:{layout:"fullscreen"},argTypes:{steps:{control:"object",description:`화면 id: ${Object.keys(f).join(" · ")}`},scale:{control:{type:"range",min:.3,max:1,step:.05}},wrap:{control:"boolean",description:"줄바꿈해서 격자로 보기"}},args:{scale:.5,wrap:!1}},b=[{screen:"feed-coach",note:"손 모션: 1초 안에 두 번 탭 → 1초 쉼 반복. 유저가 더블탭해야 넘어감"},{screen:"feed-coach-hyped",note:"하트 팝 → 페이드아웃. 캡션은 화면 아무 곳 터치 → 사라짐. 게스트면 이 좋아요는 기기에 보관 → 로그인 후 저장"},{screen:"feed-coach-swipe",note:"손 모션: 위로 쓸어 올림. 유저가 다음 곡으로 넘기면 끝"}],C={name:"첫 실행 — 로그인 없이 둘러보기",args:{steps:[{screen:"onboarding-signin",note:"로그인 없이 둘러보기"},...b,{screen:"feed",label:"피드(게스트)",args:{track:{cover:"a-seasons",title:"seasons",artist:"wave to earth"},chip:"인디"}},{screen:"guest-prompt",note:"Picks·마이 탭을 누르면"},{screen:"onboarding-signin-gate",note:"Picks·마이에서 로그인, 또는 두 번째 좋아요부터 바로 이 시트 → 「둘러보기 후 로그인」으로"}]}},n={name:"첫 실행 — 바로 로그인",args:{steps:[{screen:"onboarding-signin",note:"Apple로 계속하기"},{screen:"onboarding-seed",note:"곡 선택 (최대 3곡 → 피드 기준)"},{screen:"onboarding-building",note:"최소 2초, 피드가 늦으면 올 때까지"},...b,{screen:"feed",label:"바로 시작",args:{track:{cover:"a-wss",title:"work, shit, sleep",artist:"jisokuryClub"},chip:"비슷한 곡: work, shit, sleep"}}]}},s={name:"둘러보기 후 로그인",args:{steps:[{screen:"onboarding-signin-gate",note:"게스트가 Picks·마이 또는 두 번째 좋아요에서 로그인 · 코치마크 좋아요는 이때 저장"},{screen:"onboarding-loading",note:"곡 선택 후보를 받는 동안 · 코치마크는 이미 봤으니 생략"},{screen:"onboarding-seed",note:"곡 선택"},{screen:"onboarding-building",note:"최소 2초, 피드가 늦으면 올 때까지"},{screen:"feed",label:"바로 시작",args:{track:{cover:"a-wss",title:"work, shit, sleep",artist:"jisokuryClub"},chip:"비슷한 곡: work, shit, sleep"}}]}},t={name:"피드에서 발견하기",args:{steps:[{screen:"feed",note:"스와이프로 넘기며 듣기"},{screen:"feed",label:"좋아요",note:"더블탭 또는 하트 버튼",args:{hyped:!0}},{screen:"track-detail",note:"••• 버튼 → 상세·스토어"},{screen:"feed-search",note:"검색 버튼"},{screen:"feed",label:"검색 결과",args:{query:"실리카겔",track:{cover:"a-bigvoid",title:"BIG VOID",artist:"실리카겔"},chip:"록"}}]}},r={name:"이번 주 특집",args:{steps:[{screen:"feed",label:"특집 시작",args:{context:"이번 주 특집 1/5",track:{cover:"a-seasons",title:"seasons",artist:"wave to earth"},chip:"인디"}},{screen:"feed",label:"특집 마지막",args:{context:"이번 주 특집 5/5",track:{cover:"a-billann",title:"Bill Loves Ann",artist:"퍼플웨일"},chip:"인디"}},{screen:"feed-consent-night",note:"다 보면 — 다음 곡(평소 피드)으로 넘어간 직후 그 위에. 광고성 동의 true + 기기 권한 허용 + 야간 미응답일 때만. 버튼은 팝업만 닫는다(곡 그대로)"},{screen:"feed-toast",label:"결과",args:{track:{cover:"a-cannons",title:"Cannons",artist:"Phil Wickham"},toast:"night-on"},note:"아니요 → 야간 수신거부 토스트. 21시~다음 날 08시 특집 알림도 그 시각에 받는다"}]}},k={cover:"a-cannons",title:"Cannons",artist:"Phil Wickham"},a={name:"광고성 동의 — 첫 실행",args:{steps:[{screen:"feed",label:"로그인 상태로 피드",note:"로그인 안 했으면 묻지 않음(로그인 뒤 다음 실행). 업데이트로 들어온 기존 유저면 업데이트 소식(1.3.2) 다음"},{screen:"feed-consent",note:"이 기기에서 동의 팝업을 띄운 적 없음 + 좋아요한 곡이 1곡 이상(가장 최근 좋아요의 아티스트). 바깥 탭으로 안 닫힘"},{screen:"feed-toast",label:"알림 받기",args:{track:k,toast:"on"},note:"동의 true 저장 → 기기 권한 설정 전이면 시스템 팝업 → 결과 토스트"},{screen:"feed",label:"나중에",args:{track:k},note:"닫기만 — 저장·통지 없음. 7일 뒤 같은 팝업"}]}},o={name:"광고성 동의 — 좋아요 시점",args:{steps:[{screen:"feed",label:"좋아요",args:{track:{cover:"a-ohio",title:"Ohio",artist:"혁오"},chip:"록",hyped:!0},note:"로그인 · 기기 권한 설정 전 · 실행 2회 이상 · 이번 세션에 권한 팝업 안 봄 · 피드에서(픽 재생·잠금화면 제외)"},{screen:"feed-like-sheet",note:"다음 곡으로 넘긴 직후. 좋아한 아티스트가 처음이거나, 한 번 묻고 「일주일 동안 안 보기」 한 아티스트를 다시 좋아요했을 때"},{screen:"feed-toast",label:"알림 받기",args:{track:{cover:"a-tomboy",title:"TOMBOY",artist:"혁오"},chip:"비슷한 곡: TOMBOY",toast:"on"},note:"동의 true + 시스템 권한 요청 → 결과 토스트"},{screen:"feed",label:"일주일 동안 안 보기",args:{track:{cover:"a-tomboy",title:"TOMBOY",artist:"혁오"},chip:"비슷한 곡: TOMBOY"},note:"시트만 닫는다. 권한은 설정 전 그대로, 7일 뒤 같은 동작에서 다시"}]}},c={name:"광고성 동의 — 마이 › 알림",args:{steps:[{screen:"my-page",note:"「알림」"},{screen:"notification-settings",note:"토글 = 서버 저장 후 바뀜. 기기 알림 권한: 켜짐·꺼짐 → 설정 앱 Dignify 알림 화면, 설정 전 → 눌러도 아무 동작 없음"},{screen:"notification-settings-off",label:"광고성 끔",args:{toast:"off"},note:"야간도 같이 꺼짐 → 수신거부 토스트"},{screen:"notification-settings-off",label:"야간 탭",args:{toast:"need-consent"},note:"광고성이 꺼져 있으면 야간은 못 켠다"},{screen:"notification-settings",label:"저장 실패",args:{toast:"fail"},note:"토글은 그대로"}]}},B={name:"광고성 동의 — 야간",args:{steps:[{screen:"feed",label:"이번 주 특집 5/5",args:{context:"이번 주 특집 5/5",track:{cover:"a-billann",title:"Bill Loves Ann",artist:"퍼플웨일"},chip:"인디"},note:"마지막 곡을 위로 넘기면"},{screen:"feed-consent-night",note:"다음 곡(평소 피드)으로 넘어간 직후 그 위에. 광고성 동의 true + 기기 권한 허용 + 야간 미응답일 때만. 딤 탭으로 안 닫힘, 버튼은 팝업만 닫는다(곡 그대로)"},{screen:"feed-toast",label:"알림 받기",args:{track:{cover:"a-cannons",title:"Cannons",artist:"Phil Wickham"},toast:"night-on"},note:"야간 동의 true → 21시~다음 날 08시 특집 알림도 그 시각에 받는다"},{screen:"feed-toast",label:"아니요",args:{track:{cover:"a-cannons",title:"Cannons",artist:"Phil Wickham"},toast:"night-off"},note:"야간 false 저장 + 수신거부 토스트"},{screen:"notification-settings",label:"마이 › 알림",note:"야간 토글로 언제든 바꿈. 광고성을 끄면 야간도 꺼진다"}]}},i={name:"알림 탭 → 피드 앞 구간",args:{steps:[{screen:"feed-weekly-pick",note:"주간 추천 알림 탭 — 「이번 주 추천 n/m」, m = 추천곡 수(최대 10)"},{screen:"feed-new-release",note:"신곡 알림 탭·앱 열기 — 「좋아요한 아티스트의 신곡 n/m」, 10곡 넘으면 무작위 10곡"},{screen:"feed",label:"구간 끝",note:"구간에서 좋아요했으면 그 곡과 연관된 곡, 아니면 평소 피드"}]}},D={name:"픽 만들기",args:{steps:[{screen:"picks",note:"새 픽 버튼"},{screen:"pick-compose",note:"좋아요한 곡에서 고르기, 검색도 가능"},{screen:"pick-settings",note:"커버 · 제목(비우면 자동) · 한 줄 소개(선택) · 곡 순서 끌기"},{screen:"pick-cover",note:"커버 ✎ → 앨범 커버 또는 내 사진"},{screen:"pick-cover-blocked",note:"사진 커버로 올리기 → 검수 차단(SafeSearch) → 다른 사진 고르기 = 커버 고르기로"},{screen:"picks",label:"올린 뒤",args:{toast:"pick-uploaded"},note:"「새로 올라온 Pick」 맨 위 + 토스트 → 알림 권유 팝업"}]}},l={name:"픽 듣고 반응하기",args:{steps:[{screen:"picks"},{screen:"picks-all-match",note:"「내 취향과 겹치는 Pick」 전체보기"},{screen:"pick-detail",note:"카드 탭 — 자동재생 없음"},{screen:"pick-play",note:"전체 재생 = 첫 곡부터, 곡 행 = 그 곡부터"},{screen:"picks-all-new",note:"「새로 올라온 Pick」 전체보기"},{screen:"pick-menu",note:"카드 길게 누르기 → 신고·차단"}]}},A={name:"내 취향 보기",args:{steps:[{screen:"my-page"},{screen:"digging-profile"},{screen:"digging-profile",label:"좋아요한 곡",args:{scroll:1180}},{screen:"hype-history",note:"전체 보기"},{screen:"hype-history",label:"편집",args:{editing:!0}}]}},p={name:"추천 기준 바꾸기",args:{steps:[{screen:"my-page"},{screen:"seed-picker",note:"최대 3곡 고정"},{screen:"feed",label:"바뀐 피드",args:{chip:"비슷한 곡: seasons",track:{cover:"a-always",title:"Always You",artist:"Supertaste"}}}]}},g={name:"아티스트 요청",args:{steps:[{screen:"feed-search",args:{text:"검정치마",terms:[]}},{screen:"artist-requests",label:"요청 시트",args:{sheet:!0}},{screen:"artist-requests",label:"보냄",args:{sheet:!0,sent:!0}}]}},d={name:"전체 화면",args:{wrap:!0,scale:.4,steps:Object.keys(f).map(E=>({screen:E}))}},wu=["FirstLaunchGuest","FirstLaunch","GuestThenSignIn","Discover","WeeklySet","ConsentFirstRun","ConsentOnLike","ConsentSettings","ConsentNight","LeadSections","MakePick","ListenPick","MyTaste","SeedChange","RequestArtist","AllScreens"];C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '첫 실행 — 로그인 없이 둘러보기',
  args: {
    steps: [{
      screen: 'onboarding-signin',
      note: '로그인 없이 둘러보기'
    }, ...coach, {
      screen: 'feed',
      label: '피드(게스트)',
      args: {
        track: {
          cover: 'a-seasons',
          title: 'seasons',
          artist: 'wave to earth'
        },
        chip: '인디'
      }
    }, {
      screen: 'guest-prompt',
      note: 'Picks·마이 탭을 누르면'
    }, {
      screen: 'onboarding-signin-gate',
      note: 'Picks·마이에서 로그인, 또는 두 번째 좋아요부터 바로 이 시트 → 「둘러보기 후 로그인」으로'
    }]
  }
}`,...C.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: '첫 실행 — 바로 로그인',
  args: {
    steps: [{
      screen: 'onboarding-signin',
      note: 'Apple로 계속하기'
    }, {
      screen: 'onboarding-seed',
      note: '곡 선택 (최대 3곡 → 피드 기준)'
    }, {
      screen: 'onboarding-building',
      note: '최소 2초, 피드가 늦으면 올 때까지'
    }, ...coach, {
      screen: 'feed',
      label: '바로 시작',
      args: {
        track: {
          cover: 'a-wss',
          title: 'work, shit, sleep',
          artist: 'jisokuryClub'
        },
        chip: '비슷한 곡: work, shit, sleep'
      }
    }]
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '둘러보기 후 로그인',
  args: {
    steps: [{
      screen: 'onboarding-signin-gate',
      note: '게스트가 Picks·마이 또는 두 번째 좋아요에서 로그인 · 코치마크 좋아요는 이때 저장'
    }, {
      screen: 'onboarding-loading',
      note: '곡 선택 후보를 받는 동안 · 코치마크는 이미 봤으니 생략'
    }, {
      screen: 'onboarding-seed',
      note: '곡 선택'
    }, {
      screen: 'onboarding-building',
      note: '최소 2초, 피드가 늦으면 올 때까지'
    }, {
      screen: 'feed',
      label: '바로 시작',
      args: {
        track: {
          cover: 'a-wss',
          title: 'work, shit, sleep',
          artist: 'jisokuryClub'
        },
        chip: '비슷한 곡: work, shit, sleep'
      }
    }]
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: '피드에서 발견하기',
  args: {
    steps: [{
      screen: 'feed',
      note: '스와이프로 넘기며 듣기'
    }, {
      screen: 'feed',
      label: '좋아요',
      note: '더블탭 또는 하트 버튼',
      args: {
        hyped: true
      }
    }, {
      screen: 'track-detail',
      note: '••• 버튼 → 상세·스토어'
    }, {
      screen: 'feed-search',
      note: '검색 버튼'
    }, {
      screen: 'feed',
      label: '검색 결과',
      args: {
        query: '실리카겔',
        track: {
          cover: 'a-bigvoid',
          title: 'BIG VOID',
          artist: '실리카겔'
        },
        chip: '록'
      }
    }]
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: '이번 주 특집',
  args: {
    steps: [{
      screen: 'feed',
      label: '특집 시작',
      args: {
        context: '이번 주 특집 1/5',
        track: {
          cover: 'a-seasons',
          title: 'seasons',
          artist: 'wave to earth'
        },
        chip: '인디'
      }
    }, {
      screen: 'feed',
      label: '특집 마지막',
      args: {
        context: '이번 주 특집 5/5',
        track: {
          cover: 'a-billann',
          title: 'Bill Loves Ann',
          artist: '퍼플웨일'
        },
        chip: '인디'
      }
    }, {
      screen: 'feed-consent-night',
      note: '다 보면 — 다음 곡(평소 피드)으로 넘어간 직후 그 위에. 광고성 동의 true + 기기 권한 허용 + 야간 미응답일 때만. 버튼은 팝업만 닫는다(곡 그대로)'
    }, {
      screen: 'feed-toast',
      label: '결과',
      args: {
        track: {
          cover: 'a-cannons',
          title: 'Cannons',
          artist: 'Phil Wickham'
        },
        toast: 'night-on'
      },
      note: '아니요 → 야간 수신거부 토스트. 21시~다음 날 08시 특집 알림도 그 시각에 받는다'
    }]
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: '광고성 동의 — 첫 실행',
  args: {
    steps: [{
      screen: 'feed',
      label: '로그인 상태로 피드',
      note: '로그인 안 했으면 묻지 않음(로그인 뒤 다음 실행). 업데이트로 들어온 기존 유저면 업데이트 소식(1.3.2) 다음'
    }, {
      screen: 'feed-consent',
      note: '이 기기에서 동의 팝업을 띄운 적 없음 + 좋아요한 곡이 1곡 이상(가장 최근 좋아요의 아티스트). 바깥 탭으로 안 닫힘'
    }, {
      screen: 'feed-toast',
      label: '알림 받기',
      args: {
        track: NOW,
        toast: 'on'
      },
      note: '동의 true 저장 → 기기 권한 설정 전이면 시스템 팝업 → 결과 토스트'
    }, {
      screen: 'feed',
      label: '나중에',
      args: {
        track: NOW
      },
      note: '닫기만 — 저장·통지 없음. 7일 뒤 같은 팝업'
    }]
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: '광고성 동의 — 좋아요 시점',
  args: {
    steps: [{
      screen: 'feed',
      label: '좋아요',
      args: {
        track: {
          cover: 'a-ohio',
          title: 'Ohio',
          artist: '혁오'
        },
        chip: '록',
        hyped: true
      },
      note: '로그인 · 기기 권한 설정 전 · 실행 2회 이상 · 이번 세션에 권한 팝업 안 봄 · 피드에서(픽 재생·잠금화면 제외)'
    }, {
      screen: 'feed-like-sheet',
      note: '다음 곡으로 넘긴 직후. 좋아한 아티스트가 처음이거나, 한 번 묻고 「일주일 동안 안 보기」 한 아티스트를 다시 좋아요했을 때'
    }, {
      screen: 'feed-toast',
      label: '알림 받기',
      args: {
        track: {
          cover: 'a-tomboy',
          title: 'TOMBOY',
          artist: '혁오'
        },
        chip: '비슷한 곡: TOMBOY',
        toast: 'on'
      },
      note: '동의 true + 시스템 권한 요청 → 결과 토스트'
    }, {
      screen: 'feed',
      label: '일주일 동안 안 보기',
      args: {
        track: {
          cover: 'a-tomboy',
          title: 'TOMBOY',
          artist: '혁오'
        },
        chip: '비슷한 곡: TOMBOY'
      },
      note: '시트만 닫는다. 권한은 설정 전 그대로, 7일 뒤 같은 동작에서 다시'
    }]
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '광고성 동의 — 마이 › 알림',
  args: {
    steps: [{
      screen: 'my-page',
      note: '「알림」'
    }, {
      screen: 'notification-settings',
      note: '토글 = 서버 저장 후 바뀜. 기기 알림 권한: 켜짐·꺼짐 → 설정 앱 Dignify 알림 화면, 설정 전 → 눌러도 아무 동작 없음'
    }, {
      screen: 'notification-settings-off',
      label: '광고성 끔',
      args: {
        toast: 'off'
      },
      note: '야간도 같이 꺼짐 → 수신거부 토스트'
    }, {
      screen: 'notification-settings-off',
      label: '야간 탭',
      args: {
        toast: 'need-consent'
      },
      note: '광고성이 꺼져 있으면 야간은 못 켠다'
    }, {
      screen: 'notification-settings',
      label: '저장 실패',
      args: {
        toast: 'fail'
      },
      note: '토글은 그대로'
    }]
  }
}`,...c.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: '광고성 동의 — 야간',
  args: {
    steps: [{
      screen: 'feed',
      label: '이번 주 특집 5/5',
      args: {
        context: '이번 주 특집 5/5',
        track: {
          cover: 'a-billann',
          title: 'Bill Loves Ann',
          artist: '퍼플웨일'
        },
        chip: '인디'
      },
      note: '마지막 곡을 위로 넘기면'
    }, {
      screen: 'feed-consent-night',
      note: '다음 곡(평소 피드)으로 넘어간 직후 그 위에. 광고성 동의 true + 기기 권한 허용 + 야간 미응답일 때만. 딤 탭으로 안 닫힘, 버튼은 팝업만 닫는다(곡 그대로)'
    }, {
      screen: 'feed-toast',
      label: '알림 받기',
      args: {
        track: {
          cover: 'a-cannons',
          title: 'Cannons',
          artist: 'Phil Wickham'
        },
        toast: 'night-on'
      },
      note: '야간 동의 true → 21시~다음 날 08시 특집 알림도 그 시각에 받는다'
    }, {
      screen: 'feed-toast',
      label: '아니요',
      args: {
        track: {
          cover: 'a-cannons',
          title: 'Cannons',
          artist: 'Phil Wickham'
        },
        toast: 'night-off'
      },
      note: '야간 false 저장 + 수신거부 토스트'
    }, {
      screen: 'notification-settings',
      label: '마이 › 알림',
      note: '야간 토글로 언제든 바꿈. 광고성을 끄면 야간도 꺼진다'
    }]
  }
}`,...B.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: '알림 탭 → 피드 앞 구간',
  args: {
    steps: [{
      screen: 'feed-weekly-pick',
      note: '주간 추천 알림 탭 — 「이번 주 추천 n/m」, m = 추천곡 수(최대 10)'
    }, {
      screen: 'feed-new-release',
      note: '신곡 알림 탭·앱 열기 — 「좋아요한 아티스트의 신곡 n/m」, 10곡 넘으면 무작위 10곡'
    }, {
      screen: 'feed',
      label: '구간 끝',
      note: '구간에서 좋아요했으면 그 곡과 연관된 곡, 아니면 평소 피드'
    }]
  }
}`,...i.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '픽 만들기',
  args: {
    steps: [{
      screen: 'picks',
      note: '새 픽 버튼'
    }, {
      screen: 'pick-compose',
      note: '좋아요한 곡에서 고르기, 검색도 가능'
    }, {
      screen: 'pick-settings',
      note: '커버 · 제목(비우면 자동) · 한 줄 소개(선택) · 곡 순서 끌기'
    }, {
      screen: 'pick-cover',
      note: '커버 ✎ → 앨범 커버 또는 내 사진'
    }, {
      screen: 'pick-cover-blocked',
      note: '사진 커버로 올리기 → 검수 차단(SafeSearch) → 다른 사진 고르기 = 커버 고르기로'
    }, {
      screen: 'picks',
      label: '올린 뒤',
      args: {
        toast: 'pick-uploaded'
      },
      note: '「새로 올라온 Pick」 맨 위 + 토스트 → 알림 권유 팝업'
    }]
  }
}`,...D.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '픽 듣고 반응하기',
  args: {
    steps: [{
      screen: 'picks'
    }, {
      screen: 'picks-all-match',
      note: '「내 취향과 겹치는 Pick」 전체보기'
    }, {
      screen: 'pick-detail',
      note: '카드 탭 — 자동재생 없음'
    }, {
      screen: 'pick-play',
      note: '전체 재생 = 첫 곡부터, 곡 행 = 그 곡부터'
    }, {
      screen: 'picks-all-new',
      note: '「새로 올라온 Pick」 전체보기'
    }, {
      screen: 'pick-menu',
      note: '카드 길게 누르기 → 신고·차단'
    }]
  }
}`,...l.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '내 취향 보기',
  args: {
    steps: [{
      screen: 'my-page'
    }, {
      screen: 'digging-profile'
    }, {
      screen: 'digging-profile',
      label: '좋아요한 곡',
      args: {
        scroll: 1180
      }
    }, {
      screen: 'hype-history',
      note: '전체 보기'
    }, {
      screen: 'hype-history',
      label: '편집',
      args: {
        editing: true
      }
    }]
  }
}`,...A.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '추천 기준 바꾸기',
  args: {
    steps: [{
      screen: 'my-page'
    }, {
      screen: 'seed-picker',
      note: '최대 3곡 고정'
    }, {
      screen: 'feed',
      label: '바뀐 피드',
      args: {
        chip: '비슷한 곡: seasons',
        track: {
          cover: 'a-always',
          title: 'Always You',
          artist: 'Supertaste'
        }
      }
    }]
  }
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '아티스트 요청',
  args: {
    steps: [{
      screen: 'feed-search',
      args: {
        text: '검정치마',
        terms: []
      }
    }, {
      screen: 'artist-requests',
      label: '요청 시트',
      args: {
        sheet: true
      }
    }, {
      screen: 'artist-requests',
      label: '보냄',
      args: {
        sheet: true,
        sent: true
      }
    }]
  }
}`,...g.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '전체 화면',
  args: {
    wrap: true,
    scale: 0.4,
    steps: Object.keys(SCREENS).map(screen => ({
      screen
    }))
  }
}`,...d.parameters?.docs?.source}}};export{d as AllScreens,a as ConsentFirstRun,B as ConsentNight,o as ConsentOnLike,c as ConsentSettings,t as Discover,n as FirstLaunch,C as FirstLaunchGuest,s as GuestThenSignIn,i as LeadSections,l as ListenPick,D as MakePick,A as MyTaste,g as RequestArtist,p as SeedChange,r as WeeklySet,wu as __namedExportsOrder,yu as default};
