# TextField

> 상태: 구현됨(iOS)

## 언제 쓰나
한 줄 입력 — 새 픽 제목, 아티스트 요청. 검색은 `SearchBar`를 쓴다.

## 수치
| 항목 | 새 픽 제목 | 아티스트 요청 |
|---|---|---|
| 높이 | 48 | 46 |
| 좌우 여백 | `spacing.x4` | `spacing.x3-5` |
| 라운드 | `radius.medium` | `radius.small` |
| 지면 | `color.surface` | `color.surface` |
| 글꼴 | 15 | `typography.body` |
| 커서 | `color.brand` | `color.brand` |

라벨 행(선택): 왼쪽 `typography.label` `textSecondary`, 오른쪽 글자 수 12 `textTertiary`(한도 도달 시 `destructive`).

## 옵션 (Picks 1117)
- `outline` — 흰 바탕(`color.background`) + 1pt `color.border` 테두리. 새 픽 설정의 제목·한 줄 소개(Figma 「새 픽 설정_기본」).
- `focused` — 입력 중. 테두리가 1.5pt `color.brand`로 바뀐다(UT No.11).
- `multiline` — 한 줄 소개처럼 여러 줄. 높이가 글자를 따라 늘어난다.
