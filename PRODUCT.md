# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
AI로 웹사이트를 만드는 일반인. 코드를 잘 몰라도 효과를 눈으로 보고 골라, 한글 프롬프트를 복사해 Claude나 Codex에 붙여 넣는다.

## Product Purpose
움직이는 효과의 이름을 몰라도 보고 고를 수 있게 하고, 고른 효과를 AI가 알아듣는 프롬프트로 건넨다. 성공은 사용자가 원하는 효과를 찾아 복사해 가는 것이다.

## Positioning
설명 대신 살아 움직이는 미리보기, 코드 대신 실제 코드 값과 맞춘 한글 프롬프트.

## Operating Context
갤러리를 훑어보거나 찾기 → 크게 보기 → 넣을 곳, 색, 프로젝트 방식 맞추기 → 복사. 여러 개는 스크랩해 프롬프트 하나로 합친다.

## Capabilities and Constraints
- 효과 342개(직접 만든 242개와 textfx 라이브러리 100개), 글꼴, 색 조합, 용어 사전
- 빌드 없는 HTML, CSS, 자바스크립트. 점검은 `node check.js`
- 효과, 프롬프트 생성, 스크랩, 찾기, 주소(`#…`) 기능은 유지한다
- 효과의 `j`는 `toString()`으로 내보내므로 하나로 완결되어야 한다

## Brand Commitments
- 이름: LJH's Design Stuff
- 화면 글과 프롬프트는 한국어(복사 단추의 `Copy prompt`, `copied!`만 영어). 쉬운 말을 쓰고 프롬프트 안의 움직임은 “~한다”로 끝낸다
- 효과는 한글명, 영문명, 저절로 움직이는 미리보기로 보여 주고 설명 글을 늘리지 않는다

## Evidence on Hand
실제 효과 코드와 예시 그림(SVG). 사용자 후기, 이용 수치는 없으며 지어내지 않는다.

## Product Principles
- 보고 고른다: 이름보다 움직임이 먼저다
- 코드보다 프롬프트가 먼저다
- 말은 쉽고 짧게
- 화면이 효과보다 튀지 않는다

## Accessibility & Inclusion
움직임 줄이기(`prefers-reduced-motion`)를 켜면 자동 재생을 하지 않는다. 390px 너비에서 옆으로 밀리지 않는다.

## Open Decisions
- 새 시각 세계(이전의 designbookmark.com/motion 참고 구성은 버려도 됨, 2026-12-25 확인)
