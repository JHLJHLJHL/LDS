# LJH's Design Stuff

웹사이트를 AI로 만드는 사람이 효과를 눈으로 보고 골라, 한글 프롬프트를 복사해 Claude나 Codex에 붙여 넣는 갤러리입니다.

## 지켜 온 방향
- 효과는 **한글명, 영문명, 저절로 움직이는 미리보기**로만 보여 준다. 화면에 설명 글을 늘리지 않는다
- 코드보다 **프롬프트**가 먼저다. 코드는 접어 두거나 고를 때만 넣는다
- 화면 글과 프롬프트는 모두 한국어로 쓴다(복사 단추의 `Copy prompt`, `copied!`만 영어). 쉬운 말을 쓰고, 프롬프트 안의 움직임은 “~한다”로 끝낸다
- 화면 구성은 designbookmark.com/motion을 참고했다(어두운 바탕, 왼쪽 메뉴, 큰 카드, 아래 찾기). 그 사이트의 로고, 문구, 코드는 가져오지 않는다

## 실행과 점검
- 빌드가 없는 HTML, CSS, 자바스크립트다. `python -m http.server 8000`(또는 `npx serve`)을 켜고 http://localhost:8000 을 연다. 파일을 바로 열면 라이브러리 파일 복사 단추가 동작하지 않는다
- 고친 뒤에는 `node check.js`를 실행하고, 1300px과 390px 너비에서 눈으로 확인한다

## 파일
| 파일 | 하는 일 |
|---|---|
| `index.html` | 틀, 글꼴·색·용어 화면, 글자 효과와 로딩 아이콘 자료 |
| `app.js` / `app.css` | 메뉴, 갤러리, 크게 보기, 찾기, **프롬프트 만들기**(`prompt()`), 어두운 화면 |
| `specs.js` | `HOW`: 효과별 움직임 설명(줄은 `\|`로 나눔), `CARE`: 메뉴별 지킬 것과 확인할 것 |
| `names.js` | `EN`: 영문명 |
| `play.js` | 미리보기 자동 재생(화살표가 올리고, 누르고, 적는 동작) |
| `catalog.js` | 효과를 Shadow DOM에 그리는 틀. `PAL` 색 묶음, `IMG` 예시 그림 |
| `scroll` `buttons` `backdrop` `cards` `party` `popups` `charts` `states` `cursor` `start` `.js` | 효과 자료 242개 |
| `textfx*.js/css` | 글자, 아이콘, 로딩, 캐러셀 라이브러리(효과 100개) |
| `loading.js` `carousel.js` | 위 라이브러리의 자료와 직접 조절 화면(`#lab/…`) |
| `fonts` `colors` `terms` `.js` | 글꼴, 색, 용어 |
| `cart.js` | 담은 것을 프롬프트 하나로 합치기, 복사, 저장 |

불러오는 순서가 중요하다. `cart.js` → 자료 → `play.js` → `catalog.js` → 효과 파일 → `names.js` → `specs.js` → `app.js`.

## 주소
`#all` 전체, `#buttons` 메뉴, `#buttons/hold` 크게 보기, `#saved` 스크랩, `#lab/…`은 같은 메뉴의 타일 목록

## 효과 하나 더하기
1. 메뉴 파일의 `items`에 `{ id, n 한글명, u 쓰는 곳, p 한 줄 요청, h HTML, c CSS, j 동작 }`을 넣는다
2. `names.js`의 `EN`에 영문명, `specs.js`의 `HOW`에 움직임을 두세 줄 적는다. 시간과 거리는 **실제 코드 값과 같게** 쓴다
3. 마우스나 손가락이 필요한 효과면 `play.js`의 `PLAY`에 재생 동작을 넣는다
4. 미리보기는 어두운 바탕이 기본이다. 어두운 바탕(`--bg`)에서도 보이게 색을 정한다

## 조심할 것
- 효과의 `j`는 `root => { … }` 하나로 완결되어야 한다. `toString()`으로 그대로 내보낸다. `root`는 미리보기에서는 Shadow DOM, 내보낸 코드에서는 `document`다
- `cursor.js`의 효과는 `j`가 `(root, move) => { … }`이고, 마우스 위치와 그리기 반복을 맡는 도우미 `MOVE`를 `lib`로 함께 내보낸다. 새 마우스 효과는 `play.js`의 `cursor` 목록에 id를 넣어야 저절로 움직이고, 화살표를 숨기려면 `BARE`에도 넣는다
- 효과 CSS의 색은 `--a` 강조, `--b` 둘째, `--ink` 글자, `--bg` 바탕을 쓴다. 화면 높이는 `var(--vh,100vh)`
- 자동 재생은 `.p-hover` `.p-press` `.p-focus`를 잠깐 붙인다. 효과 안의 클래스와 이름이 겹치면 모양이 깨진다
- 자동 재생이 사용자의 초점이나 클립보드를 건드리지 않게 `play.js`의 `do()`를 거친다
- `fonts` `colors` 등 앞서 만든 화면은 저마다 밝은 화면용 스타일을 갖고 있고, `app.css`가 `!important`로 덮는다
- 움직임 줄이기(`prefers-reduced-motion`)를 켜면 자동 재생을 하지 않는다

## 아직 확인하지 못한 것
- 크롬 계열에서만 시험했다. 사파리와 실제 휴대폰은 보지 못했다
- 프롬프트를 Claude Code나 Codex에 넣어 결과를 견주어 보지 않았다
- 참고한 사이트의 프롬프트 본문은 보지 못했다. 지금 형식은 공개된 설명 방식을 바탕으로 새로 쓴 것이다
