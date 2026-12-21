/* 디자인 용어 사전: 내용과 그림. 용어를 더하려면 T에 한 줄을 추가합니다.
   [한국어, 영어, 뜻, 프롬프트 문장, 그림, 찾을 때 쓰는 다른 말] */
{
const $ = i => document.getElementById(i);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ── 그림 도구: 위치와 크기는 모두 % ── 색 g 옅음, m 중간, k 검정, w 흰색, a 강조(이 용어가 가리키는 부분) */
const r = (x, y, w, h, c = "g", s = "", t = "") => `<i class="${c}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;${s}">${t}</i>`;
const t = (x, y, size, text, s = "") => `<b style="left:${x}%;top:${y}%;font-size:${size}cqw;${s}">${text}</b>`;
const ln = (x, y, w, n, c = "g", gap = 8) => Array.from({ length: n }, (_, i) => r(x, y + i * gap, i === n - 1 && n > 1 ? w * .65 : w, 3.5, c)).join("");
const nav = r(0, 0, 100, 12, "w") + r(4, 4.5, 10, 3.5, "m") + [72, 81, 90].map(x => r(x, 4.5, 6, 3.5)).join("");
const anim = (n, more = "") => `animation:dx-${n};${more}`;

const CATS = {
"화면 구성": [
["히어로", "Hero section", "페이지를 열면 가장 먼저 보이는 큰 영역입니다.", "첫 화면은 히어로 섹션으로 만들고 제목 한 줄, 설명 두 줄, 버튼 하나만 넣어 줘.", nav + r(0, 12, 100, 56, "a") + t(8, 24, 9, "큰 제목") + r(8, 48, 18, 9, "k") + [4, 36, 68].map(x => r(x, 75, 28, 20)).join(""), "첫화면 메인 배너"],
["내비게이션 바", "Navigation bar", "페이지 맨 위에서 다른 화면으로 옮겨 가는 메뉴 줄입니다.", "상단 내비게이션 바는 왼쪽에 로고, 오른쪽에 메뉴 네 개를 두고 스크롤해도 위에 붙어 있게 해 줘.", r(0, 0, 100, 16, "a") + r(5, 6, 12, 4.5, "k") + [64, 75, 86].map(x => r(x, 6, 8, 4.5, "k")).join("") + r(8, 30, 50, 9, "m") + ln(8, 47, 60, 3), "메뉴 GNB 헤더 상단바"],
["푸터", "Footer", "페이지 맨 아래에 연락처, 저작권, 링크를 모은 영역입니다.", "푸터는 어두운 배경에 세 단으로 나눠 소개, 바로가기, 연락처를 넣어 줘.", nav + ln(8, 22, 70, 4) + r(0, 64, 100, 36, "a") + [8, 40, 72].map(x => ln(x, 73, 20, 3, "k")).join(""), "하단 바닥글"],
["사이드바", "Sidebar", "화면 옆에 세로로 붙은 메뉴나 정보 영역입니다.", "왼쪽에 너비 240px 사이드바를 두고, 휴대폰에서는 숨겼다가 버튼으로 열게 해 줘.", r(0, 0, 27, 100, "a") + ln(5, 12, 16, 5, "k", 12) + r(34, 12, 40, 9, "m") + ln(34, 29, 56, 3) + r(34, 60, 27, 28) + r(65, 60, 27, 28), "옆 메뉴 왼쪽 메뉴"],
["그리드", "Grid", "내용을 가로세로 칸에 맞춰 늘어놓는 배치입니다.", "상품 목록은 3열 그리드로, 휴대폰에서는 1열로 보여 줘.", [0, 1, 2, 3, 4, 5].map(i => r(6 + i % 3 * 30.5, 10 + Math.floor(i / 3) * 42, 27, 37, "a")).join(""), "격자 바둑판 n열"],
["벤토 그리드", "Bento grid", "도시락 칸처럼 크기가 다른 상자를 빈틈없이 맞춘 배치입니다.", "기능 소개는 벤토 그리드로 배치하고, 가장 중요한 기능은 두 칸을 차지하게 해 줘.", r(6, 9, 55, 48, "a") + r(64, 9, 30, 22, "m") + r(64, 35, 30, 22) + r(6, 61, 26, 30) + r(35, 61, 59, 30, "m"), "도시락 애플"],
["카드", "Card", "관련된 정보를 한 상자에 묶은 단위입니다.", "공지 하나를 카드 하나로 만들고 제목, 날짜, 한 줄 요약만 넣어 줘.", r(26, 10, 48, 80, "w", "border:.6cqw solid #ff4b2b;border-radius:3cqw") + r(30, 16, 40, 34, "a") + r(30, 57, 26, 6, "k") + ln(30, 69, 38, 2), "상자 박스"],
["스플릿 레이아웃", "Split layout", "화면을 좌우 둘로 나눠 한쪽은 글, 한쪽은 그림을 놓습니다.", "소개 영역은 좌우 반반 스플릿 레이아웃으로 나눠 왼쪽에 글, 오른쪽에 큰 사진을 넣어 줘.", r(0, 0, 50, 100, "w") + r(7, 28, 30, 9, "k") + ln(7, 45, 36, 3) + r(50, 0, 50, 100, "a"), "반반 좌우 분할 두단"],
["메이슨리", "Masonry", "높이가 제각각인 상자를 벽돌처럼 쌓는 배치입니다.", "사진첩은 메이슨리 레이아웃으로, 사진 원래 비율을 지켜서 보여 줘.", [[6, [30, 48]], [36.5, [46, 32]], [67, [24, 54]]].map(([x, [a, b]]) => r(x, 8, 27, a, "a") + r(x, 12 + a, 27, b, "m")).join(""), "핀터레스트 벽돌"],
["풀블리드", "Full-bleed", "그림이나 색이 여백 없이 화면 양 끝까지 닿는 것입니다.", "중간 사진은 풀블리드로 화면 끝까지 채우고, 글은 원래 폭을 지켜 줘.", ln(20, 9, 60, 3) + r(0, 36, 100, 34, "a") + ln(20, 79, 60, 2), "꽉 차게 전체 너비"],
["컨테이너", "Container", "내용이 놓이는 최대 폭입니다. 큰 모니터에서 퍼지는 것을 막습니다.", "내용은 최대 폭 1200px 컨테이너 안에 두고 화면 가운데로 맞춰 줘.", r(20, 0, 60, 100, "w", "border-inline:.6cqw dashed #ff4b2b;border-radius:0") + r(25, 12, 34, 9, "k") + ln(25, 30, 50, 4) + r(25, 68, 50, 20) + r(1, 49, 17, 1.6, "a") + r(82, 49, 17, 1.6, "a"), "최대폭 max-width 본문 영역"],
["어보브 더 폴드", "Above the fold", "스크롤하지 않고 보이는 부분입니다.", "핵심 문구와 신청 버튼은 스크롤 없이 보이는 영역(어보브 더 폴드)에 넣어 줘.", r(14, 4, 72, 52, "a") + r(20, 14, 36, 9, "k") + r(20, 34, 20, 10, "k") + r(6, 58, 88, .9, "k") + ln(14, 66, 72, 4), "첫눈 첫화면 영역 스크롤 없이"],
],
"부품": [
["CTA 버튼", "Call to action", "가장 눌러 주길 바라는 버튼입니다. 화면마다 하나가 좋습니다.", "CTA 버튼은 ‘무료로 시작하기’ 하나만 두고 포인트 색으로 가장 눈에 띄게 해 줘.", r(20, 18, 60, 10, "m") + ln(28, 36, 44, 2) + r(30, 58, 40, 20, "a", "border-radius:9cqw;" + anim("beat 1.8s infinite"), "시작하기"), "행동 유도 버튼 주요 버튼"],
["고스트 버튼", "Ghost button", "속을 채우지 않고 테두리나 글자만 있는 보조 버튼입니다.", "두 번째 버튼은 고스트 버튼으로 만들어 CTA보다 약하게 보이게 해 줘.", r(8, 38, 38, 24, "g", "border-radius:9cqw", "신청") + r(53, 38, 38, 24, "", "border-radius:9cqw;border:.8cqw solid #ff4b2b", "더 보기"), "투명 테두리 보조 버튼"],
["칩", "Chip", "고르거나 거르는 데 쓰는 작고 둥근 버튼입니다.", "분류는 칩으로 한 줄에 늘어놓고, 고른 칩만 색을 채워 줘.", r(6, 40, 22, 18, "a", "border-radius:9cqw", "전체") + r(31, 40, 22, 18, "g", "border-radius:9cqw", "공지") + r(56, 40, 22, 18, "g", "border-radius:9cqw", "행사") + r(81, 40, 22, 18, "g", "border-radius:9cqw"), "태그 필터 알약"],
["배지", "Badge", "새 소식이나 개수를 알리는 작은 표시입니다.", "읽지 않은 알림 수를 아이콘 오른쪽 위에 빨간 배지로 보여 줘.", r(36, 26, 28, 46, "m", "border-radius:5cqw") + r(57, 14, 15, 23, "a", "border-radius:50%;" + anim("beat 1.4s infinite"), "3"), "뱃지 알림 숫자 N"],
["탭", "Tabs", "같은 자리에서 내용을 바꿔 보는 단추 줄입니다.", "소개, 일정, 문의를 탭으로 나누고 고른 탭 아래에 밑줄을 그어 줘.", t(10, 14, 6, "소개") + t(40, 14, 6, "일정", "color:#8d8578") + t(70, 14, 6, "문의", "color:#8d8578") + r(6, 31, 88, .8) + r(6, 29.5, 24, 3, "a", anim("tab 4s infinite")) + ln(8, 44, 80, 5), "메뉴 전환"],
["아코디언", "Accordion", "누르면 아래로 펼쳐지는 접이식 목록입니다.", "자주 묻는 질문은 아코디언으로 만들고 한 번에 하나만 펼쳐지게 해 줘.", r(8, 8, 84, 15, "m") + r(8, 26, 84, 15, "a") + r(8, 41, 84, 30, "w", "transform-origin:top;" + anim("fold 3.5s infinite"), "") + r(8, 78, 84, 15, "m"), "접기 펼치기 FAQ 토글 목록"],
["모달", "Modal", "배경을 어둡게 하고 가운데 띄우는 창입니다.", "삭제를 누르면 모달로 한 번 더 확인하고, 바깥을 누르면 닫히게 해 줘.", nav + ln(8, 22, 80, 6) + r(0, 0, 100, 100, "k", "opacity:.45;border-radius:0") + r(24, 24, 52, 52, "a", "border-radius:3cqw;" + anim("pop 3.5s infinite")), "팝업 대화상자 다이얼로그"],
["바텀 시트", "Bottom sheet", "휴대폰에서 아래로부터 올라오는 판입니다.", "휴대폰에서는 선택 목록을 바텀 시트로 아래에서 올라오게 해 줘.", r(32, 4, 36, 92, "w", "border:.6cqw solid #14120f;border-radius:4cqw;overflow:hidden", `<i class="a" style="left:0;right:0;bottom:0;height:52%;border-radius:4cqw 4cqw 0 0;${anim("sheet 3.5s infinite")}"></i>`), "아래에서 올라오는 창"],
["토스트", "Toast", "잠깐 떴다가 저절로 사라지는 짧은 알림입니다.", "저장하면 화면 아래에 ‘저장했습니다’ 토스트를 3초만 띄워 줘.", nav + ln(8, 22, 80, 4) + r(24, 72, 52, 17, "a", "border-radius:9cqw;" + anim("toast 3.5s infinite"), "저장했습니다"), "스낵바 알림 메시지"],
["툴팁", "Tooltip", "마우스를 올리면 뜨는 작은 설명입니다.", "아이콘 버튼에는 이름을 알려 주는 툴팁을 달아 줘.", r(40, 58, 20, 28, "m", "border-radius:3cqw") + r(25, 20, 50, 22, "a", "border-radius:2cqw;" + anim("toast 3s infinite"), "내려받기") + r(47, 38, 6, 9, "a", "transform:rotate(45deg);" + anim("fade 3s infinite")), "말풍선 도움말"],
["드롭다운", "Dropdown", "누르면 아래로 선택지가 펼쳐지는 메뉴입니다.", "학년 선택은 드롭다운으로 만들고 기본값은 1학년으로 해 줘.", r(22, 10, 56, 17, "w", "border:.6cqw solid #14120f", "1학년") + r(22, 31, 56, 56, "a", "transform-origin:top;" + anim("fold 3.5s infinite"), ""), "셀렉트 선택 상자 콤보박스"],
["토글", "Toggle switch", "켜고 끄는 스위치입니다.", "알림 설정은 토글 스위치로 만들고 켜졌을 때만 포인트 색을 써 줘.", r(32, 32, 36, 36, "a", "border-radius:12cqw;" + anim("tglb 3s infinite")) + r(50.5, 36, 16, 28, "w", "border-radius:50%;" + anim("tgl 3s infinite")), "스위치 온오프"],
["캐러셀", "Carousel", "옆으로 넘겨 보는 슬라이드입니다.", "학생 작품은 캐러셀로 보여 주고 손으로 밀어 넘길 수 있게 해 줘.", `<i style="inset:12% 0 24%;overflow:hidden;background:none"><i style="inset:0;width:100%;background:none;${anim("slide 5s infinite")}">${r(14, 0, 72, 100, "a")}${r(90, 0, 72, 100, "m")}</i></i>` + r(43, 86, 4, 6.4, "k", "border-radius:50%") + r(53, 86, 4, 6.4, "g", "border-radius:50%"), "슬라이드 배너 넘기기"],
["브레드크럼", "Breadcrumb", "지금 있는 위치를 순서대로 보여 주는 길 안내입니다.", "본문 위에 ‘홈 › 공지 › 글 제목’처럼 브레드크럼을 넣어 줘.", t(8, 14, 5.6, "홈 › 공지 › <u>가정통신문</u>") + r(8, 36, 60, 10, "m") + ln(8, 55, 80, 4), "경로 현재 위치"],
["스테퍼", "Stepper", "여러 단계 중 어디까지 왔는지 보여 줍니다.", "신청 양식은 세 단계로 나누고 위에 스테퍼로 진행 상황을 보여 줘.", r(18, 47, 64, 2.4) + r(18, 47, 32, 2.4, "a") + r(10, 35, 16, 26, "a", "border-radius:50%", "1") + r(42, 35, 16, 26, "a", "border-radius:50%;" + anim("beat 1.8s infinite"), "2") + r(74, 35, 16, 26, "g", "border-radius:50%", "3"), "단계 진행 표시"],
["플로팅 버튼", "Floating action button", "화면 구석에 떠서 따라다니는 둥근 버튼입니다.", "오른쪽 아래에 문의하기 플로팅 버튼을 고정해 줘.", nav + ln(8, 22, 78, 7, "g", 10) + r(76, 62, 18, 29, "a", "border-radius:50%;box-shadow:0 1cqw 3cqw #0005;font-size:9cqw", "+"), "FAB 떠있는 버튼 고정"],
["햄버거 메뉴", "Hamburger menu", "줄 세 개 아이콘 뒤에 메뉴를 숨겨 둔 것입니다.", "휴대폰 너비에서는 메뉴를 햄버거 버튼 안에 넣어 줘.", r(0, 0, 100, 24, "w") + r(6, 9, 18, 6, "m") + [7, 11.5, 16].map(y => r(84, y, 10, 2, "a")).join("") + r(44, 28, 52, 64, "w", "transform-origin:top right;" + anim("pop 3.5s infinite"), "") + ln(8, 40, 30, 4), "삼선 모바일 메뉴"],
["플레이스홀더", "Placeholder", "입력칸에 미리 흐리게 적어 둔 예시 글입니다.", "검색창 플레이스홀더는 ‘공문 제목으로 찾기’로 적고, 칸 이름은 따로 위에 써 줘.", t(12, 22, 5, "검색") + r(12, 40, 76, 26, "w", "border:.7cqw solid #14120f;justify-content:flex-start;padding-left:4cqw;color:#e0391b", "공문 제목으로 찾기"), "입력칸 안내 예시글"],
],
"글자": [
["세리프", "Serif", "획 끝에 삐침이 있는 글꼴입니다. 한글은 명조·바탕 계열입니다.", "제목은 명조 계열 세리프 글꼴, 본문은 고딕으로 해서 차분하게 만들어 줘.", t(12, 18, 30, "가", "font-family:'Nanum Myeongjo',Batang,serif;color:#e0391b") + t(56, 18, 30, "A", "font-family:Georgia,serif;color:#e0391b"), "명조 바탕체"],
["산세리프", "Sans serif", "삐침 없이 반듯한 글꼴입니다. 한글은 고딕 계열입니다.", "전체 글꼴은 Pretendard 같은 산세리프로 통일해 줘.", t(12, 18, 30, "가", "color:#e0391b") + t(56, 18, 30, "A", "font-family:Arial,sans-serif;color:#e0391b"), "고딕 돋움"],
["글자 굵기", "Font weight", "글자의 두께이며 100~900 숫자로 말합니다.", "제목은 굵기 800, 본문은 400으로 차이를 분명하게 해 줘.", t(8, 24, 17, "가", "font-weight:500") + t(38, 24, 17, "가", "font-weight:700") + t(68, 24, 17, "가", "font-weight:900;color:#e0391b") + t(10, 70, 4.6, "500") + t(40, 70, 4.6, "700") + t(70, 70, 4.6, "900"), "볼드 두께 bold"],
["자간", "Letter spacing", "글자와 글자 사이의 간격입니다.", "큰 제목은 자간을 -0.02em으로 살짝 좁혀 줘.", t(10, 15, 10, "글자 사이", "letter-spacing:-.06em") + t(10, 55, 10, "글자 사이", "letter-spacing:.14em;color:#e0391b;" + anim("track 4s infinite alternate")), "글자 간격 트래킹"],
["행간", "Line height", "줄과 줄 사이의 간격입니다.", "본문 행간은 1.7로 넉넉하게 해서 읽기 편하게 해 줘.", ln(8, 18, 34, 5, "m", 6.5) + ln(56, 18, 36, 5, "a", 15), "줄간격 줄 사이"],
["위계", "Visual hierarchy", "크기와 굵기 차이로 중요한 순서를 보이게 하는 것입니다.", "제목, 소제목, 본문의 크기 차이를 크게 벌려 위계를 뚜렷하게 해 줘.", t(8, 10, 15, "제목", "color:#e0391b;font-weight:900") + t(8, 43, 8, "소제목") + t(8, 66, 4.6, "본문은 가장 작고 담백하게 둡니다", "font-weight:500"), "강약 계층 중요도"],
["본문 폭", "Line length", "한 줄의 길이입니다. 너무 길면 다음 줄을 찾기 어렵습니다.", "글 본문은 한 줄에 한글 35자 안팎이 되도록 폭을 제한해 줘.", ln(22, 18, 56, 6, "m", 10) + r(22, 80, 56, 1.6, "a") + r(22, 76, 1, 10, "a") + r(77, 76, 1, 10, "a"), "줄 길이 measure 가독성"],
["말줄임", "Ellipsis", "넘치는 글을 …으로 줄이는 것입니다.", "카드 제목은 두 줄까지만 보이고 넘치면 말줄임표로 줄여 줘.", r(12, 22, 76, 54, "w", "border-radius:3cqw") + t(18, 33, 6.4, "학교 운영 위원회") + t(18, 51, 6.4, "정기 회의 안<span style='color:#e0391b'>…</span>"), "점점점 자르기 truncate"],
],
"색과 질감": [
["포인트 색", "Accent color", "버튼처럼 중요한 곳에만 쓰는 강조색입니다.", "전체는 흑백으로 두고 포인트 색은 주황 하나만 버튼과 링크에 써 줘.", r(8, 12, 44, 10, "k") + ln(8, 31, 70, 3) + r(8, 64, 30, 18, "a", "border-radius:9cqw") + r(42, 64, 30, 18, "g", "border-radius:9cqw"), "강조색 액센트 브랜드 색"],
["무채색 단계", "Neutral scale", "흰색에서 검정까지 나눈 회색 묶음입니다.", "배경, 선, 보조 글자에 쓸 회색을 다섯 단계로 정해서 일관되게 써 줘.", ["#f1eee8", "#d5cfc4", "#a79f92", "#625c52", "#14120f"].map((c, i) => r(6 + i * 17.6, 24, 17.6, 52, "", `background:${c};border-radius:0`)).join(""), "회색 그레이 중립색"],
["대비", "Contrast", "글자와 배경의 밝기 차이입니다. 낮으면 읽기 어렵습니다.", "본문 글자와 배경의 대비를 4.5:1 이상으로 맞춰 줘.", r(0, 0, 50, 100, "", "background:#dcd7ce;border-radius:0;color:#bdb6aa;font-size:14cqw", "글자") + r(50, 0, 50, 100, "k", "border-radius:0;color:#fff;font-size:14cqw", "글자"), "명암비 가독성 안 보여"],
["다크 모드", "Dark mode", "어두운 바탕에 밝은 글자를 쓰는 화면입니다.", "기기 설정에 따라 다크 모드로 바뀌게 하고, 완전한 검정 대신 짙은 회색을 써 줘.", r(0, 0, 100, 100, "", "background:#fff;border-radius:0;" + anim("dark 4s infinite alternate")) + r(8, 16, 46, 11, "a") + ln(8, 38, 76, 3, "m") + r(8, 70, 26, 15, "m"), "어두운 테마 야간"],
["그라데이션", "Gradient", "한 색에서 다른 색으로 부드럽게 넘어가는 것입니다.", "히어로 배경에 노을처럼 주황에서 분홍으로 가는 은은한 그라데이션을 깔아 줘.", r(0, 0, 100, 100, "", "background:linear-gradient(120deg,#ff4b2b,#ffc2d9,#a9dcff);border-radius:0"), "그라디언트 색 섞기"],
["글래스모피즘", "Glassmorphism", "뿌연 유리처럼 뒤가 비치는 판입니다.", "사진 위 안내 상자는 글래스모피즘으로, 배경을 흐리게 비치게 해 줘.", r(0, 0, 100, 100, "", "background:#1f3bff;border-radius:0") + r(12, 12, 34, 54, "a", "border-radius:50%") + r(58, 40, 28, 45, "", "background:#ffd84d;border-radius:50%") + r(26, 28, 48, 46, "", "background:#ffffff4d;backdrop-filter:blur(2.4cqw);-webkit-backdrop-filter:blur(2.4cqw);border:.4cqw solid #ffffff99;border-radius:4cqw"), "유리 반투명 블러"],
["그림자", "Elevation", "떠 있는 높이를 그림자로 나타냅니다.", "카드에는 옅고 넓은 그림자를 주고, 마우스를 올리면 조금 더 진하게 해 줘.", [[8, "0 .3cqw .6cqw #0003"], [38, "0 1cqw 2.4cqw #0004"], [68, "0 2.6cqw 6cqw #0006"]].map(([x, s]) => r(x, 28, 24, 40, "w", `box-shadow:${s};border-radius:2.4cqw`)).join(""), "섀도 입체 떠있는"],
["모서리 둥글기", "Border radius", "상자 모서리를 깎는 정도입니다.", "버튼과 카드의 모서리 둥글기를 12px로 통일해 줘.", r(8, 28, 24, 40, "a", "border-radius:0") + r(38, 28, 24, 40, "a", "border-radius:4cqw") + r(68, 28, 24, 40, "a", "border-radius:12cqw"), "라운드 곡률"],
["오버레이", "Overlay", "사진 위에 덮는 반투명한 막입니다. 글자를 읽기 쉽게 합니다.", "배경 사진 위에 검정 40% 오버레이를 깔고 흰 글자를 올려 줘.", r(0, 0, 100, 100, "", "background:linear-gradient(#a9dcff 55%,#ffd84d 55%);border-radius:0") + r(50, 0, 50, 100, "k", "opacity:.55;border-radius:0") + t(12, 36, 12, "글자", "color:#fff") + t(62, 36, 12, "글자", "color:#fff"), "딤 어둡게 덮기"],
],
"여백과 정렬": [
["여백", "White space", "일부러 비워 둔 공간입니다. 답답함을 없앱니다.", "섹션 사이 여백을 지금의 두 배로 늘려 시원하게 해 줘.", r(0, 0, 100, 100, "", "background:#ffd2c8;border-radius:0") + r(34, 32, 32, 10, "k") + ln(34, 49, 32, 2, "m"), "공백 빈 공간 답답"],
["패딩", "Padding", "상자 테두리와 내용 사이의 안쪽 여백입니다.", "카드 안쪽 패딩을 24px로 넉넉하게 줘.", r(18, 14, 64, 72, "a") + r(30, 33, 40, 34, "w", "", "내용"), "안쪽 여백"],
["마진", "Margin", "상자와 상자 사이의 바깥 여백입니다.", "제목 아래 마진을 16px, 문단 사이는 24px로 해 줘.", r(8, 8, 84, 84, "", "background:#ffd2c8;border:.6cqw dashed #ff4b2b") + r(24, 30, 52, 40, "m", "", "상자"), "바깥 여백"],
["간격", "Gap", "나란히 놓인 것들 사이의 틈입니다.", "카드끼리의 간격은 가로세로 모두 20px로 맞춰 줘.", r(6, 22, 26, 56, "m") + r(32, 22, 5, 56, "a", "border-radius:0") + r(37, 22, 26, 56, "m") + r(63, 22, 5, 56, "a", "border-radius:0") + r(68, 22, 26, 56, "m"), "갭 사이 틈"],
["정렬", "Alignment", "요소의 끝이나 가운데를 한 선에 맞추는 것입니다.", "모든 제목과 본문은 왼쪽 끝을 한 줄로 맞춰 정렬해 줘.", r(16, 6, .9, 88, "a", "border-radius:0") + r(18, 14, 44, 12, "k") + ln(18, 36, 64, 3, "m") + r(18, 68, 26, 16, "m"), "왼쪽 맞춤 가운데 맞춤 줄 맞춤"],
],
"움직임": [
["호버", "Hover", "마우스를 올렸을 때의 반응입니다. 휴대폰에는 없습니다.", "카드에 마우스를 올리면 4px 위로 떠오르게 해 줘.", r(28, 26, 44, 48, "a", "border-radius:3cqw;" + anim("hover 2.6s infinite")) + `<svg viewBox="0 0 24 24" style="position:absolute;left:58%;top:56%;width:13%;${anim("cursor 2.6s infinite")}"><path d="M4 2l15 12-7 1-4 7z" fill="#14120f" stroke="#fff" stroke-width="1.5"/></svg>`, "마우스 올리기 오버"],
["트랜지션", "Transition", "상태가 바뀔 때 뚝 끊기지 않고 이어지게 합니다.", "버튼 색은 0.2초 트랜지션으로 부드럽게 바뀌게 해 줘.", t(8, 15, 4.6, "없음") + r(30, 12, 18, 20, "m", anim("move 2.4s steps(1) infinite alternate")) + t(8, 62, 4.6, "있음") + r(30, 58, 18, 20, "a", anim("move 2.4s ease-in-out infinite alternate")), "전환 부드럽게"],
["이징", "Easing", "움직임의 빠르기 변화입니다. 끝에서 느려지면 자연스럽습니다.", "창이 열릴 때 ease-out으로 빠르게 시작해 천천히 멈추게 해 줘.", t(8, 15, 4.6, "일정하게") + r(34, 12, 14, 20, "m", "border-radius:50%;" + anim("move 1.8s linear infinite")) + t(8, 62, 4.6, "끝에서 천천히") + r(34, 58, 14, 20, "a", "border-radius:50%;" + anim("move 1.8s cubic-bezier(.1,.9,.2,1) infinite")), "가속 감속 속도감"],
["스크롤 등장", "Scroll reveal", "스크롤해서 보일 때 나타나는 효과입니다.", "각 섹션은 화면에 들어올 때 아래에서 20px 올라오며 나타나게 하고, 한 번만 재생해 줘.", r(10, 8, 80, 22) + r(10, 37, 80, 22, "m") + r(10, 66, 80, 26, "a", anim("rise 2.8s infinite")), "스크롤 애니메이션 페이드인"],
["스태거", "Stagger", "여러 개가 조금씩 시간차를 두고 움직이는 것입니다.", "목록 항목은 0.06초씩 스태거를 줘서 차례로 나타나게 해 줘.", [0, 1, 2, 3].map(i => r(10, 10 + i * 21, 80, 16, "a", anim("rise 2.8s infinite", `animation-delay:${i * .16}s`))).join(""), "차례로 순차 시간차"],
["패럴랙스", "Parallax", "배경과 앞쪽이 다른 속도로 움직여 깊이를 만듭니다.", "히어로의 산 그림 세 겹에 약한 패럴랙스를 넣어 줘.", r(0, 0, 100, 100, "", "background:#a9dcff;border-radius:0") + r(52, 26, 60, 94, "m", "transform:rotate(45deg);" + anim("para1 5s ease-in-out infinite alternate")) + r(4, 50, 60, 96, "a", "rotate:45deg;" + anim("para2 5s ease-in-out infinite alternate")), "시차 깊이 원근"],
["스티키", "Sticky", "스크롤하다가 특정 위치에 붙어 따라오는 것입니다.", "목차는 스티키로 만들어 스크롤해도 화면 위에 붙어 있게 해 줘.", `<i style="inset:0;background:none;overflow:hidden"><i style="inset:0;background:none;${anim("scroll 4s ease-in-out infinite alternate")}">${ln(8, 26, 84, 14, "g", 12)}</i></i>` + r(0, 0, 100, 18, "a", "border-radius:0", "붙어 있는 줄"), "고정 따라오는 상단 고정"],
["마퀴", "Marquee", "옆으로 끝없이 흘러가는 줄입니다.", "함께한 학교 이름을 마퀴로 천천히 흘려 보내고, 마우스를 올리면 멈추게 해 줘.", `<i style="left:0;right:0;top:36%;height:28%;background:#ff4b2b;overflow:hidden;border-radius:0"><b style="left:0;top:22%;font-size:7.5cqw;white-space:nowrap;${anim("marquee 6s linear infinite")}">새 소식 · 새 학기 · 새 소식 · 새 학기 · 새 소식 · 새 학기 · 새 소식 · 새 학기 · </b></i>`, "흐르는 글자 전광판"],
["마이크로 인터랙션", "Microinteraction", "누르거나 켤 때의 작은 반응입니다.", "좋아요를 누르면 하트가 살짝 커졌다 돌아오는 마이크로 인터랙션을 넣어 줘.", `<svg viewBox="0 0 24 24" style="position:absolute;left:34%;top:22%;width:32%;${anim("heart 1.8s infinite")}"><path d="M12 21S3 15 3 8.5A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.5C21 15 12 21 12 21z" fill="#ff4b2b"/></svg>`, "작은 반응 피드백"],
],
"상태": [
["스켈레톤", "Skeleton", "내용이 오기 전에 자리를 미리 보여 주는 회색 틀입니다.", "목록을 불러오는 동안 스켈레톤 카드 세 개를 보여 줘.", [0, 1, 2].map(i => r(8, 10 + i * 29, 18, 22, "a", "background:linear-gradient(90deg,#e9c3ba 35%,#ffe9e4 50%,#e9c3ba 65%) 0/250% 100%;" + anim("shine 1.8s linear infinite")) + r(31, 12 + i * 29, 54, 7, "a", "background:linear-gradient(90deg,#e9c3ba 35%,#ffe9e4 50%,#e9c3ba 65%) 0/250% 100%;" + anim("shine 1.8s linear infinite")) + r(31, 23 + i * 29, 34, 6, "g")).join(""), "로딩 자리 표시 회색 상자"],
["빈 상태", "Empty state", "보여 줄 내용이 아직 없을 때의 화면입니다.", "등록된 일정이 없을 때는 빈 상태 화면에 안내 문구와 ‘일정 추가’ 버튼을 보여 줘.", r(12, 10, 76, 80, "", "border:.6cqw dashed #a79f92;border-radius:3cqw") + t(0, 28, 5.4, "아직 일정이 없습니다", "width:100%;text-align:center") + r(32, 54, 36, 18, "a", "border-radius:9cqw", "일정 추가"), "데이터 없음 텅 빈"],
["오류 상태", "Error state", "잘못되었을 때 무엇을 고칠지 알려 주는 화면입니다.", "이메일 형식이 틀리면 칸 테두리를 빨갛게 하고 바로 아래에 고치는 방법을 적어 줘.", t(12, 14, 5, "이메일") + r(12, 32, 76, 24, "w", "border:.9cqw solid #ff4b2b;justify-content:flex-start;padding-left:4cqw", "abc@") + t(12, 64, 4.6, "@ 뒤에 주소를 적어 주세요", "color:#d0301a"), "에러 경고 유효성 검사"],
["비활성", "Disabled", "아직 누를 수 없는 상태입니다.", "필수 항목을 다 채우기 전에는 제출 버튼을 비활성으로 두고 이유를 옆에 적어 줘.", r(24, 20, 52, 24, "g", "border-radius:9cqw;color:#a79f92", "제출") + r(24, 56, 52, 24, "a", "border-radius:9cqw", "제출"), "디세이블 회색 버튼 잠금"],
["포커스 링", "Focus ring", "키보드로 고른 요소를 두르는 선입니다. 지우면 안 됩니다.", "키보드로 이동할 때 버튼에 또렷한 포커스 링이 보이게 해 줘.", r(28, 34, 44, 32, "m", "border-radius:9cqw;outline:1cqw solid #ff4b2b;outline-offset:1.4cqw;" + anim("ring 2.4s steps(1) infinite"), "확인"), "테두리 키보드 접근성"],
],
"분위기": [
["미니멀", "Minimal", "꼭 필요한 것만 남기고 비운 스타일입니다.", "미니멀하게, 색은 두 가지, 글꼴은 하나만 쓰고 장식은 빼 줘.", r(0, 0, 100, 100, "w", "border-radius:0") + r(40, 38, 20, 3, "k") + r(44, 50, 12, 2) + r(48, 64, 4, 6.4, "a", "border-radius:50%"), "심플 깔끔 단순"],
["플랫", "Flat design", "그림자와 질감 없이 단색 면으로만 만든 스타일입니다.", "플랫 디자인으로 그림자와 그라데이션 없이 단색 면만 써 줘.", r(0, 0, 100, 100, "", "background:#a9dcff;border-radius:0") + r(12, 34, 36, 58, "a", "border-radius:50%") + r(44, 20, 42, 42, "", "background:#ffd84d;border-radius:0") + r(0, 80, 100, 20, "k", "border-radius:0"), "단색 평면"],
["에디토리얼", "Editorial", "잡지처럼 큰 글자와 과감한 여백을 쓰는 스타일입니다.", "에디토리얼 스타일로, 아주 큰 명조 제목과 여러 단의 본문을 잡지처럼 배치해 줘.", r(0, 0, 100, 100, "w", "border-radius:0") + t(6, 6, 19, "봄, 학교", "font-family:'Nanum Myeongjo',Batang,serif;letter-spacing:-.05em") + r(6, 48, 88, .8, "k") + ln(6, 56, 26, 5, "g") + ln(37, 56, 26, 5, "g") + r(68, 56, 26, 36, "a", "border-radius:0"), "잡지 매거진"],
["스위스 스타일", "Swiss style", "격자, 고딕 글자, 왼쪽 정렬을 엄격하게 지키는 스타일입니다.", "스위스 스타일로 굵은 고딕, 왼쪽 정렬, 빨강과 흑백만 써 줘.", r(0, 0, 100, 100, "a", "border-radius:0") + t(6, 4, 34, "12", "font-family:Helvetica,Arial,sans-serif;font-weight:900;letter-spacing:-.05em;color:#fff") + r(6, 66, 88, 1.2, "k") + ln(6, 74, 24, 2, "k") + ln(50, 74, 40, 2, "k"), "인터내셔널 타이포그래피 포스터"],
["네오 브루탈리즘", "Neo-brutalism", "굵은 검정 테두리와 딱딱한 그림자, 원색을 쓰는 스타일입니다.", "네오 브루탈리즘으로, 3px 검정 테두리와 번지지 않는 그림자, 노랑 배경을 써 줘.", r(0, 0, 100, 100, "", "background:#ffd84d;border-radius:0") + r(14, 16, 64, 34, "w", "border:1cqw solid #14120f;box-shadow:2cqw 2cqw 0 #14120f;border-radius:0;font-size:8cqw", "공지") + r(14, 64, 34, 20, "a", "border:1cqw solid #14120f;box-shadow:2cqw 2cqw 0 #14120f;border-radius:0", "보기"), "굵은 테두리 거친 원색"],
["뉴모피즘", "Neumorphism", "배경과 같은 색에서 볼록하게 솟은 듯한 스타일입니다.", "조절 단추만 뉴모피즘으로 만들고, 글자는 잘 보이게 진하게 해 줘.", r(0, 0, 100, 100, "", "background:#e6e1d9;border-radius:0") + r(14, 27, 30, 46, "", "background:#e6e1d9;border-radius:6cqw;box-shadow:1.6cqw 1.6cqw 3.4cqw #bdb6aa,-1.6cqw -1.6cqw 3.4cqw #fff") + r(56, 27, 30, 46, "", "background:#e6e1d9;border-radius:6cqw;box-shadow:inset 1.4cqw 1.4cqw 3cqw #bdb6aa,inset -1.4cqw -1.4cqw 3cqw #fff"), "볼록 부드러운 입체"],
["레트로", "Retro", "옛날 컴퓨터나 간판의 느낌을 살린 스타일입니다.", "1990년대 컴퓨터 창 같은 레트로 스타일로, 회색 창틀과 픽셀 글꼴을 써 줘.", r(0, 0, 100, 100, "", "background:#2a8c8c;border-radius:0") + r(16, 14, 68, 70, "", "background:#c9c5bd;border:.7cqw solid;border-color:#fff #555 #555 #fff;border-radius:0") + r(18, 17, 64, 13, "", "background:#1f3bff;border-radius:0;color:#fff;justify-content:flex-start;padding-left:2cqw;font:700 5cqw monospace", "school.exe") + r(36, 58, 28, 17, "", "background:#c9c5bd;border:.7cqw solid;border-color:#fff #555 #555 #fff;border-radius:0;font:700 5cqw monospace", "OK"), "복고 빈티지 픽셀"],
],
"작업할 때 쓰는 말": [
["반응형", "Responsive", "화면 크기에 따라 배치가 알아서 바뀌는 것입니다.", "반응형으로 만들고 휴대폰 390px, 태블릿 768px, PC 1280px에서 각각 확인해 줘.", r(8, 20, 54, 60, "w", "border:.6cqw solid #14120f") + [0, 1, 2].map(i => r(12 + i * 16, 30, 13, 38, "a")).join("") + r(70, 20, 22, 60, "w", "border:.6cqw solid #14120f") + [0, 1, 2].map(i => r(74, 27 + i * 16, 14, 13, "a")).join(""), "모바일 대응 화면 크기"],
["모바일 우선", "Mobile first", "작은 화면을 먼저 만들고 넓혀 가는 방식입니다.", "모바일 우선으로, 휴대폰 화면을 먼저 완성한 다음 PC로 넓혀 줘.", r(8, 16, 20, 68, "a", "border:.6cqw solid #14120f;border-radius:3cqw", "1") + t(31, 40, 7, "→") + r(40, 20, 52, 60, "w", "border:.6cqw solid #14120f", "2"), "휴대폰 먼저"],
["브레이크포인트", "Breakpoint", "배치가 바뀌는 화면 너비의 기준점입니다.", "브레이크포인트는 768px 하나로 하고, 그보다 좁으면 한 줄로 쌓아 줘.", r(6, 50, 88, 1.4, "m") + r(48, 18, 1.2, 66, "a") + t(52, 18, 5.4, "768px", "color:#d0301a") + r(12, 62, 26, 24, "m") + r(54, 62, 18, 24, "m") + r(75, 62, 18, 24, "m"), "미디어 쿼리 기준 너비"],
["와이어프레임", "Wireframe", "색 없이 자리만 잡은 뼈대 그림입니다.", "색은 빼고 와이어프레임부터 보여 줘. 배치를 확인한 다음 디자인하자.", r(8, 8, 84, 13, "", "border:.5cqw solid #14120f;border-radius:0") + r(8, 27, 50, 38, "", "border:.5cqw solid #ff4b2b;border-radius:0;background:linear-gradient(to top right,#0000 49.3%,#ff4b2b 49.3% 50.7%,#0000 50.7%),linear-gradient(to bottom right,#0000 49.3%,#ff4b2b 49.3% 50.7%,#0000 50.7%)") + ln(64, 29, 28, 5, "m") + [8, 37, 66].map(x => r(x, 71, 26, 21, "", "border:.5cqw solid #14120f;border-radius:0")).join(""), "뼈대 초안 밑그림"],
["디자인 토큰", "Design tokens", "색, 글자 크기, 간격에 이름을 붙여 한곳에서 관리하는 값입니다.", "색, 글자 크기, 간격을 CSS 변수로 된 디자인 토큰으로 먼저 정하고, 그 값만 써서 만들어 줘.", [["#ff4b2b", "--accent"], ["#14120f", "--ink"], ["#dcd7ce", "--line"]].map(([c, n], i) => r(10, 12 + i * 28, 14, 21, "", `background:${c}`) + t(30, 14 + i * 28, 6, n, "font-family:ui-monospace,Menlo,monospace;font-weight:500")).join(""), "변수 일관성 통일"],
["컴포넌트", "Component", "한 번 만들어 여러 곳에서 다시 쓰는 부품입니다.", "버튼과 카드는 컴포넌트로 따로 만들고 모든 화면에서 같은 것을 써 줘.", r(8, 34, 22, 32, "a", "border-radius:3cqw") + t(35, 38, 8, "→") + [0, 1, 2, 3].map(i => r(50 + i % 2 * 23, 14 + Math.floor(i / 2) * 38, 20, 32, "a", "border-radius:3cqw;opacity:.6")).join(""), "재사용 부품"],
["접근성", "Accessibility", "눈이나 손이 불편해도 쓸 수 있게 하는 것입니다.", "접근성을 지켜 줘. 버튼은 44px 이상, 이미지에는 대체 글, 키보드만으로도 모두 쓸 수 있게.", r(30, 22, 40, 44, "a", "border-radius:3cqw;font-size:7cqw", "확인") + r(30, 74, 40, 1.4, "k") + r(30, 71, .9, 7.5, "k") + r(69.1, 71, .9, 7.5, "k") + t(0, 80, 5, "44px 이상", "width:100%;text-align:center"), "a11y 장애 키보드 스크린리더"],
]
};

const SWAP = [
["세련되게 해 줘", "여백을 넓히고, 색은 흑백에 포인트 색 하나만, 제목은 굵고 크게 해서 위계를 뚜렷하게 해 줘."],
["답답해 보여", "섹션 사이 여백을 두 배로 늘리고, 카드 패딩은 24px, 본문 행간은 1.7로 해 줘."],
["너무 밋밋해", "히어로 배경을 포인트 색으로 꽉 채우고, 제목을 지금의 1.5배로 키우고, 기능 소개는 벤토 그리드로 바꿔 줘."],
["AI가 만든 티가 나", "보라색 그라데이션, 이모지 아이콘, 똑같은 카드 세 개 배치는 빼고, 이 주제에 어울리는 색과 실제 화면 그림을 써 줘."],
["휴대폰에서 깨져", "390px 너비에서 가로 스크롤이 생기지 않게 하고, 카드 그리드는 1열로, 메뉴는 햄버거 버튼으로 바꿔 줘."],
["좀 움직이면 좋겠어", "섹션이 화면에 들어올 때 20px 올라오며 나타나게 하고, 버튼 호버는 0.2초 트랜지션으로 해 줘."]
];

/* ── 화면 만들기 ── */
const all = [];
for (const [cat, list] of Object.entries(CATS)) for (const x of list) all.push({ cat, ko: x[0], en: x[1], mean: x[2], say: x[3], pic: x[4], key: [x[0], x[1], x[2], x[5], cat].join(" ").toLowerCase() });
all.forEach((x, i) => x.id = "t" + i);
const find = ko => all.find(x => x.ko === ko);
let cat = "";

$("tchips").innerHTML = ["전체", ...Object.keys(CATS)].map((c, i) => `<button data-c="${i ? c : ""}" aria-pressed="${!i}">${c}</button>`).join("");
$("tlist").innerHTML = Object.keys(CATS).map(c => `<section data-c="${c}"><h2>${c}</h2><div class="tg">${all.filter(x => x.cat === c).map(x => `<article id="${x.id}"><div class="d" aria-hidden="true">${x.pic}</div><div class="nm"><h3>${x.ko}</h3><span>${x.en}</span><p>${x.mean}</p></div><p class="say">${x.say}</p><div class="ab"><button data-copy="${x.id}">복사</button><button data-cart="term:${x.ko}" aria-pressed="false">스크랩</button></div></article>`).join("")}</div></section>`).join("");
$("swap").innerHTML = SWAP.map(([a, b], i) => `<div><s>${a}</s><p>${b}</p><button data-swap="${i}">복사</button></div>`).join("");

function filter() {
  const q = $("tq").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let n = 0;
  for (const x of all) {
    const ok = (!cat || x.cat === cat) && q.every(w => x.key.includes(w));
    $(x.id).hidden = !ok; n += ok;
  }
  for (const s of $("tlist").children) s.hidden = !s.querySelector("article:not([hidden])");
  $("tnone").hidden = n > 0;
  for (const b of $("tchips").children) b.setAttribute("aria-pressed", b.dataset.c === cat);
}

const copy = Cart.copy;
const item = x => ({ id: "term:" + x.ko, group: x.cat, label: x.ko, say: x.say });

$("v-terms").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.copy) copy(b, all.find(x => x.id === d.copy).say);
  else if (d.swap) copy(b, SWAP[d.swap][1]);
  else if (d.cart) Cart.toggle(item(find(d.cart.slice(5))));
  else if (d.c !== undefined) {
    cat = d.c; filter();
    b.scrollIntoView({ inline: "center", block: "nearest" });
    const top = $("tlist").getBoundingClientRect().top; if (top < 0) scrollBy(0, top - 70);
  }
  else if (d.go) {
    cat = ""; $("tq").value = ""; filter();
    const el = $(find(d.go).id);
    el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    document.querySelector("article.hit")?.classList.remove("hit"); el.classList.add("hit");
  }
  else if (b.id === "tall") copy(b, "# 웹 디자인 프롬프트 용어 사전\n" + Object.keys(CATS).map(c => `\n## ${c}\n` + all.filter(x => x.cat === c).map(x => `- **${x.ko}** (${x.en}): ${x.mean} 예) ${x.say}`).join("\n")).join("\n"));
});
$("tq").oninput = filter;
filter();
/* 예전에 담아 둔 용어를 새 담기로 옮깁니다 */
for (const ko of Cart.store("terms-picks") || []) { const x = find(ko); if (x && !Cart.has("term:" + ko)) Cart.toggle(item(x)); }
try { localStorage.removeItem("terms-picks"); } catch {}
Cart.refresh();
window.TERMS = all.length;
window.TermPic = ko => find(ko).pic;
FIND.push(...all.map(x => ({ m: "terms", id: x.id, n: x.ko, u: x.mean, k: x.key, go() {
  cat = ""; $("tq").value = ""; filter();
  const el = $(x.id); document.querySelector("article.hit")?.classList.remove("hit"); el.classList.add("hit"); el.scrollIntoView({ block: "center" });
} })));
}
