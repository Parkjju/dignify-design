# CoverOption

> 상태: 제안 (Picks 1117)

## 언제 쓰나
- **커버 고르기**: 「고른 곡의 앨범 커버」 칸(커버 + 곡명·가수), 「내 사진」 칸(사진만), 사진이 없을 때 + 칸.
- **새 픽 설정**: 「커버」 칸(`edit` — 오른쪽 아래 연필 배지, 누르면 커버 고르기).

## Anatomy
```
┌──────┐   ┌──────┐   ┌──────┐   ┌────────┐
│ 커버 │   │ 사진 │   │  +   │   │  커버 ✎│  edit(96)
└──────┘   └──────┘   └──────┘   └────────┘
seasons      (고름 = brand 2pt 테두리)
wave to earth
```

## 수치
| 항목 | 토큰 / 값 |
|---|---|
| 크기 | 80 (edit 96) |
| 라운드 | `radius.medium` (edit `radius.small`) |
| 고름 | 안쪽 2pt `color.brand` |
| + 칸 | `color.surface`, + 22 `color.textSecondary` |
| 곡명 | 12 medium `color.textPrimary`, 위 `spacing.x1-5` |
| 가수 | 11 `color.textTertiary` |
| 연필 배지 | 원 28, 흰 82% + blur, ✎ 13 |

## 동작
- 탭 = 그 칸을 고른다(위 큰 미리보기가 바뀐다). 하나만 고른다.
- + / 「추가」 = 기기 사진 선택(시스템) → 정사각 크롭·1080px JPEG 업로드 → 검수 통과 시 「내 사진」 맨 앞에 붙고 바로 골라진다.
- 눌림 0.96.

## 플랫폼
| | 이름 | 위치 |
|---|---|---|
| iOS | (신규) | `Features/Picks/PickComposeView.swift` |
| Android | (신규) | |
