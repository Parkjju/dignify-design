import{T as o}from"./text-field-B3BeJLiE.js";import{d as s,w as n}from"./_story-BijmNlD_.js";const c="# TextField\n\n> 상태: 구현됨(iOS)\n\n## 언제 쓰나\n한 줄 입력 — 새 픽 제목, 아티스트 요청. 검색은 `SearchBar`를 쓴다.\n\n## 수치\n| 항목 | 새 픽 제목 | 아티스트 요청 |\n|---|---|---|\n| 높이 | 48 | 46 |\n| 좌우 여백 | `spacing.x4` | `spacing.x3-5` |\n| 라운드 | `radius.medium` | `radius.small` |\n| 지면 | `color.surface` | `color.surface` |\n| 글꼴 | 15 | `typography.body` |\n| 커서 | `color.brand` | `color.brand` |\n\n라벨 행(선택): 왼쪽 `typography.label` `textSecondary`, 오른쪽 글자 수 12 `textTertiary`(한도 도달 시 `destructive`).\n\n## 옵션 (Picks 1117)\n- `outline` — 흰 바탕(`color.background`) + 1pt `color.border` 테두리. 새 픽 설정의 제목·한 줄 소개(Figma 「새 픽 설정_기본」).\n- `focused` — 입력 중. 테두리가 1.5pt `color.brand`로 바뀐다(UT No.11).\n- `multiline` — 한 줄 소개처럼 여러 줄. 높이가 글자를 따라 늘어난다.\n",i={title:"Components/Inputs/TextField",tags:["autodocs"],parameters:s(c),decorators:n(393),render:o},e={args:{label:"제목",count:"0 / 30",placeholder:"wave to earth 외 2명"}},r={args:{label:"제목",count:"9 / 30",value:"새벽 드라이브용",focused:!0}},a={args:{compact:!0,value:"검정치마",focused:!0}},u={args:{label:"제목",placeholder:"wave to earth 외 2명",outline:!0}},t={args:{label:"한 줄 소개 (선택)",value:"비 오는 날 퇴근길에 듣는 노래",outline:!0,focused:!0,multiline:!0}},p=["Title","Typing","ArtistRequest","Outline","OutlineFocused"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: '제목',
    count: '0 / 30',
    placeholder: 'wave to earth 외 2명'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: '제목',
    count: '9 / 30',
    value: '새벽 드라이브용',
    focused: true
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    compact: true,
    value: '검정치마',
    focused: true
  }
}`,...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: '제목',
    placeholder: 'wave to earth 외 2명',
    outline: true
  }
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: '한 줄 소개 (선택)',
    value: '비 오는 날 퇴근길에 듣는 노래',
    outline: true,
    focused: true,
    multiline: true
  }
}`,...t.parameters?.docs?.source}}};export{a as ArtistRequest,u as Outline,t as OutlineFocused,e as Title,r as Typing,p as __namedExportsOrder,i as default};
