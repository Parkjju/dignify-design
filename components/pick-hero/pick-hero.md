# PickHero

> 상태: 제안 (Picks 1117) — 픽 상세(신규 화면) 윗부분

## 언제 쓰나
픽 상세 화면 맨 위 한 덩어리. 아래에 곡 목록(`PickTrackRow`)이 이어진다.

## Anatomy
```
      (흐린 커버 배경, 아래로 지면색에 녹음)
            ┌──────────┐
            │ 커버 180 │
            └──────────┘
          모두가 사랑하는 밴드          title1
         @digger_lover  •  🔥 300        bodySmall, white 75% · 🔥 수 semibold white
           (인디) (록) (힙합/랩)        장르 칩 — 전부, 줄바꿈·가운데
  한 줄 소개 3줄까지…                   label regular, white 75%
  더보기
  [ ▶ 전체 재생        ] [🔥] [⇪]       56 높이
```

## 수치
| 항목 | 토큰 / 값 |
|---|---|
| 위 여백 | 110 (상태바 + 내비 아래) |
| 커버 | 180×180, `radius.medium` |
| 배경 | 같은 커버 blur 40, 70%, 아래로 마스크 |
| 제목 | `typography.title1`, 위 `spacing.x5` |
| 작성자·🔥 | `typography.bodySmall`, `color.textOnDarkSecondary`. 사이 간격 `spacing.x2`, 구분점 3pt 원 `textOnDarkTertiary` |
| 🔥 수 | 앱 반응 버블과 같은 순서: 🔥(13) 앞 + 숫자 semibold `textOnDark`, 숫자 폭 고정(tabular), 천 단위 쉼표. 0이면 구분점째 안 그림 |
| 장르 칩 | 높이 26, 좌우 `spacing.x2-5`, `typography.caption`, `color.fillOnDarkSubtle` + `color.strokeOnDark` 1pt, 간격 `spacing.x1-5` |
| 한 줄 소개 | `typography.label` regular, 3줄 말줄임 + 「더보기」(누르면 전부). **3줄을 넘을 때만** 「더보기」 — 짧은 소개는 그대로 다 보인다 |
| 전체 재생 | `Button` primary(56, `radius.medium`), ▶ 14 |
| 🔥·공유 | 56×56, `radius.medium`, `color.fillOnDarkSubtle`. 🔥 누름 = `color.brand` |

## 동작
- 진입해도 자동재생하지 않는다.
- 전체 재생 = 픽 재생(기존 피드 UI `.pick`) 첫 곡부터.
- 🔥 = 곡 좋아요와 같은 동작(토글·눌림·게스트 로그인 유도). 숫자는 상세에서만 보인다. 내 픽은 표시만.
- 공유 = 기존 공유(PickShareCardView). 주간·에디터는 닉네임 자리에 Dignify.
- 주간·에디터 픽: 작성자 Dignify, 🔥 버튼·숫자 없음.

## 플랫폼
| | 이름 | 위치 |
|---|---|---|
| iOS | (신규) PickDetailView | `Features/Picks/` |
| Android | (신규) | Picks |
