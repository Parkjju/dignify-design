import{u as d,j as n,M as l}from"./blocks-C5kbysNS.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CktsKKy8.js";function s(i){const e={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...d(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(l,{title:"가이드/앱 반영 목록"}),`
`,n.jsx(e.h1,{id:"앱-반영-목록",children:"앱 반영 목록"}),`
`,n.jsxs(e.p,{children:["시안 버전마다 ",n.jsx(e.strong,{children:"앱에 고쳐야 할 것"}),"을 빠짐없이 적는다. 맨 위가 최신 버전이다."]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["기준은 ",n.jsx(e.strong,{children:"출시된 앱"}),"이다(지금 iOS 1.2.1). 아직 앱에 안 들어간 버전은 아래 버전부터 차례로 반영한다."]}),`
`,n.jsx(e.li,{children:"같은 화면을 뒤 버전이 다시 고쳤으면 뒤 버전 값이 이긴다. 그 항목에는 「→ 1.x에서 바뀜」이라고 적어 둔다."}),`
`,n.jsx(e.li,{children:"앱에 반영하면 그 버전 제목 옆 상태를 「반영됨 (iOS x.y.z)」로 바꾼다."}),`
`,n.jsxs(e.li,{children:["문구는 한국어가 정본이다. 시안은 한국어만 본다. 앱 문자열 키가 영어라서 ",n.jsx(e.strong,{children:"영어 값은 앱에 반영할 때 한국어 뜻에 맞춰 같이 고친다"})," — 따로 정해 주지 않는다."]}),`
`,n.jsx(e.li,{children:"항목 하나 = 시안 화면 id · 지금 앱(AS-IS) · 바꿀 값(TO-BE) · 앱 위치."}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{id:"picks-화면-개선-10--2026-11-30--확정-2026-12-01기획-승인--상태-반영-전iosandroid-140-예정",children:"Picks 화면 개선 1.0 — 2026-11-30 · 확정 2026-12-01(기획 승인) · 상태: 반영 전(iOS·Android 1.4.0 예정)"}),`
`,n.jsxs(e.p,{children:["Confluence 「[개선]1117 Picks 화면 개선」(설계서 v1.0, 2026-11-17)을 옮겼다. ",n.jsx(e.strong,{children:"기준 순서: 2026-11-30까지 논의해 정한 결론 > 설계서 이미지 > 지금 앱."})," 설계서 이미지와 결론이 다른 곳은 결론을 따랐다(1번 전체보기 정보줄에 곡 수 포함, 목록 🔥 숫자 숨김 등). 시안: ",n.jsx(e.strong,{children:"Screens › 2. Picks"}),"(메인 → 전체보기 → 상세 → 재생, 새 픽 → 설정 → 커버 고르기 → 올리기 한 프로토타입. Controls: 내 사진 있음 · 사진 올리기 결과(통과·차단·실패) · 마키 속도·멈춤) · Flows 「픽 만들기」·「픽 듣고 반응하기」."]}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Picks 메인 — 두 섹션으로"})," (",n.jsx(e.code,{children:"picks"}),", Components › PickTile ",n.jsx(e.code,{children:"rail"}),"·",n.jsx(e.code,{children:"row"})," 신규 · SectionHeader ",n.jsx(e.code,{children:"onDark"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 큰 제목 「Picks」 + 최신순 ",n.jsx(e.code,{children:"PickCard"}),"(커버 3장 겹침, 🔥 숫자, 곡 수, 공유) 한 줄"]}),`
`,n.jsxs(e.li,{children:["TO-BE: 큰 제목 없음(설계서). 위에서부터",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["「내 취향과 겹치는 Pick」 + 「전체보기」(",n.jsx(e.code,{children:"pickAccent"}),") — 가로 스크롤 최대 10, 카드 = 185 정사각 커버 + 제목 2줄(",n.jsx(e.code,{children:"body"}),", 넘치면 …). 카드 간격 12"]}),`
`,n.jsxs(e.li,{children:["「새로 올라온 Pick」 + 「전체보기」 — 세로 목록 최신 10, 행 = 썸네일 64(",n.jsx(e.code,{children:"radius.small"}),") + 제목 1줄(",n.jsx(e.code,{children:"bodyMedium"}),") + 정보줄 + 🔥 원 32. 행 간격 16"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:["섹션 제목 ",n.jsx(e.code,{children:"title2"})," 흰색, 좌우 20 · 카드 좌우 16 · 두 섹션 사이 32"]}),`
`,n.jsx(e.li,{children:"「새 픽」 떠 있는 버튼·탭바 그대로"}),`
`,n.jsx(e.li,{children:"1번 순서: 주간 추천(유저의 가장 최근 weekly_picks 1건) → 에디터 최신 3 → 취향 맞춤(곡 겹침 → 아티스트 겹침 → 장르 점수, 무드 제외, 내 픽 제외, 동점은 유저·날짜 고정 셔플, 좋아요 0·게스트는 🔥순) → 나머지 에디터. 근거 문구 없음"}),`
`,n.jsxs(e.li,{children:["2번: 실유저 픽 최신순(주간·에디터 제외, 시드 픽은 섞는다). ",n.jsx(e.strong,{children:"1번에 나온 픽은 2번 메인에서 뺀다"}),"(서버가 한 응답에서 거름). 전체보기는 섹션별 독립"]}),`
`,n.jsxs(e.li,{children:["서버: 메인 응답에 두 섹션 · ",n.jsx(e.code,{children:"curation_sets"}),"(title, track_ids jsonb, published_at) 신규 — 범위는 ",n.jsx(e.code,{children:"dignify-backend/TODO.md"})]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"Features/Picks/PickListView.swift"})," · Android Picks 화면"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"카드 정보줄·반응"})," (PickTile)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["정보줄 ",n.jsx(e.code,{children:"@유저 · 장르1, 장르2 · N곡"}),"(13 regular ",n.jsx(e.code,{children:"textOnDarkTertiary"}),") — 장르는 픽 곡 장르 개수 내림차순 최대 2(동수면 앞 곡 장르 먼저, ",n.jsx(e.code,{children:"genre_name_ko"}),"). 주간·에디터는 ",n.jsx(e.code,{children:"Dignify"}),"(@ 없음)"]}),`
`,n.jsx(e.li,{children:"곡 수는 정보줄에 한 번만. 커버 위 +N 없음"}),`
`,n.jsxs(e.li,{children:["🔥: ",n.jsx(e.strong,{children:"목록엔 숫자 없음"}),"(상세에서만 ",n.jsx(e.code,{children:"🔥 300"}),"). 원 32 ",n.jsx(e.code,{children:"fillOnDarkSubtle"}),", 누르면 ",n.jsx(e.code,{children:"brand"})," 채움. 곡 좋아요(하트)와 같은 동작 = 토글·눌림(0.9)·게스트 로그인 유도. 픽 🔥는 곡 좋아요 목록에 안 들어간다. 내 픽은 표시만"]}),`
`,n.jsx(e.li,{children:"주간·에디터 카드: 커버 = 첫 곡, 🔥 없음, 길게 누르기 막음"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"카드 길게 누르기 = 메뉴"})," (",n.jsx(e.code,{children:"pick-menu"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 카드의 ··· 버튼 → 메뉴 시트"}),`
`,n.jsx(e.li,{children:"TO-BE: ··· 버튼 없음. 카드 길게 누르기(0.5초) → 같은 메뉴 시트(남의 픽 신고·차단 / 내 픽 제목 수정·삭제 — 기존 로직). 주간·에디터 픽은 반응 없음"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"「내 취향과 겹치는 Pick」 전체보기 (신규)"})," (",n.jsx(e.code,{children:"picks-all-match"}),", PickTile ",n.jsx(e.code,{children:"wide"})," · NavBar ",n.jsx(e.code,{children:"leading"})," 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["내비: 뒤로 + 왼쪽 제목(",n.jsx(e.code,{children:"title2"}),"), 다크 지면, 스크롤 시 내비 아래 블러"]}),`
`,n.jsxs(e.li,{children:["1열 큰 카드: 361×212 커버(1.7:1 ",n.jsx(e.strong,{children:"가운데 크롭"}),", 뒤에 같은 커버 blur 28 — 사진이 늦게 와도 빈 칸 안 보이게) + 제목 2줄(",n.jsx(e.code,{children:"body"}),", 줄바꿈 가능) + 정보줄. 카드 간격 28"]}),`
`,n.jsx(e.li,{children:"메인과 같은 순서. 페이지 10, 끝에서 3번째 카드가 보이면 다음 페이지. 후보 11개 이상이면 같은 순서를 반복(앱 id = pickId + 바퀴), 10개 이하면 한 번"}),`
`,n.jsx(e.li,{children:"탭바: 설계서대로 안 보인다(전체보기·상세 모두)"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"「새로 올라온 Pick」 전체보기 (신규)"})," (",n.jsx(e.code,{children:"picks-all-new"}),", PickTile ",n.jsx(e.code,{children:"grid"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["2열 그리드, 간격 가로 12·세로 20. 정사각 커버 + 제목 1줄(",n.jsx(e.code,{children:"bodyMedium"}),") + 정보줄. 최신순 무한 스크롤"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"픽 상세 (신규)"})," (",n.jsx(e.code,{children:"pick-detail"}),", Components › PickHero · PickTrackRow · Marquee 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 카드 탭 = 바로 재생(풀스크린 줌)"}),`
`,n.jsxs(e.li,{children:["TO-BE: 카드 탭 = 상세. ",n.jsx(e.strong,{children:"진입 시 자동재생 없음"})]}),`
`,n.jsxs(e.li,{children:["위: 흐린 커버 배경(blur 40, 70%, 아래로 지면색에 녹음) · 커버 180(",n.jsx(e.code,{children:"radius.medium"}),") · 제목 ",n.jsx(e.code,{children:"title1"})," · ",n.jsx(e.code,{children:"@유저 • 🔥 300"}),"(구분점 3pt 원, 🔥 앞·숫자 semibold 흰색 — 앱 반응 버블과 같은 순서, 0이면 숫자째 안 보임) · 장르 칩 전부(높이 26, 여러 줄 줄바꿈·가운데) · 한 줄 소개 3줄 + 「더보기」(상세에만, ",n.jsx(e.strong,{children:"3줄을 넘을 때만"})," — 짧으면 안 붙음)"]}),`
`,n.jsx(e.li,{children:"재생 줄: 「전체 재생」(primary 56) + 🔥 56 + 공유 56. 주간·에디터는 🔥 없음, 공유는 있음(공유 카드 닉네임 자리 Dignify)"}),`
`,n.jsxs(e.li,{children:["곡 목록: 「N곡」 + 행(썸네일 52 · 곡명 ",n.jsx(e.code,{children:"bodyMedium"})," · 가수 13 · ···). 행 탭 = 그 곡부터, 전체 재생 = 첫 곡부터 — 둘 다 기존 픽 재생(",n.jsx(e.code,{children:"FeedView(.pick)"}),"). ··· = 곡 상세(피드와 같음)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"마키"}),": 곡명·가수 중 칸을 넘는 줄만 흐른다. 1.5초 멈춤 → 끝까지(약 30pt/s) → 1.5초 멈춤 → 처음으로. 보이는 행 모두, 행마다 시작 0.6초씩 엇갈림, 가수 줄은 0.8초 늦게. 오른쪽 끝 12pt 흐림. 동작 줄이기면 말줄임. 속도·멈춤은 시안 Controls로 조절 중"]}),`
`,n.jsxs(e.li,{children:["맨 아래: 에디터 픽 「Dignify의 다른 픽」, 주간 추천 「지난 주간 추천」· 유저 픽 「@닉네임의 다른 픽」. 「전체보기」는 에디터·주간은 늘, ",n.jsx(e.strong,{children:"유저 픽은 다른 픽이 3개 이상일 때만"}),"(적은데 전체보기가 있으면 콘텐츠가 없어 보인다 — 기획 피드백)(→ ",n.jsx(e.code,{children:"picks-all-user"}),": 내비 제목 = 섹션 제목, 2번 전체보기와 같은 2열 그리드, 그 픽을 뺀 같은 유저 픽 최신순 — 설계서에 화면이 없어 2번 모양을 따름). 카드 = 140 정사각 + 제목 1줄 + 「N곡」(PickTile ",n.jsx(e.code,{children:"mini"}),"), 가로 줄 간격 12"]}),`
`,n.jsx(e.li,{children:"재생 화면 배지: 주간·에디터는 「Dignify의 픽 n/m」(@ 없음)"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"새 픽 설정 (제목 화면 대신)"})," (",n.jsx(e.code,{children:"pick-settings"}),", TextField ",n.jsx(e.code,{children:"outline"}),"·",n.jsx(e.code,{children:"focused"}),"·",n.jsx(e.code,{children:"multiline"})," · TrackRow ",n.jsx(e.code,{children:"handle"})," · CoverOption 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS(",n.jsx(e.code,{children:"pick-compose-title"})," 「제목」): 카드 미리보기 + 제목 칸(30자 카운트) + 곡 목록 + 「올리기」"]}),`
`,n.jsx(e.li,{children:"TO-BE: 내비 「새 픽 설정」. 위에서부터 「커버」(96, 오른쪽 아래 ✎ 배지 → 커버 고르기) · 「제목」 · 「한 줄 소개 (선택)」 · 「N곡」 + 곡 행(오른쪽 ≡ 손잡이) · 「올리기」. 카드 미리보기 없음"}),`
`,n.jsxs(e.li,{children:["제목: 비우면 기존 ",n.jsx(e.code,{children:"PickTitle.fallback"}),"(「(아티스트) 외 N명」)으로 저장 — 플레이스홀더로 보인다. 플레이스홀더 글자만 연하게(",n.jsx(e.code,{children:"textTertiary"}),"), 칸은 흰 바탕 + 1pt ",n.jsx(e.code,{children:"border"})," 테두리(TextField ",n.jsx(e.code,{children:"outline"}),", 높이 48·",n.jsx(e.code,{children:"radius.medium"}),"), ",n.jsx(e.strong,{children:"입력 중 brand 1.5pt 테두리"}),"(UT No.11). 시트 위 그래버 없음 — 왼쪽 위 뒤로 버튼만"]}),`
`,n.jsx(e.li,{children:"한 줄 소개(선택): 플레이스홀더 「예) 비 오는 날 퇴근길에 듣는 노래」, 최대 100자·줄바꿈 3개, 칸이 글자를 따라 늘어난다. 서버에 필드 신규"}),`
`,n.jsxs(e.li,{children:["곡 순서: ≡를 끌어 바꾼다. ",n.jsx(e.strong,{children:"커버가 앨범 커버면 새 첫 곡 커버로 바뀐다"}),"(앨범 커버를 직접 골랐어도). 직접 올린 사진일 때만 유지. 제목 플레이스홀더도 새 첫 곡 기준"]}),`
`,n.jsxs(e.li,{children:["올리기 → 시트 닫힘 → Picks 메인 「새로 올라온 Pick」 맨 위 + 토스트 「새 픽 업로드 성공!」(Toast ",n.jsx(e.code,{children:"pick-uploaded"}),") → 기존 알림 권유 팝업"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"Features/Picks/PickComposeView.swift"}),"(제목 단계) · ",n.jsx(e.code,{children:"PickTitle.swift"})]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"커버 고르기 (신규)"})," (",n.jsx(e.code,{children:"pick-cover"}),", CoverOption)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["내비 「커버 고르기」 · 큰 미리보기 240(",n.jsx(e.code,{children:"radius.large"}),") · 「고른 곡의 앨범 커버」(72 칸 + 곡명·가수, 간격 16) · 「내 사진」(72 칸 가로 줄, ",n.jsx(e.strong,{children:"맨 앞은 늘 + 칸"}),"(OS 사진 앨범) — 사진이 있어도 남는다. 사진이 있으면 제목 오른쪽 「추가」도(Figma 「커버 고르기_사진」)) · 아래 줄 「앨범으로 커버 설정」/「사진으로 커버 설정」 + 「확인」"]}),`
`,n.jsx(e.li,{children:"칸 탭 = 미리보기가 바뀌고 brand 2pt 테두리. 들어올 땐 테두리 없음(지금 커버가 미리보기). 확인 = 설정으로 돌아가며 커버 적용, 뒤로 = 바꾸지 않음"}),`
`,n.jsx(e.li,{children:"「내 사진」 = 내가 픽 커버로 올렸던 사진 재사용 목록(서버, 유저별 최신순). 기기 앨범과 무관"}),`
`,n.jsxs(e.li,{children:[`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"/ 추가 → 시스템 사진 선택 → 앱에서 정사각 크롭·1080px JPEG → GCS 업로드 → 픽엔 URL. 통과하면 「내 사진」 맨 앞에 붙고 바로 골라진다"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:["검수: ",n.jsx(e.strong,{children:"새 픽 설정 「올리기」를 누를 때"}),"(사진을 고를 때가 아님) Cloud Vision SafeSearch 자동 차단 + 기존 신고. 서버 전용 에러코드 → 새 픽 설정 위 팝업(",n.jsx(e.code,{children:"pick-cover-blocked"}),", Figma 「커버 고르기_차단」 — 알림 동의 팝업과 같은 카드: 폭 화면−40·안쪽 20·사이 14·반경 24, 제목 18 bold 가운데, 설명 14 ",n.jsx(e.code,{children:"textSecondary"})," 줄높이 1.66, 버튼 한 칸 꽉 48·반경 16 brand) 「다른 사진을 업로드해 주세요」 / 「커뮤니티 가이드라인에 맞지 않기 때문에,⏎커버로 쓸 수 없는 사진이에요.」 / 「확인」(→ 커버 고르기). 바깥 탭으로 안 닫힘. 일반 실패도 「올리기」 때 기존 「올리지 못했어요. 다시 시도해주세요.」(Toast ",n.jsx(e.code,{children:"upload-fail"}),") — ",n.jsx(e.strong,{children:"새 픽 설정 시트는 닫지 않는다"}),"(제목·소개·곡 순서·커버 그대로, 「올리기」를 다시 누르면 재시도). 지금 앱도 시트는 안 닫고 ",n.jsx(e.code,{children:"errorMessage"}),"만 띄움(",n.jsx(e.code,{children:"Features/Picks/PickComposeView.swift"})," ",n.jsx(e.code,{children:"post()"}),") → 그 자리를 토스트로"]}),`
`,n.jsx(e.li,{children:"기획 추가 논의 중: 차단 사진을 「내 사진」에 안 남기기(추천), 이의 제기 경로"}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"PickComposeView.swift"}),"에 단계 추가 · Android 같음"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"아직 안 정한 것"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"주간 추천 카드 제목(시안은 임시 「11월 5주차 주간 추천」) — 릴리즈 때 정한다"}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{id:"푸시알림-기획-10--2026-11-12--상태-반영-전-ios-132-초안을-대신함--android-반영-전",children:"푸시알림 기획 1.0 — 2026-11-12 · 상태: 반영 전 (iOS 1.3.2 초안을 대신함) · Android 반영 전"}),`
`,n.jsxs(e.p,{children:["Figma 「푸시알림 기획」(작성 2026-11-12)의 화면 설계서 13장 + 화면 플로우를 옮겼다. iOS 1.3.2(빌드 29)에 들어간 광고성 동의 UI는 문구·모양이 초안이라 이 절로 바꾼다. 시안: ",n.jsx(e.strong,{children:"Screens › 6. 광고성 알림"}),"(동의를 받는 곳 전부를 한 프로토타입으로 — 피드·마이 › 알림이 같은 동의 상태를 나눠 쓰고, OS 권한 팝업까지 이어진다. Controls ",n.jsx(e.code,{children:"start"}),"로 시작점) · Screens › 1. 피드(Controls ",n.jsx(e.code,{children:"consent"}),"·",n.jsx(e.code,{children:"likeSheet"}),"·",n.jsx(e.code,{children:"lead"}),") · 3. 마이(시작 ",n.jsx(e.code,{children:"alerts"}),") · Flows 「광고성 동의 — 첫 실행 / 좋아요 시점 / 마이 › 알림」·「이번 주 특집」·「알림 탭 → 피드 앞 구간」."]}),`
`,n.jsx(e.h3,{id:"광고성-알림-노출-규칙--정본-2026-11-17",children:"광고성 알림 노출 규칙 — 정본 (2026-11-17)"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"기준은 화면 설계서 + 아래 결정이다."})," Figma 「00. 화면 플로우」는 설계서와 부딪히는 곳이 있어 참고만 한다(부딪히면 이 절이 이긴다)."]}),`
`,n.jsx(e.p,{children:n.jsx(e.strong,{children:"광고성 정보 3종 — 전부 광고성 동의가 있어야 발송"})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"이번 주 특집(큐레이션) — 직접 고른 세트"}),`
`,n.jsx(e.li,{children:"좋아요한 아티스트의 신곡 — 그 아티스트 신곡이 나오면"}),`
`,n.jsx(e.li,{children:"이번 주 추천 — 좋아요한 곡 기반(앱 업데이트 소식은 「매주 월요일 5곡」, 설계서 배지는 「최대 10곡」 — 곡 수는 서버가 정하고 배지 m은 실제 곡 수)"}),`
`,n.jsxs(e.li,{children:["발송 조건: 광고성 동의 true + 기기 알림 권한 허용. 21시~다음 날 08시엔 ",n.jsx(e.strong,{children:"야간 동의"}),"도 true여야 한다(설계서 야간 토글 설명 기준 신곡·특집. 주간 추천은 낮 발송이라 무관). 야간 동의가 없으면 그 시간엔 보내지 않는다(08시 이후로 미룰지 건너뛸지는 서버가 정한다)"]}),`
`]}),`
`,n.jsx(e.p,{children:n.jsx(e.strong,{children:"동의를 묻는 곳 3곳 + 설정 1곳"})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"A. 첫 실행 동의 팝업"}),"(Popup ",n.jsx(e.code,{children:"row"}),", 「좋아하는 (아티스트)의 신곡, 바로 알려드릴까요?」)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"언제: 신규 유저 = 피드 코치마크를 끝낸 직후. 기존 유저 = 업데이트 후 첫 실행에서 업데이트 소식(새로운 기능) 시트를 닫은 직후"}),`
`,n.jsxs(e.li,{children:["조건: 로그인 · 광고성 동의 미응답 · ",n.jsx(e.strong,{children:"좋아요한 곡 1곡 이상"}),"(아티스트 = 가장 최근 좋아요한 곡의 아티스트. 신규 유저는 코치마크 좋아요가 있어 항상 만족) · 7일 안에 띄운 적 없음. 게스트는 묻지 않고 로그인 뒤 다음 실행에서"]}),`
`,n.jsx(e.li,{children:"알림 받기 → 광고성 동의 true 저장 → 기기 권한 「설정 전」이면 OS 권한 팝업 → 결과 토스트(수신동의). 이미 허용·거부면 토스트만(설정 앱을 자동으로 열지 않는다 — 꺼져 있으면 마이 › 알림 「기기 알림 권한 · 꺼짐」에서 켠다)"}),`
`,n.jsxs(e.li,{children:["나중에 → ",n.jsx(e.strong,{children:"닫기만"}),"(저장·통지 없음). 7일 뒤 같은 조건이면 다시"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"B. 좋아요 시점 신곡 알림 시트"}),"(ConsentSheet, 「(아티스트) 신곡 소식을 받아보세요!」)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["언제: 피드에서 곡을 좋아요하고 ",n.jsx(e.strong,{children:"다음 곡으로 넘긴 직후"}),"(픽 재생·잠금화면 좋아요 제외)"]}),`
`,n.jsx(e.li,{children:"조건: 로그인 · 기기 알림 권한 「설정 전」 · 실행 2회 이상 · 7일 안에 「일주일 동안 안 보기」 안 누름 · 로그인 시트·리뷰 요청·업데이트 소식·트랙 상세가 안 떠 있음"}),`
`,n.jsx(e.li,{children:"알림 받기 → 광고성 동의 true + OS 권한 팝업 → 결과 토스트. 일주일 동안 안 보기 → 닫기만, 7일 뒤 같은 동작에서 다시"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"C. 야간 동의 팝업"}),"(Popup ",n.jsx(e.code,{children:"row"}),", 「밤에도 아티스트 소식을 알려드릴까요?」)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"언제: 이번 주 특집 마지막 곡(5/5)을 넘긴 직후, 다음 곡 위에"}),`
`,n.jsx(e.li,{children:"조건: 광고성 동의 true · 기기 권한 허용 · 야간 동의 미응답"}),`
`,n.jsx(e.li,{children:"알림 받기 → 야간 true + 토스트 / 아니요 → 야간 false + 토스트(둘 다 응답이라 다시 묻지 않는다 — 바꾸려면 마이 › 알림)"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"D. 마이 › 알림"}),"(언제든) — 광고성·야간 토글, 기기 알림 권한. 규칙은 항목 10"]}),`
`]}),`
`,n.jsx(e.p,{children:n.jsx(e.strong,{children:"세션(앱 실행 1회) 규칙"})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["A·B·C는 ",n.jsx(e.strong,{children:"한 실행에 하나만"}),". 기존 권한·제안 팝업(리뷰 요청·픽 올림 알림 권유)과 같은 「이번 실행에 띄움」 플래그를 쓴다(1.3.2 ",n.jsx(e.code,{children:"AppSession.didShowPermissionPopup"}),")"]}),`
`,n.jsx(e.li,{children:"이번 실행에서 광고성 동의를 받았으면 C(야간)는 다음 실행부터"}),`
`,n.jsx(e.li,{children:"우선순위(한 실행에 둘 이상 조건이 맞으면): A → B → C"}),`
`,n.jsxs(e.li,{children:["동의 팝업·시트는 ",n.jsx(e.strong,{children:"버튼으로만 닫힌다"}),"(딤·바깥 탭 무반응). 버튼은 팝업만 닫고 피드 곡은 그대로"]}),`
`]}),`
`,n.jsx(e.p,{children:n.jsx(e.strong,{children:"공통"})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"결과 통지 = 토스트(항목 6), 날짜는 서버 처리일. 전송자 「Dignify의」 포함"}),`
`,n.jsx(e.li,{children:"동의 문구: A·B·C 모두 「'알림 받기'를 누르면 (야간) 광고성 정보 수신에 동의해요.」를 화면에 둔다(B 시트는 설계서에 없어 추가 — 기획 확인 대기)"}),`
`,n.jsx(e.li,{children:"야간 시간 문구는 설계서 그대로 「오전 8:00 ~ 오후9:00」(실제 야간은 21시~08시라 반대로 보인다 — 기획 확인 대기)"}),`
`,n.jsxs(e.li,{children:["7일 기준은 기기 기록(마지막으로 띄운 시각). 미응답/응답은 서버 값(",n.jsx(e.code,{children:"adPushConsentAt"})," null = 미응답)"]}),`
`]}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"팝업 딤 55% → 35% — 앱의 팝업 전부"})," (Components › Popup, 토큰 ",n.jsx(e.code,{children:"color.dim"})," 신규 = ",n.jsx(e.code,{children:"black.35"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: ",n.jsx(e.code,{children:"DSPopupHost"})," 딤 ",n.jsx(e.code,{children:"scrimStrong"}),"(55%). 시트 딤은 이미 35%"]}),`
`,n.jsxs(e.li,{children:["TO-BE: ",n.jsx(e.code,{children:"DSColor.dim"}),". ",n.jsx(e.code,{children:"scrimStrong"}),"은 아트워크 위 배지용으로만"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"Core/DesignSystem/DSPopup.swift"})," · Android ",n.jsx(e.code,{children:"PushOptInPopup.kt"}),"·확인 팝업"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 배경"})," (",n.jsx(e.code,{children:"feed"})," 전부, Components › FeedTrack · patterns/feed-media-surface.md)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 아트워크 1.1배 + ",n.jsx(e.code,{children:"blur 28"})," + ",n.jsx(e.code,{children:"brightness -0.3"})," + ",n.jsx(e.code,{children:"saturation 1.4"}),"(iOS) / 시안은 아래로 짙어지는 그라데이션"]}),`
`,n.jsxs(e.li,{children:["TO-BE: 아트워크 1.1배 + ",n.jsx(e.strong,{children:"blur 38"})," + 위에 ",n.jsxs(e.strong,{children:["검정 45%(",n.jsx(e.code,{children:"color.scrim"}),") 한 겹"]}),". 밝기·채도 조정·그라데이션 없음(Figma 「기본」 프레임 실측)"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"backgroundArtwork(for:size:)"})," · Android 피드 배경"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 상단 줄 — 문구·좌우 여백"})," (",n.jsx(e.code,{children:"feed"})," 전부, Components › FeedHeader)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"모드 알약 문구 AS-IS: 「좋아요한 곡 따라가는 중」 → TO-BE: 「좋아요 따라가는 중」"}),`
`,n.jsxs(e.li,{children:["상단 줄(성향 버튼 · 모드 알약 · 검색) 좌우 AS-IS: 16 → TO-BE: ",n.jsx(e.strong,{children:"20"}),"(설계서 「좌우 padding 변경: 20px」 — 2026-11-17 바로잡음. 처음엔 팝업 카드 여백으로 읽었다)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"아트워크 좌우도 20"}),"(2026-11-17 확정): 폭 = 화면 − 40(393에서 353). AS-IS: 화면 − 48(345). 공유·더보기 줄은 아트워크 오른쪽 끝에 맞춰 같이 따라간다. 제목 묶음 좌우 20은 그대로 → ",n.jsx(e.strong,{children:"피드 화면 좌우 여백이 전부 20"}),". Figma 「기본」 프레임 아트워크는 345로 그려져 있다 — 이 결정이 우선"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"TrackCardView.artworkSide"})," 의 ",n.jsx(e.code,{children:"- 48"})," → ",n.jsx(e.code,{children:"- 40"}),"(픽 재생도 같은 카드) · Android 같은 값"]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"Localizable.xcstrings"})," 「Following your likes」 ko 값 · Android ",n.jsx(e.code,{children:"strings.xml"})]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"첫 실행 광고성 동의 팝업 P02"})," (",n.jsx(e.code,{children:"feed-consent"}),", Components › Popup ",n.jsx(e.code,{children:"row"})," 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS(1.3.2 초안): 브랜드마크 + 「새 음악 소식, 알림으로 받을까요?」 + 긴 설명 + 세로 버튼 「알림 받기」/「나중에」, 딤 탭 = 거부 저장"}),`
`,n.jsxs(e.li,{children:["TO-BE: 마크 없음. 제목 「좋아하는 (아티스트)의 신곡,(줄바꿈) 바로 알려드릴까요?」((아티스트)만 ",n.jsx(e.code,{children:"brand"}),") · 설명 「'알림 받기'를 누르면 광고성 정보 수신에 동의해요.」 · 버튼 가로 두 칸 「나중에 | 알림 받기」"]}),`
`,n.jsxs(e.li,{children:["수치: 카드 폭 = 화면 − 40(좌우 20), 안쪽 20, ",n.jsx(e.code,{children:"radius.large"}),", 묶음 사이 14 · 제목 ",n.jsx(e.code,{children:"title2"}),"(18 bold) 줄 높이 1.4 · 설명 ",n.jsx(e.code,{children:"bodySmall"}),"(14, 신규 토큰) ",n.jsx(e.code,{children:"textSecondary"})," 제목 아래 6 · 버튼 높이 48, 사이 10, 두 칸 같은 폭, 「나중에」 ",n.jsx(e.code,{children:"body"})," ",n.jsx(e.code,{children:"textTertiary"})," 글자만, 「알림 받기」 primary ",n.jsx(e.code,{children:"radius.medium"})," 15 semibold"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"딤 탭으로 닫히지 않는다"}),"(동의는 명시적 선택만)"]}),`
`,n.jsx(e.li,{children:"알림 받기 → 동의 true 저장 → 기기 권한이 설정 전이면 시스템 팝업 → 결과 토스트(6번). 나중에 → 닫기만, 7일 뒤 다시(위 「정한 것」)"}),`
`,n.jsx(e.li,{children:"조건·시점·세션: 위 「노출 규칙 — 정본」 A"}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"showAdConsent"}),"·",n.jsx(e.code,{children:"offerAdConsentIfNeeded"}),"(좋아요 조건·7일 재노출 추가, ",n.jsx(e.code,{children:"didOfferAdConsent"})," 1회 규칙 바뀜) + ",n.jsx(e.code,{children:"PushOptInPopup"}),"에 가로 버튼 모양 · Android ",n.jsx(e.code,{children:"feature/push/"})]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"좋아요 시점 신곡 알림 시트 P05"})," (",n.jsx(e.code,{children:"feed-like-sheet"}),", Components › ConsentSheet 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS(1.3.2 초안): 가운데 팝업 「%@ 신곡이 나오면 알려 드릴까요?」 + 「알림 받기」/「나중에」"}),`
`,n.jsxs(e.li,{children:["TO-BE: 바텀시트. 제목 ",n.jsx(e.code,{children:"title1"})," 두 줄 「",n.jsx(e.strong,{children:"(아티스트) 신곡"}),"(brand)(줄바꿈) 소식을 받아보세요!」 · 설명 「소식을 받으려면 ",n.jsx(e.strong,{children:"기기 설정 > 알림"}),"을 켜주세요.」 · 알림 미리보기 그림(343×120 — 아이콘 = 그 아티스트 앨범 자켓, 어려우면 dignify 로고) · 동의 문구 한 줄(요건 추가) · 「알림 받기」(높이 50, 좌우 12) · 「일주일 동안 안 보기」"]}),`
`,n.jsx(e.li,{children:"알림 받기 → 동의 true + 시스템 권한 요청 → 결과 토스트. 일주일 동안 안 보기 → 닫기만, 7일 뒤 같은 동작에서 다시"}),`
`,n.jsx(e.li,{children:"조건은 1.3.2 그대로(로그인 · 기기 권한 설정 전 · 실행 2회 이상 · 세션당 1회 · 다음 곡으로 넘긴 직후 · 겹침 7건 제외). 「나중에 뒤 같은 아티스트 두 번째 좋아요 때 재질문」은 「7일 뒤」로 바뀜"}),`
`,n.jsxs(e.li,{children:["버튼 색: 설계서 ",n.jsx(e.code,{children:"brand"}),", 화면 원본 검정 → 설계서대로"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"hypeOfferArtist"}),"(팝업 → 시트) · Android 같은 자리"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"처리 결과 통지 → 토스트"})," (",n.jsx(e.code,{children:"feed-toast"}),"·",n.jsx(e.code,{children:"notification-settings*"}),", Components › Toast 신규, 토큰 ",n.jsx(e.code,{children:"color.toastSurface"})," 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS(1.3.2 초안): ",n.jsx(e.code,{children:"MainTabView"})," 확인 팝업(",n.jsx(e.code,{children:"DSNoticePopup"}),") 「귀하가 요청하신 Dignify의 광고성 정보 수신동의가 %@에 처리되었습니다.」"]}),`
`,n.jsxs(e.li,{children:["TO-BE: 탭바 위 8, 좌우 18 토스트, 3초 뒤 페이드 아웃. 제목 「알림 설정을 저장했어요」(",n.jsx(e.code,{children:"callout"})," 흰색) + 설명 「Dignify의 광고성 정보를 YYYY-MM-DD에 동의했어요」 / 「…거부했어요」(",n.jsx(e.code,{children:"caption"})," ",n.jsx(e.code,{children:"textOnDarkSecondary"}),", 마침표 없음 — 2026-11-17 확정). 야간은 「Dignify의 야간 광고성 정보를 YYYY-MM-DD에 동의했어요 / 거부했어요」. 날짜는 서버 응답값"]}),`
`,n.jsxs(e.li,{children:["지면 ",n.jsx(e.code,{children:"toastSurface"}),"(#151719 85%) + 블러 20, 안쪽 12·16, 줄 사이 6, ",n.jsx(e.code,{children:"radius.medium"}),". 피드·라이트 지면 같은 모양"]}),`
`,n.jsx(e.li,{children:"알림의 「수신거부」 액션은 앱이 안 떠 있을 수 있어 로컬 알림 통지를 그대로 둔다"}),`
`,n.jsxs(e.li,{children:["앱: iOS 공용 토스트 신규(",n.jsx(e.code,{children:"PickListView.showToast"})," 참고, ",n.jsx(e.code,{children:"Core/DesignSystem/"}),") → ",n.jsx(e.code,{children:"AppSession.consentNotice"})," 자리 · Android 같음"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"야간 광고성 동의 팝업 P14 (신규)"})," (",n.jsx(e.code,{children:"feed-consent-night"}),", Popup ",n.jsx(e.code,{children:"row"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"이번 주 특집 마지막 곡(5/5)을 넘긴 직후. 조건: 광고성 동의 true + 기기 권한 허용 + 야간 미응답. 아니면 안 띄움"}),`
`,n.jsx(e.li,{children:"제목 「밤에도 아티스트 소식을 알려드릴까요?」 · 설명 「'알림 받기'를 누르면 야간(오전 8:00 ~ 오후9:00)(줄바꿈) 광고성 정보 수신에 동의해요.」 · 「아니요 | 알림 받기」"}),`
`,n.jsx(e.li,{children:"알림 받기 → 야간 동의 true + 토스트 「야간 … 수신동의」 / 아니요 → 야간 false + 토스트 「야간 … 수신거부」"}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"서버 필요:"})," 야간 동의 필드(동의 일자 포함)와 21시~08시 발송 필터 — ",n.jsx(e.code,{children:"dignify-backend/TODO.md"}),"에 올릴 것"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 앞 구간 배지"})," (",n.jsx(e.code,{children:"feed-weekly-pick"}),"·",n.jsx(e.code,{children:"feed-new-release"}),", FeedHeader 배지)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"1.3.2에 이미 「이번 주 추천 n/m」·「좋아요한 아티스트의 신곡 n/m」로 들어감 — 문구 그대로"}),`
`,n.jsxs(e.li,{children:["TO-BE 차이: m = 구간 곡 수(",n.jsx(e.strong,{children:"최대 10"}),", 신곡이 10곡 넘으면 무작위 10곡). 구간을 다 넘기면 구간 안에서 좋아요한 곡과 연관된 곡, 좋아요가 없으면 평소 피드(지금 신곡은 「연속 5번 넘기면 평소 피드」, 주간은 바로 평소 피드 — 주간도 연관 곡으로 이어지는지 확인 필요)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"배지 위치(2026-11-17, Figma 실측):"})," AS-IS safe+56(버튼 줄 바로 아래 8) → TO-BE ",n.jsx(e.strong,{children:"safe+90"}),"(「좋아요 따라가는 중」 알약 아랫선 safe+42에서 48 아래). 앞 구간 배지 3종(특집·추천·신곡)과 픽 배지 모두"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"prefixCount"}),"·",n.jsx(e.code,{children:"relatedRange"})," · 서버 최대 10곡"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"마이페이지 배치"})," (",n.jsx(e.code,{children:"my-page"}),", Components › SettingsRow)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 제목 34 bold(large title), 닉네임 줄 위 32·아래 24, 카드 아래 12 + 구분선 위아래 8, 행 48, 토글 설명 「켜면 좋아요한 곡과 소리가 비슷한 곡이 나오고, 끄면 조건 없이 아무 곡이나 나와요.」"}),`
`,n.jsxs(e.li,{children:["TO-BE: 제목 ",n.jsx(e.code,{children:"title1"}),"(24 bold), 위 64 + 안쪽 20(글자 위끝 = 84) · 닉네임 줄 위아래 20 · 카드 바로 아래 구분선 · ",n.jsx(e.strong,{children:"구분선 위아래 12"}),"·좌우 20 · ",n.jsx(e.strong,{children:"행 50"})," · 토글 설명 「좋아요한 곡과 비슷한 곡이 나와요.」 · 「아티스트 요청」과 「차단한 유저」 사이에 ",n.jsx(e.strong,{children:"「알림」"})," 행 → 마이 › 알림"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"MyPageView.swift"})," (「알림」 행은 1.3.2에 이미 같은 자리에 있다) · Android ",n.jsx(e.code,{children:"MyPageScreen.kt"})]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"마이 › 알림"})," (",n.jsx(e.code,{children:"notification-settings"}),"·",n.jsx(e.code,{children:"notification-settings-off"}),", SettingsRow ",n.jsx(e.code,{children:"value"})," 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS(1.3.2 초안): 광고성 토글(설명 「…알림이에요. 모두 광고성 정보예요.」) + 실패 시 빨간 글자 + 「기기 알림 권한」 행"}),`
`,n.jsxs(e.li,{children:["TO-BE: ① 「광고성 정보 알림 수신」 토글, 설명 「좋아요한 아티스트의 신곡, 주간 추천, 이번 주 특집 알림」 ② ",n.jsx(e.strong,{children:"「야간 광고성 정보 알림 수신」 토글(신규)"}),", 설명 「아티스트 신곡, 특집 알림을 보내드려요(줄바꿈)(오전 8:00 ~ 오후 9:00)」 ③ 구분선 ④ 「기기 알림 권한」 + 오른쪽 「켜짐/꺼짐/설정 전」 + 화살표"]}),`
`,n.jsx(e.li,{children:"토글을 바꿀 때마다 결과 토스트(6번). 저장 실패 = 토글 그대로 + 토스트 「저장에 실패했어요. 다시 시도해 주세요.」(빨간 글자 삭제)"}),`
`,n.jsx(e.li,{children:"광고성을 끄면 야간도 꺼진다. 광고성이 꺼진 채 야간을 누르면 토스트 「광고성 정보 알림을 먼저 동의해야해요. / 광고성 정보 알림 수신을 동의해야 야간 알림을 설정할 수 있어요.」"}),`
`,n.jsxs(e.li,{children:["기기 알림 권한: 켜짐·꺼짐이면 탭 → 설정 앱 Dignify 알림 화면. ",n.jsx(e.strong,{children:"설정 전(앞에서 OS 권한 팝업이 안 떴음)이면 탭해도 아무 동작 없음"}),"(2026-11-17 확정 — 시스템 권한 팝업을 띄우지 않는다. 지금 1.3.2 코드는 ",n.jsx(e.code,{children:'requestPushAuthorization(source: "settings")'}),"로 띄우므로 막는다)"]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"NotificationSettingsView.swift"})," · Android 같은 화면"]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{id:"seed_picker_opened-10--2026-10-16--상태-반영됨-ios-131-빌드-27-실기기-확인-2026-10-20--android-반영-전",children:"seed_picker_opened 1.0 — 2026-10-16 · 상태: 반영됨 (iOS 1.3.1, 빌드 27 실기기 확인 2026-10-20) · Android 반영 전"}),`
`,n.jsxs(e.p,{children:["마이 → 「추천 기준 곡」을 날짜별 가로 줄(CrateCell)에서 ",n.jsx(e.strong,{children:"좋아요한 곡 세로 목록 + 장르 필터"}),"로 바꾼다. 화면 명세 seed_picker_opened 1.0(2026-10-14) 기준. 1.3의 3번(마이 추천 기준 곡 비활성·트레이)을 이 버전이 덮는다."]}),`
`,n.jsx(e.p,{children:n.jsx(e.strong,{children:"기획 확인 끝 (2026-10-20)"})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"트레이 3곡 안내는 「3곡을 다 골랐어요」. 명세 「곡은 3개까지 선택할 수 있어요」는 커버 세 칸 옆에서 두 줄로 깨져서 쓰지 않는다"}),`
`,n.jsxs(e.li,{children:["명세와 다르게 그린 곳(디자인 시스템에 맞춤)은 시안대로 간다: 팝업 확인 버튼은 시스템 파랑 대신 ",n.jsx(e.code,{children:"brand"}),", 가운데 정렬(Popup) · 트레이 빼기 표시는 ─ 대신 기존 ✕(온보딩 트레이와 같게)"]}),`
`]}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"목록을 세로 한 줄씩"})," (",n.jsx(e.code,{children:"seed-picker"}),", Components › TrackRow ",n.jsx(e.code,{children:"check"}),"·",n.jsx(e.code,{children:"genre"}),"·",n.jsx(e.code,{children:"play: false"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 날짜 묶음 + 가로 스크롤 72 셀(",n.jsx(e.code,{children:"HypeCollection"})," 선택 모드), 커버 좌상단 체크 배지"]}),`
`,n.jsxs(e.li,{children:["TO-BE: 최신 좋아요 순 세로 목록, 행 = 커버 52 · 제목 / 「아티스트 · 장르」 · 오른쪽 체크 원 24(고르면 ",n.jsx(e.code,{children:"brand"})," 원 안에 흰 체크 ",n.jsx(e.strong,{children:"12"})," — 원을 꽉 채우지 않는다, 2026-10-20). 커버 위 재생 표시 없음, ",n.jsx(e.strong,{children:"행 탭 = 고르기/풀기"})]}),`
`,n.jsxs(e.li,{children:["목록 위에 「좋아요한 곡 N」(",n.jsx(e.code,{children:"label"})," ",n.jsx(e.code,{children:"textTertiary"}),"). N = 전체 좋아요 수, 장르를 고르면 그 장르 곡 수(문구는 그대로)"]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"SeedPickerView.swift"}),"(Android ",n.jsx(e.code,{children:"SeedPickerScreen.kt"}),") — ",n.jsx(e.code,{children:"HypeCollection"})," 대신 ",n.jsx(e.code,{children:"LazyVStack"}),". 하입 기록·디깅 프로필의 ",n.jsx(e.code,{children:"HypeCollection"}),"은 그대로"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"제목 영역"})," (",n.jsx(e.code,{children:"seed-picker"}),", ",n.jsx(e.code,{children:"seed-picker-info"}),", Components › Tooltip 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 본문 「최대 3곡까지 고를 수 있어요. 고른 곡만 기준으로 피드가 만들어져요.」 + 캡션 「아무것도 고르지 않으면 지금까지처럼 최근에 좋아요한 3곡을 기준으로 삼아요.」"}),`
`,n.jsxs(e.li,{children:["TO-BE: ",n.jsx(e.code,{children:"title2"})," 두 줄 「3곡까지 고를 수 있어요.(줄바꿈) 고른 곡을 기준으로 노래를 찾을게요.」 + 끝에 ⓘ 18 ",n.jsx(e.code,{children:"textTertiary"}),". 캡션은 지운다"]}),`
`,n.jsx(e.li,{children:"ⓘ 탭 → 말풍선 「아무것도 고르지 않으면 최근 좋아요한 3곡을 기준으로 노래를 찾을게요.」 2초 뒤 페이드 아웃, 바깥 탭 = 바로 닫힘. 수치는 Tooltip 명세"}),`
`,n.jsx(e.li,{children:"그대로 둘 것: 「좋아요한 곡 따라가기」가 꺼져 있을 때의 brand 안내, 저장 실패 문구(명세에 없지만 지우면 저장 후 피드가 그대로인 걸 고장으로 읽는다)"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"장르 필터"})," (",n.jsx(e.code,{children:"seed-picker-genre"}),", Components › FilterChip 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["제목 아래 한 줄 가로 스크롤 칩. 「전체」 기본·맨 앞, 나머지는 ",n.jsx(e.strong,{children:"이 유저가 좋아요한 곡의 장르만, 곡 많은 순"}),"(없는 장르는 안 보임)"]}),`
`,n.jsxs(e.li,{children:["고른 칩 ",n.jsx(e.code,{children:"textPrimary"})," 지면 + 흰 글자, 나머지 ",n.jsx(e.code,{children:"surface"}),". 장르를 바꿔도 고른 곡은 유지(트레이 그대로)"]}),`
`,n.jsxs(e.li,{children:[n.jsxs(e.strong,{children:["서버 필요(추후 작업, ",n.jsx(e.code,{children:"dignify-backend/TODO.md"}),"):"]})," ",n.jsx(e.code,{children:"HypeItem"}),"에 장르가 없다. 목록이 커서 페이지라 클라에서 개수·필터를 못 낸다 → ① ",n.jsx(e.code,{children:"HypeItem.genre"}),"(Track.genre 이름) ② 장르별 좋아요 수 + 전체 수 ③ ",n.jsx(e.code,{children:"GET /me/hypes?genre="})," 필터. 장르 이름은 디깅 프로필과 같은 한국어 표기. 서버가 오기 전엔 앱에서 장르 칩·장르 표시를 숨기고 나머지(1·2·4~7)만 먼저 낼 수 있다"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"고르기 규칙 — 3곡 다 고른 뒤"})," (",n.jsx(e.code,{children:"seed-picker-full"}),", ",n.jsx(e.code,{children:"seed-picker-limit"}),", TrackRow ",n.jsx(e.code,{children:"disabled"}),", Popup 확인형)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"1.3: 안 고른 셀 비활성 + 고르기 원 숨김, 탭해도 무반응"}),`
`,n.jsxs(e.li,{children:["TO-BE: 안 고른 행 비활성(커버 흑백 40%, 글자 ",n.jsx(e.code,{children:"textTertiary"})," 60%) — ",n.jsx(e.strong,{children:"원은 60%로 남긴다."})," 누르면 팝업 「선택한 곡 중 1개를 해제해 주세요 / 3개까지 선택할 수 있어요」 + 확인 하나(브랜드마크·「나중에」 없음, 바깥 탭도 닫힘)"]}),`
`,n.jsxs(e.li,{children:["팝업 비율(확인형, Popup 명세): 폭 300, 안쪽 위 24·좌우·아래 20, 제목 ",n.jsx(e.code,{children:"headline"})," 17 semibold, 설명 ",n.jsx(e.code,{children:"body"})," ",n.jsx(e.code,{children:"textSecondary"}),"(제목 아래 6), 설명–버튼 20, 버튼 높이 48·15 semibold ",n.jsx(e.code,{children:"brand"}),". 알림 권유 팝업(브랜드마크·「나중에」 있는 것)은 그대로"]}),`
`,n.jsx(e.li,{children:"고른 행을 다시 누르면 풀린다 → 비활성이 바로 풀린다"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"고른 곡 트레이"})," (",n.jsx(e.code,{children:"seed-picker*"}),", SeedTray ",n.jsx(e.code,{children:"hint"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["위치·크기는 1.3 그대로(탭바 위 12, 좌우 16, 안쪽 12·16). 카드 지면 ",n.jsx(e.code,{children:"surface"})," → ",n.jsx(e.code,{children:"background"}),"(흰색) + 그림자 — 명세가 흰 카드"]}),`
`,n.jsx(e.li,{children:"안내 문구가 남은 칸 수를 말한다: 0곡 「최대 3곡까지 담을 수 있어요」 · 1곡 「2개 더 선택할 수 있어요」 · 2곡 「1개 더 선택할 수 있어요」 · 3곡 「3곡을 다 골랐어요」"}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"커버 탭 = 빼기"}),"(✕와 같음). 1.3의 「커버 탭 → 그 곡으로 스크롤」은 없앤다 — 세로 목록이라 찾기 쉽고, 장르 필터 중이면 그 곡이 목록에 없을 수 있다"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"저장 버튼"})," (",n.jsx(e.code,{children:"seed-picker"})," 0곡, ",n.jsx(e.code,{children:"seed-picker"})," 「고정 다 뺌」)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"들어올 때 고정과 달라졌으면 활성"})," — 지금 앱 규칙(",n.jsx(e.code,{children:"selected != savedSelection"}),") 그대로. 명세의 「1곡 이상이면 활성」은 따르지 않는다(2026-10-16 확정): 고정을 다 빼고 0곡으로 저장(= 최근 좋아요 3곡 기준으로 되돌리기)도 돼야 한다"]}),`
`,n.jsxs(e.li,{children:["아무것도 안 바꿨으면 ",n.jsx(e.code,{children:"textTertiary"}),"(비활성)"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"좋아요한 곡이 없을 때"})," (",n.jsx(e.code,{children:"seed-picker-empty"}),", Components › EmptyState 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 가운데 「아직 좋아요한 트랙이 없어요」 글자만"}),`
`,n.jsxs(e.li,{children:["TO-BE: 아이콘 원(56 ",n.jsx(e.code,{children:"brandLight"}),", 「!」 ",n.jsx(e.code,{children:"brand"}),") + 「아직 좋아요한 곡이 없어요」(",n.jsx(e.code,{children:"title2"}),") + 「피드에서 마음에 드는 곡을 골라주세요」(",n.jsx(e.code,{children:"body"})," ",n.jsx(e.code,{children:"textSecondary"}),") + 버튼 「곡 찾으러 가기」(Button ",n.jsx(e.code,{children:"small"}),") → ",n.jsx(e.strong,{children:"피드 탭으로 이동"}),". 저장 버튼·제목 영역·필터·트레이 없음"]}),`
`,n.jsxs(e.li,{children:["명세의 「온보딩 곡이 따로 저장돼 있다면 그걸 보여 줄 것」: 온보딩에서 고른 곡은 이미 좋아요로 저장된다(",n.jsx(e.code,{children:"SeedPoolPickerView.finish()"})," → ",n.jsx(e.code,{children:"hype"}),"). 그래서 온보딩 곡이 있는 유저는 목록에 이미 나오고, 이 빈 화면은 온보딩을 건너뛰고 좋아요도 없는 유저에게만 뜬다 — 따로 할 일 없음"]}),`
`,n.jsx(e.li,{children:"불러오기 실패는 이 화면이 아니라 지금처럼 「불러오지 못했어요」"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"팝업 띄우기·닫기 모션 — 앱의 팝업 전부"})," (Screens › 3. 마이 4번째 선택 · 1. 피드 이번 주 특집 끝, Controls ",n.jsx(e.code,{children:"os"}),", Popup 명세 「띄우기·닫기 모션」)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: iOS ",n.jsx(e.code,{children:"PushOptInPopup"}),"은 딤과 카드가 통째로 ",n.jsx(e.code,{children:".transition(.opacity)"}),". Android ",n.jsx(e.code,{children:"PushOptInPopup"}),"은 모션 없이 바로 뜬다(깜빡임). 새 확인 팝업도 같은 문제"]}),`
`,n.jsxs(e.li,{children:["TO-BE: 딤과 카드를 ",n.jsx(e.strong,{children:"따로"})," 움직이고, OS 시스템 대화상자의 느낌을 따른다",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["iOS: 딤 0.25s 페이드 · 카드 scale 1.2 → 1 + 페이드 0.3s(",n.jsx(e.code,{children:".spring(duration: 0.3, bounce: 0)"}),"). 닫힘은 딤·카드 같이 0.2s 페이드, 카드 크기 그대로"]}),`
`,n.jsxs(e.li,{children:["Android: 딤 0.2s 페이드 · 카드 ",n.jsx(e.code,{children:"scaleIn(0.9f) + fadeIn(tween(200, LinearOutSlowInEasing))"}),". 닫힘 ",n.jsx(e.code,{children:"scaleOut(0.9f) + fadeOut(tween(150, FastOutLinearInEasing))"})]}),`
`,n.jsx(e.li,{children:"동작 줄이기면 페이드만"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:["앱: iOS ",n.jsx(e.code,{children:"Features/Feed/PushOptInPopup.swift"}),"(",n.jsx(e.code,{children:".transition"}),"을 딤·카드로 나눔) + 새 확인 팝업 · Android ",n.jsx(e.code,{children:"feature/push/PushOptInPopup.kt"}),"(",n.jsx(e.code,{children:"AnimatedVisibility"})," 두 겹) + ",n.jsx(e.code,{children:"SeedPickerScreen.kt"})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{id:"feed_coachmark-13--2026-10-12--상태-반영됨-ios-131-빌드-26-실기기-확인-2026-10-19--android-131-코드-반영-출시-전-130엔-안-들어감",children:"feed_coachmark 1.3 — 2026-10-12 · 상태: 반영됨 (iOS 1.3.1, 빌드 26 실기기 확인 2026-10-19) · Android 1.3.1 코드 반영, 출시 전 (1.3.0엔 안 들어감)"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"곡 고르기(온보딩) — 3곡 다 고르면 나머지 비활성"})," (",n.jsx(e.code,{children:"onboarding-seed-full"}),", Components › SeedTile ",n.jsx(e.code,{children:"disabled"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 3곡을 고른 뒤에도 다른 타일이 그대로 보이고, 눌러도 반응이 분명하지 않다"}),`
`,n.jsxs(e.li,{children:["TO-BE: 안 고른 타일을 연한 회색으로 — 커버 흑백 + 바탕색 60% 덮개, 고르기 원 숨김, 제목·아티스트 ",n.jsx(e.code,{children:"textTertiary"})," 60%. 탭해도 안 골라진다. ",n.jsx(e.strong,{children:"미리듣기는 그대로 된다"})]}),`
`,n.jsx(e.li,{children:"하나를 빼면 바로 풀린다"}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"SeedPoolPickerView.swift"})," 셀(",n.jsx(e.code,{children:"cell(_:)"}),")에 비활성 상태"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"곡 고르기(온보딩) — 고른 곡 트레이"})," (",n.jsx(e.code,{children:"onboarding-seed"}),"·",n.jsx(e.code,{children:"onboarding-seed-full"}),", Components › SeedTray 신규)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 고른 곡을 확인하려면 그리드를 스크롤해 번호를 찾아야 한다"}),`
`,n.jsxs(e.li,{children:["TO-BE: 「디깅 시작」 버튼 바로 위(12)에 고정 트레이. 왼쪽 「선택한 곡 n/3」 + 안내(평소 「누르면 그 곡으로 가요」, 꽉 차면 「바꾸려면 빼 주세요」), 오른쪽 52 칸 3개 — 고른 순서대로 커버 + 순서 번호 + ✕, 빈 칸은 점선. 아래 영역 위에 1px ",n.jsx(e.code,{children:"divider"})]}),`
`,n.jsxs(e.li,{children:["커버 탭 → 그리드를 그 곡까지 스크롤(",n.jsx(e.code,{children:"ScrollViewReader"}),") + 타일 0.6s 강조. 검색 결과 중이면 검색을 닫고 풀로 돌아가서 스크롤"]}),`
`,n.jsx(e.li,{children:"✕ 탭 → 그 곡 빼기, 뒤 번호가 당겨진다"}),`
`,n.jsx(e.li,{children:"수치·동작 정본: Components › SeedTray 명세"}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"SeedPoolPickerView.swift"})," 하단 영역"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"마이 「추천 기준 곡」에도 같은 두 가지"})," (",n.jsx(e.code,{children:"seed-picker"}),"·",n.jsx(e.code,{children:"seed-picker-full"}),", Components › CrateCell ",n.jsx(e.code,{children:"disabled"}),"·SeedTray ",n.jsx(e.code,{children:"numbered: false"}),") — → seed_picker_opened 1.0에서 바뀜(세로 목록·원 남김·커버 탭 = 빼기)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["3곡 다 고르면 안 고른 셀 비활성: 커버 흑백 40%(연한 회색), 고르기 원 숨김, 제목·아티스트 ",n.jsx(e.code,{children:"textTertiary"})," 60%. 탭해도 안 골라진다"]}),`
`,n.jsxs(e.li,{children:["고른 곡 트레이: 탭바 위 12에 떠 있는 카드(좌우 16, ",n.jsx(e.code,{children:"surface"}),", ",n.jsx(e.code,{children:"radius.medium"}),", 안쪽 12·16, 그림자). 순서 번호는 없다(이 화면은 체크 표시라 순서가 없음). 커버 탭 → 그 곡이 있는 날짜 줄로 세로 스크롤 + 가로 스크롤로 셀을 보이게, ✕ → 빼기"]}),`
`,n.jsx(e.li,{children:"목록 맨 아래에 트레이 높이만큼 여백을 둬서 마지막 줄이 가려지지 않게"}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"SeedPickerView.swift"}),"(Android ",n.jsx(e.code,{children:"SeedPickerScreen.kt"}),")"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"마이 「사용법」 메뉴 삭제"})," (",n.jsx(e.code,{children:"my-page"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 마이 → 사용법을 누르면 예전 튜토리얼 카드(",n.jsx(e.code,{children:"TutorialView"}),")가 열린다. 첫 실행 온보딩에서는 1.0에서 이미 없앤 화면"]}),`
`,n.jsx(e.li,{children:"TO-BE: 메뉴 줄 삭제. 그 묶음은 「새로운 기능 · dignify 인스타그램」만 남는다"}),`
`,n.jsxs(e.li,{children:["앱(iOS만 — Android엔 이 메뉴가 없다): ",n.jsx(e.code,{children:"MyPageView.swift"}),"의 「How to Use」 버튼·",n.jsx(e.code,{children:"showTutorial"}),"·",n.jsx(e.code,{children:"fullScreenCover"}),", 쓰는 곳이 없어지면 ",n.jsx(e.code,{children:"TutorialView.swift"}),"와 그 문자열 키도 삭제"]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{id:"feed_coachmark-12--2026-10-12--상태-반영됨-ios-130--android-130",children:"feed_coachmark 1.2 — 2026-10-12 · 상태: 반영됨 (iOS 1.3.0 · Android 1.3.0)"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"좋아요 누르면 가운데 큰 하트"})," (",n.jsx(e.code,{children:"feed"})," 「피드 — 좋아요 누르는 순간」, Components › FeedTrack ",n.jsx(e.code,{children:"burst"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 일반 피드는 버튼 조각(버스트)만. 큰 하트는 코치마크 하입 단계에만 있다(",n.jsx(e.code,{children:"FeedCoachGesture.swift"}),")"]}),`
`,n.jsxs(e.li,{children:["TO-BE: 좋아요할 때마다 아트워크 가운데에 큰 찬 하트 160 ",n.jsx(e.code,{children:"brand"}),". ",n.jsx(e.strong,{children:"버튼 팡·하트 조각과 한 시간표"}),"(총 1.0s, 1회):",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"0~0.3s: 큰 하트 팝(0.3→1, 오버슈트) · 버튼 1→1.35→1 (0.15s 정점) · 조각이 솟음"}),`
`,n.jsx(e.li,{children:"0.3~0.6s(hold 0.3): 큰 하트 머묾 · 조각은 떨어지기 시작"}),`
`,n.jsx(e.li,{children:"0.6~1.0s: 큰 하트 1.08배로 커지며 페이드 · 조각도 이때 다 떨어져 사라짐"}),`
`,n.jsx(e.li,{children:"셋을 따로 타이머로 돌리지 말고 한 트리거에서 같이 시작한다 — 1.1의 버스트(조각 0.4s 정점·1.2s 끝)와 시간이 바뀌었다"}),`
`]}),`
`]}),`
`,n.jsx(e.li,{children:"버튼·더블탭 둘 다. 좋아요 취소 때는 안 뜬다"}),`
`,n.jsxs(e.li,{children:["코치마크 하입 단계의 큰 하트도 ",n.jsx(e.strong,{children:"같은 모션 하나"}),"를 쓴다 — 코치마크 쪽 하트를 따로 두지 말고 피드 좋아요 모션을 재사용"]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"FeedView.swift"})," 좋아요 처리(",n.jsx(e.code,{children:"onToggleHype"}),"·더블탭) + ",n.jsx(e.code,{children:"FeedCoachGesture.swift"}),"의 하트를 공용으로 빼기"]}),`
`,n.jsx(e.li,{children:"동작 줄이기 설정이면 안 뜬다"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Picks·마이·추천 기준 곡 코치마크 삭제"})," (Components › CoachMark·PageDots 삭제)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 처음 들어가면 스포트라이트 + 설명 카드 코치마크가 뜬다",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Picks: ",n.jsx(e.code,{children:"PickListView.swift"})," ",n.jsx(e.code,{children:"PicksCoach.steps"}),"(재생·반응·공유·새 픽), 플래그 ",n.jsx(e.code,{children:"seenPicksCoach"})]}),`
`,n.jsxs(e.li,{children:["마이: ",n.jsx(e.code,{children:"MyPageView.swift"})," ",n.jsx(e.code,{children:"MyPageCoach.steps"}),"(하입한 곡 따라가기·추천 기준 곡), 플래그 ",n.jsx(e.code,{children:"seenMyPageCoach"})]}),`
`,n.jsxs(e.li,{children:["추천 기준 곡: ",n.jsx(e.code,{children:"SeedPickerView.swift"})," ",n.jsx(e.code,{children:"SeedCoach.steps"}),"(곡 칸·저장), 플래그 ",n.jsx(e.code,{children:"seenSeedCoach"})]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:["Android: ",n.jsx(e.code,{children:"PickListScreen.kt"}),"·",n.jsx(e.code,{children:"MyPageScreen.kt"}),"·",n.jsx(e.code,{children:"SeedPickerScreen.kt"}),"의 ",n.jsx(e.code,{children:"CoachOverlay(...)"}),", ",n.jsx(e.code,{children:"CoachSeen"})," 플래그, ",n.jsx(e.code,{children:"feature/onboarding/CoachMarks.kt"})]}),`
`,n.jsxs(e.li,{children:["TO-BE: 셋 다 안 뜬다. 앱의 코치마크는 피드 제스처 코치마크(",n.jsx(e.code,{children:"FeedCoachGesture.swift"}),") 하나만 남는다"]}),`
`,n.jsxs(e.li,{children:["같이 지울 것: ",n.jsx(e.code,{children:".coachMarks(...)"}),"·",n.jsx(e.code,{children:"CoachMarkOverlay"})," 호출, ",n.jsx(e.code,{children:"*Coach.steps"}),", ",n.jsx(e.code,{children:".coachAnchor(...)"})," 표시, ",n.jsx(e.code,{children:"@AppStorage"})," 플래그 3개와 디버그 초기화(",n.jsx(e.code,{children:"MyPageView.swift"})," 디버그 리셋)에서 그 플래그. 쓰는 곳이 다 없어지면 ",n.jsx(e.code,{children:"CoachMarks.swift"}),"도 삭제"]}),`
`,n.jsxs(e.li,{children:["코치마크 노출 계측(",n.jsx(e.code,{children:'screen: "mypage"'}),"·",n.jsx(e.code,{children:'"seed_picker"'}),"·Picks)도 같이 사라진다 — PostHog 대시보드에서 그 이벤트를 쓰는 곳이 있으면 정리"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 구성 중 최소 노출 2초"})," (",n.jsx(e.code,{children:"onboarding-building"}),", Components › FeedBuilding)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 최소 1초, 응답이 늦으면 올 때까지"}),`
`,n.jsxs(e.li,{children:["TO-BE: ",n.jsx(e.strong,{children:"최소 2초."})," 첫 피드 요청과 2초 타이머를 같이 시작해 둘 다 끝나야 넘어간다 — 응답이 빨라도 2초, 늦으면 응답이 올 때까지"]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"NewUserOnboardingView.swift"})," ",n.jsx(e.code,{children:"minBuildingTime"})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{id:"feed_coachmark-11--2026-10-1112--상태-반영됨-ios-130--android-130",children:"feed_coachmark 1.1 — 2026-10-11~12 · 상태: 반영됨 (iOS 1.3.0 · Android 1.3.0)"}),`
`,n.jsx(e.p,{children:"1.0 시안을 다듬은 버전이다. 1.0과 같이 반영한다."}),`
`,n.jsx(e.h3,{id:"문구",children:"문구"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"로그인 화면 부제"})," (",n.jsx(e.code,{children:"onboarding-signin"}),", ",n.jsx(e.code,{children:"onboarding-signin-gate"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 인디 음악을 발굴하고 당신만의 취향을 쌓아가세요."}),`
`,n.jsx(e.li,{children:"TO-BE: 인디 음악을 발굴하고, 취향을 쌓아가요."}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"Localizable.xcstrings"})," 해당 키"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"나만의 취향 만들기 본문"})," (",n.jsx(e.code,{children:"guest-prompt"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 로그인하면 트랙에 하입하고, 피드를 취향에 맞추고, 담은 곡을 모아볼 수 있어요."}),`
`,n.jsx(e.li,{children:"TO-BE: 로그인하면 마음에 드는 노래를 찜하고,(줄바꿈) 내 취향에 맞는 피드를 만들 수 있어요. 「찜하고,」 뒤에서 일부러 줄을 바꾼다"}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"MainTabView.swift"})," ",n.jsx(e.code,{children:"GuestSignInPromptView"}),' ("Sign in to hype tracks, …")']}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"나만의 취향 만들기 버튼"})," (",n.jsx(e.code,{children:"guest-prompt"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 로그인"}),`
`,n.jsx(e.li,{children:"TO-BE: 내 취향 찾으러 가기"}),`
`,n.jsx(e.li,{children:'앱: 같은 뷰 ("Sign in")'}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"곡 고르기 제목"})," (",n.jsx(e.code,{children:"onboarding-seed"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 어떤 소리가 끌려요?"}),`
`,n.jsx(e.li,{children:"TO-BE: 마음에 드는 노래를 3곡까지 골라주세요."}),`
`,n.jsxs(e.li,{children:["제목은 ",n.jsx(e.code,{children:"title1"}),"(24) 그대로, 「마음에 드는 노래를」 뒤에서 줄바꿈해 두 줄로(2026-10-11 확정). 그냥 두면 「골라주/세요.」로 끊긴다"]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"SeedPoolPickerView.swift"}),' header ("Which sound pulls you in?") · 3은 ',n.jsx(e.code,{children:"Self.limit"}),"로 넣는다"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"곡 고르기 부제"})," (",n.jsx(e.code,{children:"onboarding-seed"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 눌러서 들어보고 3곡까지 골라주세요."}),`
`,n.jsx(e.li,{children:"TO-BE: 선택한 곡을 기준으로 추천해 드릴게요."}),`
`,n.jsx(e.li,{children:'앱: 같은 header ("Tap to listen, then pick up to …")'}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"곡 고르기 둘째 부제 삭제"})," (",n.jsx(e.code,{children:"onboarding-seed"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 이제 하입한 곡을 기준으로 피드가 만들어져요. (업데이트 유저에게만 보임)"}),`
`,n.jsxs(e.li,{children:["TO-BE: 없음. ",n.jsx(e.code,{children:"isUpdate"})," 분기의 Text를 지운다."]}),`
`,n.jsx(e.li,{children:'앱: 같은 header ("Your feed follows the tracks you hype now.")'}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"더블탭 코치마크 본문"})," (",n.jsx(e.code,{children:"feed-coach"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"1.0 시안: 빠르게 두 번 탭해볼까요?"}),`
`,n.jsx(e.li,{children:"TO-BE: 빠르게 두 번 클릭해 볼까요?"}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.h3,{id:"화면모션",children:"화면·모션"}),`
`,n.jsxs(e.ol,{start:"8",children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"로그인 후 로딩에 원형 인디케이터 추가"})," (",n.jsx(e.code,{children:"onboarding-loading"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 로고 + Dignify만"}),`
`,n.jsxs(e.li,{children:["TO-BE: 아래에 원형 인디케이터(",n.jsx(e.code,{children:"ProgressView()"}),"), 12 간격"]}),`
`,n.jsxs(e.li,{children:["앱: 둘러보기 후 로그인 → 곡 후보를 받는 동안의 화면에만. 앱 실행 로딩(",n.jsx(e.code,{children:"AppRootView.swift"})," ",n.jsx(e.code,{children:"LaunchLoadingView"}),")은 그대로 둔다(인디케이터 없음)."]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"더블탭 손 모션 주기"})," (",n.jsx(e.code,{children:"feed-coach"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"1.0 시안: 1초 안에 두 번 탭 → 2초 쉼 (주기 3초)"}),`
`,n.jsx(e.li,{children:"TO-BE: 1초 안에 두 번 탭 → 1초 쉼 (주기 2초)"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"코치마크 기본값 확정"})," (",n.jsx(e.code,{children:"feed-coach*"}),", Screens › 1. 피드 프로토타입 Controls ",n.jsx(e.code,{children:"coach"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"speed 1.0 · hold 0.3초 · handOffset −18 · captionBelow 25"}),`
`,n.jsx(e.li,{children:"hold = 하입 아이콘이 다 커진 뒤 사라지기 전까지 머무는 시간. 1.0 시안은 1초였다."}),`
`,n.jsx(e.li,{children:"handOffset·captionBelow는 1.0과 같다."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"스와이프 단계 화면 힌트:"})," 손이 쓸어 올리는 동안 곡 화면 전체가 32만큼 따라 올라갔다가 살짝 튕기며 돌아온다(2.4초 주기, 손과 같은 박자). 유저가 그 중간에 잡으면 그 위치에서 그대로 끌기로 이어진다. 잡는 동안 손 모션도 멈추고, 놓아서 제자리로 돌아오면 손과 화면 힌트를 ",n.jsx(e.strong,{children:"같은 순간에 처음부터"})," 다시 시작한다(따로 돌리면 박자가 어긋난다). 동작 줄이기 설정이면 움직이지 않는다"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 상단 배치"})," (",n.jsx(e.code,{children:"feed"}),", Components › FeedHeader)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 오른쪽 위에 성향(sparkles/shuffle)·검색 나란히, 그 아래 오른쪽에 모드 알약. 배지는 알약 아래(+33)"}),`
`,n.jsx(e.li,{children:"TO-BE: 한 줄. 왼쪽 성향 버튼 + 바로 옆 모드 알약, 오른쪽 끝 검색. 배지는 safe+56 고정"}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"searchControls"}),", ",n.jsx(e.code,{children:"contextBadge"})," 세로 위치"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 하단 액션 배치"})," (",n.jsx(e.code,{children:"feed"}),", Components › FeedTrack)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 제목·아티스트 아래 줄에 왼쪽 하입 28, 오른쪽 상세(",n.jsx(e.code,{children:"opticaldisc"}),") · 공유"]}),`
`,n.jsxs(e.li,{children:["TO-BE: 아트워크 바로 아래(12) 오른쪽에 공유 · 더보기(",n.jsx(e.code,{children:"ellipsis"}),"). 하입은 오른쪽, 아래끝을 아티스트명 아래선에 맞춤(",n.jsx(e.code,{children:"alignment: .bottom"}),"), 크기 28 그대로"]}),`
`,n.jsxs(e.li,{children:["더보기는 SF Symbol ",n.jsx(e.code,{children:"ellipsis"})," 22 regular, 흰색 82% — 공유·지금 디스크 버튼(",n.jsx(e.code,{children:"TrackActionButton"}),")과 같은 스타일, 32 탭 영역"]}),`
`,n.jsxs(e.li,{children:["더보기(•••)가 트랙 상세를 연다 — 지금 디스크 버튼이 하던 일(",n.jsx(e.code,{children:"onOpenDetail"}),"). 공유는 그대로."]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"TrackCardView"}),"의 액션 HStack"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 정보 줄 올리기"})," (",n.jsx(e.code,{children:"feed"}),", 피드 화면 Controls ",n.jsx(e.code,{children:"lift"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"AS-IS: 칩·제목·아티스트 아래끝이 safe+72 — 탭바와 간격 23"}),`
`,n.jsx(e.li,{children:"TO-BE: safe+92 (20 올림) — 탭바와 간격 43. 아트워크는 위아래 사이 가운데라 10 같이 올라간다"}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:".padding(.bottom, safeAreaInsets.bottom + 72)"})," → ",n.jsx(e.code,{children:"+ 92"})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.h3,{id:"하입-아이콘--하트-2026-10-11-기획-논의",children:"하입 아이콘 → 하트 (2026-10-11, 기획 논의)"}),`
`,n.jsxs(e.p,{children:["삽 아이콘만으로는 무슨 버튼인지 분명하지 않아서 「좋아요」로 읽히는 기본 하트로 바꾼다. 코드·서버 API 이름(hype)은 그대로 두고, ",n.jsx(e.strong,{children:"아이콘(14~18)과 화면 문구(19)"})," 를 바꾼다."]}),`
`,n.jsxs(e.ol,{start:"14",children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 하입 버튼"})," (",n.jsx(e.code,{children:"feed"}),", ",n.jsx(e.code,{children:"feed-hyped"}),", Components › FeedTrack)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: ",n.jsx(e.code,{children:"HypeIcon"}),"(삽) 28, 전 ",n.jsx(e.code,{children:"textTertiary"})," / 후 ",n.jsx(e.code,{children:"brand"})]}),`
`,n.jsxs(e.li,{children:["TO-BE: 전 SF ",n.jsx(e.code,{children:"heart"})," / 후 SF ",n.jsx(e.code,{children:"heart.fill"}),", 크기 28·색은 그대로"]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:'Image("HypeIcon")'})]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"하입 버스트"})," (Components › FeedTrack › 하입 버스트) — 튀었다 떨어지는 조각을 삽 → 찬 하트로"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"코치마크 하입 단계"})," (",n.jsx(e.code,{children:"feed-coach-hyped"}),") — 가운데 팝 아이콘을 삽 → 찬 하트(160, ",n.jsx(e.code,{children:"brand"}),")로"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"공유 카드 하입 배지"})," (Components › ShareCard) — 커버 오른쪽 위 원 안 아이콘을 찬 하트로. 앱: ",n.jsx(e.code,{children:"ShareCardView.swift"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"디깅 프로필 「담음」 칸"})," (Components › LensColumns) — 캡션 아이콘을 찬 하트로. 앱: ",n.jsx(e.code,{children:"DiggingProfileView.swift"})]}),`
`]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["하입한 하트 색은 브랜드 컬러(",n.jsx(e.code,{children:"color.brand"}),") 그대로 — 빨간 하트로 바꾸지 않는다 (2026-10-11 확정)"]}),`
`]}),`
`,n.jsxs(e.ol,{start:"19",children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"문구도 「하입」 → 「좋아요」"})," (2026-10-12 확정) — 화면에 보이는 문구만. 기능·API 이름은 그대로. 영어 값은 앱 반영 때 like 계열로 맞춘다",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"코치마크: 마음에 드는 노래를 하입했어요! → 마음에 드는 노래에 좋아요를 눌렀어요!"}),`
`,n.jsx(e.li,{children:"피드 모드 알약: 하입한 곡 따라가는 중 → 좋아요한 곡 따라가는 중"}),`
`,n.jsx(e.li,{children:"마이 설정: 하입한 곡 따라가기 / 켜면 하입한 곡과 … → 좋아요한 곡 따라가기 / 켜면 좋아요한 곡과 …"}),`
`,n.jsx(e.li,{children:"트랙 상세: 하입한 유저 / 아직 하입한 유저가 없어요 → 좋아요한 유저 / 아직 좋아요한 유저가 없어요"}),`
`,n.jsx(e.li,{children:"디깅 프로필·새 픽: 하입한 곡 → 좋아요한 곡 · 하입 기록 전체 보기 → 좋아요 기록 전체 보기"}),`
`,n.jsx(e.li,{children:"하입 기록 화면 제목: 하입 기록 → 좋아요 기록"}),`
`,n.jsx(e.li,{children:"유형 잠김: 트랙 10개를 캐고 3개를 하입하면 공개돼요. → 트랙 10개를 캐고 3개에 좋아요를 누르면 공개돼요."}),`
`,n.jsx(e.li,{children:"추천 기준 곡: 최근에 하입한 3곡을 기준으로 → 최근에 좋아요한 3곡을 기준으로"}),`
`,n.jsxs(e.li,{children:["Picks·마이 코치마크(",n.jsx(e.code,{children:"CoachMark"}),"): 마음에 들면 하입하세요 / 하입한 곡은 … → 마음에 들면 좋아요를 눌러요 / 좋아요한 곡은 … → 1.2에서 코치마크 자체 삭제"]}),`
`,n.jsxs(e.li,{children:["앱: ",n.jsx(e.code,{children:"Localizable.xcstrings"}),"에서 한국어 값에 「하입」이 들어간 키를 전부 찾아 바꾼다(위 목록 밖에 남은 게 없는지 검색으로 확인). 지난 릴리스 노트(What's New 과거 항목)는 그 당시 기록이라 그대로 둔다"]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx(e.h2,{id:"feed_coachmark-10--2026-10-09--상태-반영됨-ios-130--android-130",children:"feed_coachmark 1.0 — 2026-10-09 · 상태: 반영됨 (iOS 1.3.0 · Android 1.3.0)"}),`
`,n.jsx(e.p,{children:"온보딩을 튜토리얼 카드에서 피드 제스처 코치마크로 바꾼 버전이다."}),`
`,n.jsx(e.h3,{id:"흐름",children:"흐름"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"튜토리얼 카드 삭제"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 신규 유저 = 튜토리얼 카드 → 곡 고르기 → 피드 (",n.jsx(e.code,{children:"NewUserOnboardingView.swift"}),")"]}),`
`,n.jsxs(e.li,{children:["TO-BE: ",n.jsx(e.code,{children:"TutorialView"})," 삭제. 곡 고르기 → 피드 구성 중 → 피드(코치마크)"]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"첫 실행 세 갈래"})," (Flows › 첫 실행)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"로그인 없이 둘러보기: 로그인 → 피드(코치마크) → Picks·마이를 누르면 「나만의 취향 만들기」"}),`
`,n.jsx(e.li,{children:"바로 로그인: 로그인 → 곡 고르기 → 피드 구성 중 → 피드(코치마크)"}),`
`,n.jsx(e.li,{children:"둘러보기 후 로그인: 로그인 시트 → 로딩 → 곡 고르기 → 피드 구성 중 → 피드"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Picks 탭도 「나만의 취향 만들기」"})," (",n.jsx(e.code,{children:"guest-prompt"}),", tab = picks)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 게스트에게 마이 탭만 막는다 (",n.jsx(e.code,{children:"MainTabView.swift"})," ",n.jsx(e.code,{children:"content(for:)"}),"가 ",n.jsx(e.code,{children:".myPage"}),"만 검사)"]}),`
`,n.jsx(e.li,{children:"TO-BE: Picks 탭도 같은 화면"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"게스트용 로그인 시트"})," (",n.jsx(e.code,{children:"onboarding-signin-gate"}),")",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"왼쪽 위 「취소」, 「로그인 없이 둘러보기」 없음"}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.h3,{id:"새-화면컴포넌트",children:"새 화면·컴포넌트"}),`
`,n.jsxs(e.ol,{start:"5",children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 제스처 코치마크"})," (",n.jsx(e.code,{children:"feed-coach"})," → ",n.jsx(e.code,{children:"feed-coach-hyped"})," → ",n.jsx(e.code,{children:"feed-coach-swipe"}),", 명세: Components › CoachGesture)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["피드의 기존 스포트라이트 코치마크(",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"FeedCoach.steps"}),")를 대신한다. Picks·마이 코치마크는 그대로 → 1.2에서 삭제"]}),`
`,n.jsx(e.li,{children:"문구·더블탭 주기·hold 기본값 → 1.1에서 바뀜"}),`
`,n.jsx(e.li,{children:"팝 아이콘(삽 → 하트)·문구(하입 → 좋아요) → 1.1에서 바뀜"}),`
`,n.jsx(e.li,{children:"더블탭 → 하입 아이콘 팝(hold 후 페이드) → 화면 터치 → 위로 쓸기. 따라 해야 넘어가고 「다음」 버튼이 없다."}),`
`,n.jsxs(e.li,{children:["위치는 아트워크 기준이다(",n.jsx(e.code,{children:"coachAnchor"}),"와 같은 원리). 좌표를 적지 않는다."]}),`
`,n.jsx(e.li,{children:"쓸어 올리는 동안 코치마크가 화면과 같이 끌려가며 흐려진다(화면 1/4에서 0). 넘어가지 않으면 다시 나타난다."}),`
`,n.jsxs(e.li,{children:["손 아이콘은 ",n.jsx(e.code,{children:"ic-hand-tap"}),"(디자인 레포 아이콘)으로 확정."]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"피드 구성 중"})," (",n.jsx(e.code,{children:"onboarding-building"}),", 명세: Components › FeedBuilding)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"곡 고르기를 마친 뒤 첫 피드를 받는 동안. 최소 1초, 응답이 늦으면 올 때까지. → 1.2에서 바뀜(최소 2초)"}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"하입 버스트"})," (Components › FeedTrack › 하입 버스트)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"하입하면 삽 조각이 튀었다가 떨어지고 버튼이 1.35배로 튄다. 더블탭·버튼 하입 둘 다."}),`
`,n.jsx(e.li,{children:"조각 모양 삽 → 하트 → 1.1에서 바뀜"}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.h3,{id:"게스트-하입",children:"게스트 하입"}),`
`,n.jsxs(e.ol,{start:"8",children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"게스트 하입"})," (2026-10-11 확정)",`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["AS-IS: 게스트가 하입하면 바로 로그인 시트(",n.jsx(e.code,{children:"FeedView.swift"})," ",n.jsx(e.code,{children:"requireAccount()"}),")"]}),`
`,n.jsx(e.li,{children:"TO-BE 첫 번째(코치마크 더블탭): 로그인 시트 없이 하입 처리. 곡 id를 기기(UserDefaults)에 보관하고, 로그인하면 서버에 하입으로 저장한 뒤 지운다."}),`
`,n.jsxs(e.li,{children:["저장은 ",n.jsx(e.strong,{children:"하입 기록으로만"})," 남긴다. 곡 고르기 화면에 미리 골라 두지 않고, 3곡 기준에도 넣지 않는다."]}),`
`,n.jsxs(e.li,{children:["이미 하입된 곡이면 서버가 ",n.jsx(e.code,{children:"HYPE_ALREADY_REGISTERED"}),"를 준다 — 성공으로 보고 지운다."]}),`
`,n.jsxs(e.li,{children:["TO-BE 두 번째부터(버튼·더블탭 모두): 지금처럼 로그인 시트(",n.jsx(e.code,{children:"onboarding-signin-gate"}),") → 둘러보기 후 로그인 흐름."]}),`
`]}),`
`]}),`
`]})]})}function x(i={}){const{wrapper:e}={...d(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(s,{...i})}):s(i)}export{x as default};
