---
name: "LJH's Design Stuff"
description: "영상 편집기의 효과 창처럼 쓰는 움직임 효과 갤러리"
colors:
  sel: "#4cc2ff"
  sel-hover: "#7ad1ff"
  on-sel: "#06121b"
  desk: "#111216"
  stage: "#16181c"
  rail: "#1d1f24"
  bg: "#24262c"
  soft: "#2c2f36"
  up: "#383c45"
  up-hover: "#464b56"
  line: "#3b3f48"
  mute: "#adb2bd"
  ink: "#e8e8e8"
typography:
  title:
    fontFamily: "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", sans-serif"
    fontSize: "14px"
    fontWeight: 700
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "-0.005em"
    fontFeature: "\"tnum\""
  prompt:
    fontFamily: "\"Pretendard Variable\", sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", sans-serif"
    fontSize: "12px"
    fontWeight: 400
  caption:
    fontFamily: "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", sans-serif"
    fontSize: "11px"
    fontWeight: 400
rounded:
  sm: "4px"
  md: "6px"
spacing:
  seam: "2px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
components:
  button-primary:
    backgroundColor: "{colors.sel}"
    textColor: "{colors.on-sel}"
    rounded: "{rounded.md}"
    height: "44px"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.sel-hover}"
  button-secondary:
    backgroundColor: "{colors.up}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "36px"
  button-secondary-hover:
    backgroundColor: "{colors.up-hover}"
  button-icon:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: "36px"
  button-icon-hover:
    backgroundColor: "{colors.up}"
  chip:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.mute}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "32px"
  chip-selected:
    backgroundColor: "{colors.up}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.desk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "36px"
  nav-item:
    textColor: "{colors.ink}"
    padding: "0 12px"
    height: "28px"
  nav-item-current:
    backgroundColor: "{colors.sel}"
    textColor: "{colors.on-sel}"
  thumbnail:
    backgroundColor: "{colors.stage}"
    rounded: "{rounded.sm}"
---

# Design System: LJH's Design Stuff

## Overview

**Creative North Star: "편집기의 효과 창"**

갤러리는 영상 편집기의 효과 창이다. 위에는 도구 띠, 왼쪽에는 분류 나무, 가운데에는 효과 통, 오른쪽에는 모니터가 있다. 효과를 고르면 페이지를 옮기지 않고 옆 모니터에 올라가며, 그 아래에서 맞추고 바로 복사한다.

화면은 무채색에 가까운 어두운 판과 선택을 알리는 하늘색 하나로 만든다. 색과 움직임은 효과 미리보기의 몫이고 틀은 물러나 있다. 밀도는 도구답게 촘촘하며, 글은 이름과 짧은 안내만 둔다.

사용자가 버리기로 한 것은 이전의 "왼쪽 메뉴, 큰 카드 격자, 아래에 떠 있는 찾기, 상세 페이지 이동" 구조다.

**Key Characteristics:**
- 2px 틈으로 나뉜 판 (도구 띠, 나무, 통, 모니터)
- 선택은 언제나 같은 하늘색
- 4:3 섬네일이 빽빽하게 놓인 효과 통
- 모니터 아래에 고정된 Copy prompt
- 그림자 없는 평면, 명도 단계로 만든 깊이

## Colors

차가운 회색 판 위에 하늘색 하나를 얹은 팔레트다.

### Primary
- **선택 하늘색** (`sel`): 고른 섬네일의 테두리, 지금 있는 분류, Copy prompt, 초점 테두리, 담은 책갈피, 체크와 슬라이더. 밝은 변형(`sel-hover`)은 Copy prompt를 가리킬 때만 쓴다.
- **선택 위 먹색** (`on-sel`): 하늘색 바탕 위의 글자와 표시.

### Neutral
- **책상** (`desk`): 판 사이의 틈, 입력칸, 프롬프트 칸. 가장 깊은 바닥이다.
- **무대** (`stage`): 섬네일과 모니터 미리보기의 바탕.
- **레일** (`rail`): 도구 띠, 분류 나무, 모니터.
- **통** (`bg`): 효과 통과 글꼴·색·용어 목록의 바탕.
- **판** (`soft`): 분류 칩, 가리킨 나무 줄, 안내 상자.
- **올린 판** (`up`, `up-hover`): 보조 단추, 눌린 칩과 토글.
- **선** (`line`): 판 안의 구분선과 입력칸 테두리.
- **글자** (`ink`)와 **흐린 글자** (`mute`): 본문과, 개수·영문명·입력칸 이름.

미리보기 안의 효과 색은 틀의 색이 아니다. 어두운 바탕(강조 `#ffb224`, 둘째 `#4cc2ff`, 글자 `#eceef2`, 바탕 `#16181c`)과 밝은 바탕(`#c2410c`, `#0b6bcb`, `#16181c`, `#eef0f3`) 두 벌이며, 사용자가 바꿀 수 있다.

### Named Rules
**The 하늘색은 고른 것 Rule.** `sel`은 선택, 초점, 주 동작에만 쓴다. 장식, 제목, 구분선에는 쓰지 않는다.

**The 색은 효과의 것 Rule.** 틀에 새 색조를 더하지 않는다. 주황, 분홍 같은 색은 미리보기와 색·글꼴 견본 안에만 있다.

## Typography

**Display Font:** 없음
**Body Font:** Pretendard Variable (Pretendard, Apple SD Gothic Neo, sans-serif)
**Label/Mono Font:** 따로 두지 않고, 숫자는 고정폭 숫자(`tabular-nums`)로 맞춘다

**Character:** 한 가족의 작은 글자로 만든 도구의 말투다. 크기보다 굵기와 밝기로 위계를 만든다.

### Hierarchy
- **Title** (700, 15px, 1.3): 모니터에 올라간 효과 이름. 옆의 영문명은 12px 흐린 글자다.
- **Heading** (700, 14px): 통의 제목, 글꼴·색·용어 화면의 제목, 왼쪽 위 상호.
- **Body** (400, 13px, 1.55): 기본 글. 섬네일 이름은 600이다.
- **Prompt** (400, 12.5px, 1.75): 복사될 프롬프트. 줄바꿈을 그대로 보여 준다.
- **Label** (400, 12px): 입력칸 이름, 칩, 도구.
- **Caption** (400, 11px): 섬네일의 영문명, 나무의 개수.

### Named Rules
**The 작은 제목 Rule.** 틀의 제목은 15px를 넘기지 않는다. 큰 글자는 미리보기와 견본 안에서만 나온다.

## Layout

900px 이상에서는 창 높이(`100dvh`)에 고정하고 페이지 자체는 넘기지 않는다. 도구 띠가 위를 가로지르고, 아래는 184px 분류 나무, 남는 폭의 효과 통, `clamp(340px, 34vw, 520px)` 모니터다. 통과 모니터는 각자 넘긴다. 판 사이는 2px이며 `desk`가 비쳐 경계가 된다. 글꼴·색 화면도 왼쪽은 통, 오른쪽은 모니터로 같은 골격을 쓴다. 스크랩과 용어 화면은 오른쪽 모니터 없이 한 판이다.

899px 이하에서는 통과 모니터를 번갈아 보여 주고, 분류 나무는 왼쪽에서 밀려 나오는 서랍(`min(82vw, 280px)`)이 된다. 누르는 자리는 40px에서 48px로 커지고, 상호와 섬네일 크기 조절은 숨긴다. 글꼴·색 화면에서는 모니터가 목록 위로 온다.

효과 통은 `auto-fill` 격자다. 최소 폭은 사용자가 140px에서 320px 사이로 정하며(처음 값 150px), 좁은 화면에서도 두 줄을 지킨다. 틈은 세로 10px, 가로 8px이다. 간격은 4, 8, 12, 16px을 주로 쓴다.

## Elevation & Depth

틀에는 그림자가 없다. 깊이는 명도 단계(`desk`, `rail`, `bg`, `soft`, `up`)로 만든다. `box-shadow`는 선택 테두리(바깥 2px `sel`), 가리킴 테두리(1px `#8b929f`), 눌린 칩의 밑선(안쪽 2px `sel`)처럼 선을 그리는 데만 쓴다. 자동 재생 화살표의 `drop-shadow`는 미리보기의 일부다.

움직임은 상태를 알릴 때만 나온다. 고른 효과는 모니터에 왼쪽에서 오른쪽으로 닦아내듯 올라오고(0.32s), 복사 단추는 젤리처럼 눌린다(0.6s). `prefers-reduced-motion`에서는 둘 다 끈다.

### Named Rules
**The 평면 Rule.** 새 판이나 단추에 흐린 그림자를 얹지 않는다. 더 올라와야 하면 한 단계 밝은 회색을 쓴다.

## Shapes

모서리는 거의 각지다. 섬네일, 단추, 칩, 입력칸은 4px(`sm`), 찾기 칸과 Copy prompt는 6px(`md`)이다. 판 자체는 둥글리지 않는다. 아이콘은 24 좌표의 선 SVG(굵기 1.7, 둥근 끝)이며, 담은 책갈피만 채운다.

## Components

### Buttons
촘촘하고 납작하다.
- **Primary (Copy prompt):** 모니터 폭 전체, 최소 44px(좁은 화면 48px), 700 14px. 모니터 아래에 붙어 있다.
- **Secondary:** `up` 바탕, 600, 가리키면 `up-hover`.
- **Icon:** 바탕 없는 36px 정사각(좁은 화면 44px). 가리키면 `up`.
- **Focus:** 모든 요소에 안쪽 2px `sel` 테두리.

### Chips
- **Style:** `soft` 바탕, 12px 흐린 글자. 넘치면 옆으로 넘긴다.
- **State:** 고르면 `up` 바탕, `ink` 글자, 안쪽 아래 2px `sel` 선.

### Thumbnail
- 4:3, `stage` 바탕, 4px. 아래에 한글명(600)과 영문명(11px 흐린 글자) 두 줄뿐이다.
- 고르면 2px `sel` 테두리와 하늘색 이름.
- 900px 이상에서 마우스가 있으면 책갈피와 복사 단추는 가리키거나 초점이 갈 때만 보인다. 담은 책갈피는 계속 보인다.

### Inputs / Fields
- `desk` 바탕, 1px `line`, 4px, 36px. 이름은 칸 위 12px 흐린 글자다.
- 찾기 칸은 6px이며 초점이 가면 테두리가 `sel`이 된다.
- 체크와 고르기 상자는 직접 그린다.

### Navigation
- 분류 나무: 접히는 폴더(삼각 표시), 줄 높이 28px(서랍에서는 40px), 오른쪽에 11px 개수.
- 지금 있는 곳은 `sel` 바탕에 `on-sel` 글자, 600.

### 모니터
이 갤러리의 대표 부품이다. 위에서부터 이름 줄, 4:3 미리보기(높이 40vh까지), 이동 띠(이전, 순번, 다음, 밝은 바탕, 책갈피), 설정, 프롬프트, 고정된 Copy prompt 순서다. 왼쪽·오른쪽 화살표 키로 앞뒤 효과를 넘긴다.

## Do's and Don'ts

### Do:
- **Do** 새 화면도 왼쪽은 통, 오른쪽은 모니터로 나누고 판 사이는 2px `desk` 틈으로 가른다.
- **Do** 고른 것은 `sel` 2px 테두리나 `sel` 바탕으로 알린다.
- **Do** 효과는 저절로 움직이는 미리보기, 한글명, 영문명으로 보여 준다.
- **Do** 복사 동작은 모니터 아래 같은 자리에 둔다.
- **Do** 390px에서 옆으로 밀리지 않게 하고, 누르는 자리를 40px 이상으로 키운다.

### Don't:
- **Don't** 큰 카드 격자에서 상세 페이지로 옮겨 가는 구조나 아래에 떠 있는 찾기로 되돌리지 않는다.
- **Don't** 섬네일에 설명 글을 늘리지 않는다.
- **Don't** 틀이 효과보다 튀게 하지 않는다.
- **Don't** 알약 모양(99px) 단추나 큰 굵은 제목을 틀에 들이지 않는다. 견본 안의 모양은 견본의 것이다.
