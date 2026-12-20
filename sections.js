/* 페이지 조립: 섹션을 쌓아 한 페이지를 만듭니다.
   섹션을 더하려면 SEC에 한 덩어리를 추가합니다. html의 e(태그, 이름, 기본 글, 속성)은 화면에서 바로 고칠 수 있는 글자입니다. */
{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ── 사진 자리 그림. 실제 사진으로 바꿔 쓰는 곳입니다 ── */
const ART = [
  `<rect width="400" height="300" fill="var(--line)"/><circle cx="300" cy="86" r="42" fill="var(--accent)"/><path d="M0 210Q90 120 190 190T400 150V300H0z" fill="var(--mute)" opacity=".45"/><path d="M0 250Q130 180 250 235T400 220V300H0z" fill="var(--mute)"/>`,
  `<rect width="400" height="300" fill="var(--line)"/><rect x="60" y="70" width="130" height="170" rx="14" fill="var(--accent)"/><circle cx="250" cy="170" r="72" fill="var(--mute)"/><rect x="0" y="240" width="400" height="60" fill="var(--ink)" opacity=".8"/>`,
  `<rect width="400" height="300" fill="var(--line)"/><path d="M200 250V110" stroke="var(--ink)" stroke-width="8"/><path d="M200 170Q120 170 110 90Q196 92 200 170zM200 140Q282 140 296 60Q206 62 200 140z" fill="var(--accent)"/><path d="M150 220H250L238 290H162z" fill="var(--mute)"/>`,
  `<rect width="400" height="300" fill="var(--line)"/><path d="M0 130Q50 90 100 130T200 130T300 130T400 130V300H0z" fill="var(--mute)" opacity=".5"/><path d="M0 190Q50 150 100 190T200 190T300 190T400 190V300H0z" fill="var(--mute)"/><path d="M150 150L210 150L195 176H165zM178 146V84L212 138z" fill="var(--accent)"/>`
];
const pic = (n, ratio = "4/3") => `<div class="pic" role="img" aria-label="사진 자리" style="aspect-ratio:${ratio}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[n]}</svg></div>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("\n    ");

/* ── 섹션 ── */
const SEC = {
nav1: ["메뉴", "로고 왼쪽, 메뉴 오른쪽", "내비게이션 바", e => `<header class="nav"><div class="wrap">
  ${e("strong", "brand", "하루정리", 'class="brand"')}
  <nav>${e("a", "m1", "소개", 'href="#about"')} ${e("a", "m2", "이용 방법", 'href="#how"')} ${e("a", "m3", "질문", 'href="#faq"')}</nav>
  ${e("a", "cta", "시작하기", 'class="btn sm" href="#contact"')}
</div></header>`, `.nav{border-bottom:1px solid var(--line)}.nav .wrap{display:flex;align-items:center;gap:8px 28px;padding-block:14px}.brand{font:var(--tw) 22px/1.2 var(--font-title);margin-right:auto}.nav nav{display:flex;gap:4px 22px}.nav nav a{color:var(--ink);text-decoration:none;padding-block:10px}
@container(max-width:620px){.nav .wrap{flex-wrap:wrap}.nav nav{order:3;width:100%;justify-content:space-between}}`],
nav2: ["메뉴", "가운데 로고", "내비게이션 바", e => `<header class="nav c"><div class="wrap">
  ${e("strong", "brand", "하루정리", 'class="brand"')}
  <nav>${e("a", "m1", "소개", 'href="#about"')} ${e("a", "m2", "이용 방법", 'href="#how"')} ${e("a", "m3", "질문", 'href="#faq"')}</nav>
</div></header>`, `.nav.c{border-bottom:1px solid var(--line)}.nav.c .wrap{display:grid;justify-items:center;gap:6px;padding-block:20px 10px}.nav.c .brand{font:var(--tw) 28px/1.2 var(--font-title);margin:0}.nav.c nav{display:flex;gap:26px;width:auto}.nav.c nav a{color:var(--ink);text-decoration:none;padding-block:10px}`],

hero1: ["첫 화면", "글과 사진 반반", "히어로", e => `<section class="hero1"><div class="wrap duo">
  <div>${e("h1", "title", "흩어진 일을 한 화면에서")}
  ${e("p", "lead", "오늘 해야 할 일과 기다리는 일을 나눠 보여 드립니다. 필요한 것만 골라 바로 시작하세요.", 'class="lead"')}
  <div class="btns">${e("a", "cta", "시작하기", 'class="btn" href="#contact"')} ${e("a", "cta2", "더 알아보기", 'class="btn ghost" href="#about"')}</div></div>
  ${pic(0)}
</div></section>`, ``],
hero2: ["첫 화면", "가운데 정렬", "히어로", e => `<section class="hero2"><div class="wrap">
  ${e("h1", "title", "흩어진 일을 한 화면에서")}
  ${e("p", "lead", "오늘 해야 할 일과 기다리는 일을 나눠 보여 드립니다. 필요한 것만 골라 바로 시작하세요.", 'class="lead"')}
  <div class="btns">${e("a", "cta", "시작하기", 'class="btn" href="#contact"')} ${e("a", "cta2", "더 알아보기", 'class="btn ghost" href="#about"')}</div>
  ${pic(3, "5/2")}
</div></section>`, `.hero2{text-align:center}.hero2 h1,.hero2 .lead{margin-inline:auto}.hero2 .btns{justify-content:center}.hero2 .pic{margin-top:clamp(32px,5cqi,60px);min-height:200px;width:100%}`],
hero3: ["첫 화면", "포인트 색으로 가득", "히어로", e => `<section class="hero3"><div class="wrap">
  ${e("h1", "title", "흩어진 일을 한 화면에서")}
  <div>${e("p", "lead", "오늘 해야 할 일과 기다리는 일을 나눠 보여 드립니다. 필요한 것만 골라 바로 시작하세요.", 'class="lead"')}
  <div class="btns">${e("a", "cta", "시작하기", 'class="btn" href="#contact"')}</div></div>
</div></section>`, `.hero3{background:var(--accent);color:var(--on);padding-block:clamp(64px,12cqi,150px) clamp(36px,5cqi,64px)}.hero3 h1{font-size:clamp(calc(var(--ts)*.85),9cqi,calc(var(--ts)*1.8));max-width:9em}.hero3 .wrap{display:grid;gap:clamp(28px,6cqi,72px)}.hero3 .lead{color:inherit;margin:0}.hero3 .btn{background:var(--on);color:var(--accent)}`],

feat1: ["소개", "카드 세 장", "기능 소개", e => `<section id="about"><div class="wrap">
  ${e("h2", "title", "일이 쉬워지는 세 가지")}
  <div class="grid">
    ${times(3, i => `<article class="card">${pic([1, 2, 0][i], "16/9")}<div>${e("h3", "h" + i, ["한눈에 보기", "미리 알림", "함께 쓰기"][i])}${e("p", "p" + i, ["오늘 할 일과 이번 주 일정을 한 화면에서 봅니다.", "마감 하루 전에 한 번만 조용히 알려 줍니다.", "맡은 사람과 진행 상황을 같이 확인합니다."][i])}</div></article>`)}
  </div>
</div></section>`, ``],
feat2: ["소개", "벤토 그리드", "기능 소개 벤토 그리드", e => `<section id="about"><div class="wrap">
  ${e("h2", "title", "일이 쉬워지는 세 가지")}
  <div class="bento">
    <article class="card a">${pic(0, "auto")}<div>${e("h3", "h0", "한눈에 보기")}${e("p", "p0", "오늘 할 일과 이번 주 일정을 한 화면에서 봅니다.")}</div></article>
    <article class="card b"><div>${e("h3", "h1", "미리 알림")}${e("p", "p1", "마감 하루 전에 한 번만 조용히 알려 줍니다.")}</div></article>
    <article class="card c"><div>${e("h3", "h2", "함께 쓰기")}${e("p", "p2", "맡은 사람과 진행 상황을 같이 확인합니다.")}</div></article>
  </div>
</div></section>`, `.bento{display:grid;grid-template-columns:3fr 2fr;gap:18px;margin-top:clamp(24px,4cqi,44px)}.bento .a{grid-row:span 2;display:grid;grid-template-rows:1fr auto}.bento .pic{min-height:240px;height:100%;border-radius:0}.bento .b{background:var(--accent);color:var(--on);border:0}.bento .b p{color:inherit}.bento .b,.bento .c{display:grid;align-content:end;min-height:200px}
@container(max-width:700px){.bento{grid-template-columns:1fr}.bento .b,.bento .c{min-height:150px}}`],
feat3: ["소개", "글과 사진 번갈아", "기능 소개", e => `<section id="about"><div class="wrap alt">
  ${times(2, i => `<div class="duo">${pic([2, 3][i])}<div>${e("h2", "h" + i, ["한눈에 보기", "함께 쓰기"][i])}${e("p", "p" + i, ["오늘 할 일과 이번 주 일정을 한 화면에서 봅니다. 여러 곳을 오가며 확인하지 않아도 됩니다.", "맡은 사람과 진행 상황을 같이 확인합니다. 따로 묻지 않아도 어디까지 왔는지 보입니다."][i], 'class="lead"')}</div></div>`)}
</div></section>`, `.alt{display:grid;gap:clamp(40px,7cqi,96px)}
@container(min-width:760px){.alt .duo:nth-child(even) .pic{order:2}}`],
step1: ["소개", "순서 안내", "이용 방법", e => `<section id="how" class="tint"><div class="wrap">
  ${e("h2", "title", "세 단계면 끝납니다")}
  <ol class="steps">
    ${times(3, i => `<li>${e("h3", "h" + i, ["가입하기", "일정 옮기기", "알림 켜기"][i])}${e("p", "p" + i, ["이메일 주소만 있으면 됩니다.", "쓰던 달력 파일을 그대로 올립니다.", "받고 싶은 시간을 고릅니다."][i])}</li>`)}
  </ol>
</div></section>`, `.steps{list-style:none;counter-reset:s;margin:clamp(24px,4cqi,44px) 0 0;padding:0;display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}.steps li{counter-increment:s;border-top:3px solid var(--ink);padding-top:14px}.steps li::before{content:counter(s);display:block;font:var(--tw) 56px/1.1 var(--font-title);color:var(--accent);margin-bottom:10px}`],

list1: ["내용", "소식 목록", "공지 목록", e => `<section id="news"><div class="wrap">
  ${e("h2", "title", "새 소식")}
  <ul class="news">
    ${times(4, i => `<li>${e("time", "d" + i, ["3월 12일", "3월 8일", "3월 2일", "2월 25일"][i])}${e("a", "t" + i, ["화면 글자 크기를 조절할 수 있습니다", "달력 파일 올리기가 빨라졌습니다", "봄맞이 점검 안내", "자주 묻는 질문을 새로 정리했습니다"][i], 'href="#"')}</li>`)}
  </ul>
</div></section>`, `.news{list-style:none;margin:clamp(20px,3cqi,36px) 0 0;padding:0}.news li{display:grid;grid-template-columns:7em minmax(0,1fr);gap:4px 16px;padding:18px 0;border-top:1px solid var(--line)}.news li:last-child{border-bottom:1px solid var(--line)}.news time{color:var(--mute)}.news a{color:inherit;font-weight:var(--bb);text-decoration:none}
@container(max-width:520px){.news li{grid-template-columns:1fr}}`],
plan1: ["내용", "시간표", "일정표", e => `<section id="plan"><div class="wrap duo top">
  <div>${e("h2", "title", "이날의 순서")}${e("p", "lead", "시간은 사정에 따라 조금 달라질 수 있습니다.", 'class="lead"')}</div>
  <ol class="plan">
    ${times(4, i => `<li>${e("time", "d" + i, ["10:00", "10:30", "13:00", "15:30"][i])}<div>${e("h3", "h" + i, ["문 열기", "여는 이야기", "함께 만들기", "마무리"][i])}${e("p", "p" + i, ["입구에서 이름표를 받습니다.", "오늘 할 일을 소개합니다.", "세 모둠으로 나누어 진행합니다.", "만든 것을 나누고 사진을 찍습니다."][i])}</div></li>`)}
  </ol>
</div></section>`, `.plan{list-style:none;margin:0;padding:0}.plan li{display:grid;grid-template-columns:4.6em minmax(0,1fr);gap:16px;padding:18px 0;border-top:1px solid var(--line)}.plan time{font:var(--tw) 20px/1.4 var(--font-title);color:var(--accent)}`],
gal1: ["내용", "사진첩", "사진첩 메이슨리", e => `<section id="photos"><div class="wrap">
  ${e("h2", "title", "요즘의 모습")}
  <div class="gal">
    ${times(6, i => pic([0, 2, 1, 3, 1, 2][i], ["4/3", "3/4", "1/1", "4/3", "3/4", "1/1"][i]))}
  </div>
</div></section>`, `.gal{columns:3 220px;column-gap:14px;margin-top:clamp(24px,4cqi,44px)}.gal .pic{break-inside:avoid;margin-bottom:14px}
@container(max-width:520px){.gal{columns:2 130px}}`],
stat1: ["내용", "큰 숫자", "숫자 강조", e => `<section class="tint"><div class="wrap">
  ${e("h2", "title", "숫자로 보는 지금")}
  <dl class="stat">
    ${times(3, i => `<div>${e("dd", "n" + i, ["000명", "00곳", "00년"][i])}${e("dt", "l" + i, ["함께하는 사람", "이용하는 곳", "이어 온 시간"][i])}</div>`)}
  </dl>
</div></section>`, `.stat{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));margin:clamp(20px,3cqi,36px) 0 0}.stat div{display:grid}.stat dd{margin:0;font:var(--tw) clamp(44px,8cqi,84px)/1.1 var(--font-title);letter-spacing:var(--tl)}.stat dt{order:2;color:var(--mute);margin-top:6px}`],
quote1: ["내용", "이용 후기", "후기 인용", e => `<section><div class="wrap">
  <figure class="quote">${e("blockquote", "title", "실제로 받은 후기를 허락을 받고 여기에 옮겨 적으세요.")}${e("figcaption", "lead", "쓴 사람의 이름이나 소속")}</figure>
</div></section>`, `.quote{margin:0;border-left:6px solid var(--accent);padding-left:clamp(18px,4cqi,44px)}.quote blockquote{margin:0;font:var(--tw) clamp(26px,4.5cqi,44px)/1.4 var(--font-title);letter-spacing:var(--tl);max-width:18em}.quote figcaption{margin-top:16px;color:var(--mute)}`],

price1: ["신청과 문의", "요금표", "가격표", e => `<section id="price"><div class="wrap">
  ${e("h2", "title", "요금")}
  <div class="grid price">
    ${times(3, i => `<article class="card"><div>${e("h3", "h" + i, ["개인", "모임", "단체"][i])}${e("strong", "n" + i, ["무료", "월 0,000원", "문의"][i])}<ul>${[0, 1, 2].map(j => e("li", "f" + i + j, [["일정 무제한", "기기 두 대", "기본 알림"], ["함께 쓰는 달력", "다섯 명까지", "파일 보관"], ["인원 제한 없음", "관리자 화면", "전화 지원"]][i][j])).join("")}</ul>${e("a", "b" + i, ["무료로 시작", "모임 만들기", "문의하기"][i], `class="btn${i === 1 ? "" : " ghost"}" href="#contact"`)}</div></article>`)}
  </div>
</div></section>`, `.price .card>div{display:grid;gap:10px;height:100%;grid-template-rows:auto auto 1fr auto}.price .card:nth-child(2){border:3px solid var(--accent)}.price strong{font:var(--tw) 32px/1.2 var(--font-title)}.price ul{margin:6px 0 14px;padding-left:1.2em;color:var(--mute)}.price .btn{justify-self:stretch}`],
faq1: ["신청과 문의", "자주 묻는 질문", "아코디언 FAQ", (e, ed) => `<section id="faq"><div class="wrap duo top">
  ${e("h2", "title", "자주 묻는 질문")}
  <div class="faq">
    ${times(4, i => `<details${ed || i === 0 ? " open" : ""}${ed ? "" : ' name="faq"'}><summary>${e("span", "h" + i, ["휴대폰에서도 쓸 수 있나요?", "쓰던 자료를 옮길 수 있나요?", "언제든 그만둘 수 있나요?", "도움이 필요하면 어디로 연락하나요?"][i])}</summary>${e("p", "p" + i, ["네. 앱을 따로 깔지 않아도 브라우저에서 바로 열립니다.", "달력 파일(.ics)을 그대로 올리면 됩니다.", "네. 설정에서 한 번에 끝낼 수 있고 자료는 내려받을 수 있습니다.", "아래 문의 양식에 남겨 주시면 답을 드립니다."][i])}</details>`)}
  </div>
</div></section>`, `.faq details{border-top:1px solid var(--line)}.faq details:last-child{border-bottom:1px solid var(--line)}.faq summary{cursor:pointer;display:flex;justify-content:space-between;gap:16px;padding:18px 0;font-weight:var(--bb);list-style:none}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";font-size:24px;line-height:1;color:var(--accent)}.faq details[open] summary::after{content:"−"}.faq p{padding-bottom:20px;color:var(--mute)}`],
form1: ["신청과 문의", "문의 양식", "문의 양식", (e, ed) => `<section id="contact" class="tint"><div class="wrap duo top">
  <div>${e("h2", "title", "편하게 물어보세요")}${e("p", "lead", "남겨 주신 순서대로 답을 드립니다.", 'class="lead"')}</div>
  ${ed ? "" : "<!-- action에 양식을 받을 주소를 넣어야 실제로 전송됩니다 -->\n  "}<form class="form" action="" method="post">
    <label>${e("span", "l0", "이름")}<input name="name" autocomplete="name" required></label>
    <label>${e("span", "l1", "이메일")}<input name="email" type="email" autocomplete="email" required></label>
    <label>${e("span", "l2", "내용")}<textarea name="message" rows="4" required></textarea></label>
    ${ed ? e("a", "cta", "보내기", 'class="btn"') : e("button", "cta", "보내기", 'class="btn"')}
  </form>
</div></section>`, `.form{display:grid;gap:16px}.form label{display:grid;gap:6px;font-weight:var(--bb)}.form input,.form textarea{font:inherit;font-weight:400;font-size:max(16px,1em);color:var(--ink);background:var(--bg);border:1px solid var(--mute);border-radius:10px;padding:12px 14px;width:100%}.form .btn{justify-self:start}`],
cta1: ["신청과 문의", "마지막 권유", "마무리 CTA", e => `<section class="cta"><div class="wrap">
  ${e("h2", "title", "오늘부터 가볍게 시작하세요")}
  ${e("a", "cta", "시작하기", 'class="btn" href="#contact"')}
</div></section>`, `.cta{background:var(--ink);color:var(--bg)}.cta .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}.cta .btn{background:var(--bg);color:var(--ink)}`],

foot1: ["맨 아래", "한 줄", "푸터", e => `<footer class="foot"><div class="wrap">
  ${e("span", "brand", "하루정리")} ${e("span", "addr", "문의 hello@example.com")}
</div></footer>`, `.foot{border-top:1px solid var(--line);color:var(--mute);padding-block:28px}.foot .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px}`],
foot2: ["맨 아래", "세 단", "푸터", e => `<footer class="foot2 tint"><div class="wrap">
  <div>${e("strong", "brand", "하루정리", 'class="brand"')}${e("p", "lead", "흩어진 일을 한 화면에서 정리합니다.")}</div>
  <nav aria-label="바로가기">${e("a", "m1", "소개", 'href="#about"')}${e("a", "m2", "이용 방법", 'href="#how"')}${e("a", "m3", "질문", 'href="#faq"')}</nav>
  <div>${e("p", "addr", "문의 hello@example.com")}${e("p", "addr2", "개인정보 처리방침")}</div>
</div></footer>`, `.foot2{padding-block:clamp(36px,5cqi,60px)}.foot2 .wrap{display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}.foot2 .brand{display:block;font:var(--tw) 22px/1.2 var(--font-title);margin-bottom:8px}.foot2 nav{display:grid;justify-items:start}.foot2 a{color:inherit;text-decoration:none;padding-block:6px}.foot2 p{color:var(--mute)}`]
};

/* ── 시작 묶음 ── */
const EVENT = { brand: "마을 책잔치", m1: "소개", m2: "순서", m3: "질문" }, SHOP = { brand: "오후의 흙", m1: "공방 소개", m2: "소식", m3: "문의" };
const SETS = [
["서비스 소개", [["nav1"], ["hero2"], ["feat2"], ["step1"], ["price1"], ["faq1"], ["form1"], ["foot2"]]],
["행사 안내", [["nav1", { ...EVENT, cta: "신청하기" }], ["hero1", { title: "토요일, 책 들고 마당으로", lead: "읽던 책 한 권만 들고 오세요. 바꿔 읽고, 함께 만들고, 이야기를 나눕니다.", cta: "신청하기", cta2: "순서 보기" }], ["plan1"],
  ["feat1", { title: "이런 자리가 있습니다", h0: "책 바꾸기", p0: "다 읽은 책을 가져오면 한 권을 골라 갈 수 있습니다.", h1: "책갈피 만들기", p1: "말린 잎과 종이로 나만의 책갈피를 만듭니다.", h2: "소리 내어 읽기", p2: "좋아하는 한 쪽을 돌아가며 읽습니다." }],
  ["faq1", { h0: "아이와 함께 가도 되나요?", p0: "네. 보호자와 함께라면 나이 제한이 없습니다.", h1: "비가 오면 어떻게 하나요?", p1: "같은 시간에 실내로 옮겨 진행합니다.", h2: "준비물이 있나요?", p2: "바꿔 읽을 책 한 권이면 됩니다.", h3: "주차할 수 있나요?", p3: "자리가 적으니 걸어오시거나 대중교통을 이용해 주세요." }], ["form1", { title: "자리를 맡아 두세요", lead: "이름과 함께 오는 사람 수를 적어 주세요.", cta: "신청하기" }], ["foot1", EVENT]]],
["가게·공방", [["nav2", SHOP], ["hero3", { title: "손으로 빚는 오후", lead: "처음이어도 괜찮습니다. 두 시간이면 내 손으로 만든 그릇 하나가 생깁니다.", cta: "수업 예약" }], ["feat3", { h0: "처음 하는 물레", p0: "기본자세부터 천천히 알려 드립니다. 앞치마와 도구는 모두 준비되어 있습니다.", h1: "구워서 보내 드립니다", p1: "말리고 굽는 데 시간이 걸립니다. 다 되면 연락을 드리고 포장해 둡니다." }], ["gal1", { title: "공방의 하루" }],
  ["form1", { title: "수업을 예약하세요", lead: "원하는 날짜와 인원을 적어 주시면 확인해서 답을 드립니다.", cta: "예약 문의" }], ["foot1", SHOP]]]
];

/* ── 만들기 ── */
const maker = (t, edit) => (tag, key, def, attr = "") => `<${tag}${attr ? " " + attr : ""}${edit ? ` data-e="${key}" contenteditable="plaintext-only" spellcheck="false"` : ""}>${esc(t[key] ?? def)}</${tag}>`;
const render = (x, edit) => SEC[x.s][3](maker(x.t, edit), edit);

function baseCss() {
  const f = currentFonts();
  return `.page{container-type:inline-size;background:var(--bg);color:var(--ink);font:${f.body.w} ${f.body.size}px/${f.body.lh} var(--font-body);word-break:keep-all;overflow-wrap:anywhere;
  --font-title:${f.title.fam};--font-body:${f.body.fam};--tw:${f.title.w};--tl:${f.title.ls}em;--ts:${f.title.size}px;--bb:${f.body.one ? 400 : 700}}
.page *,.page *::before,.page *::after{box-sizing:border-box}
.page :is(h1,h2,h3,p){margin:0}
.page h1,.page h2{font:var(--tw) var(--ts)/${f.title.lh} var(--font-title);letter-spacing:var(--tl);text-wrap:balance}
.page h1{font-size:clamp(${f.title.small}px,6cqi,calc(var(--ts)*1.25));max-width:14em}
.page h2{font-size:clamp(${Math.round(f.title.small * .85)}px,4.5cqi,calc(var(--ts)*.85))}
.page h3{font:${f.body.one ? "var(--tw) 22px/1.35 var(--font-title)" : "700 20px/1.4 var(--font-body)"}}
.page section{padding-block:clamp(48px,8cqi,104px)}
.wrap{max-width:1120px;margin-inline:auto;padding-inline:20px}
.lead{max-width:34em;margin-top:18px!important;color:var(--mute)}
.duo{display:grid;gap:32px clamp(32px,6cqi,80px);align-items:center;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr))}
.duo.top{align-items:start}
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));margin-top:clamp(24px,4cqi,44px)}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden}
.card>div:last-child{padding:22px}
.card p{margin-top:6px;color:var(--mute)}
.tint{background:var(--card)}
.pic{border-radius:18px;overflow:hidden;position:relative}
.pic svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.card .pic{border-radius:0}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.btn{display:inline-grid;place-items:center;min-height:50px;padding:0 24px;border:0;border-radius:99px;background:var(--accent);color:var(--on);font:var(--bb) 16px/1.2 var(--font-body);text-decoration:none;cursor:pointer}
.btn.ghost{background:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line)}
.btn.sm{min-height:44px;padding:0 18px}
.page :focus-visible{outline:3px solid var(--accent);outline-offset:3px}`;
}
const cssOf = list => baseCss() + "\n" + [...new Set(list.map(x => x.s))].map(s => SEC[s][4]).filter(Boolean).join("\n");
const varsOf = p => Object.entries(p).map(([k, v]) => `--${k}:${v}`).join(";");

/* ── 상태 ── */
let uid = 0, list = [], wide = innerWidth >= 700, dark = false, hist = [];
const add = (s, t = {}) => ({ id: "s" + uid++, s, t: { ...t } });
const snap = () => JSON.stringify(list.map(({ s, t }) => ({ s, t })));
const load = j => { list = JSON.parse(j).filter(x => SEC[x.s]).map(x => add(x.s, x.t)); };
function keep() { hist.push(snap()); if (hist.length > 60) hist.shift(); }
const save = () => Cart.store("page", { list: JSON.parse(snap()), wide, dark });

const root = $("pv").attachShadow({ mode: "open" });
function paint(go) {
  const c = currentColors();
  root.innerHTML = `<style>:host{${varsOf(c.pal[dark ? "dark" : "light"])};display:block}${cssOf(list)}
[data-e]:hover{outline:2px dashed var(--accent);outline-offset:4px}[data-e]:focus{outline:3px solid var(--accent);outline-offset:4px}[data-e]:empty{min-width:2em;min-height:1em;display:inline-block}</style><div class="page">${list.map(x => `<div data-id="${x.id}">${render(x, true)}</div>`).join("")}</div>`;
  for (const b of root.querySelectorAll("[data-e]")) if (b.contentEditable !== "plaintext-only") b.contentEditable = "true";
  for (const b of root.querySelectorAll("input,textarea")) { b.tabIndex = -1; b.readOnly = true; }
  fit(); side();
  if (go) jump(go);
}
function fit() {
  const w = wide ? 1200 : 390, z = Math.min(1, $("pw").clientWidth / w);
  $("pv").style.cssText = `width:${w}px;zoom:${z};margin-inline:auto`;
}
function jump(id) {
  const el = root.querySelector(`[data-id="${id}"]`);
  if (el) $("pw").scrollTo({ top: $("pw").scrollTop + el.getBoundingClientRect().top - $("pw").getBoundingClientRect().top, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
}
const same = s => Object.keys(SEC).filter(k => SEC[k][0] === SEC[s][0]);
function side() {
  $("stack").innerHTML = list.map((x, i) => `<li><button class="go" data-go-id="${x.id}"><b>${SEC[x.s][1]}</b>${SEC[x.s][0]}</button><span><button data-alt="${i}" title="다른 모양으로" aria-label="${SEC[x.s][1]} 다른 모양으로"${same(x.s).length < 2 ? " disabled" : ""}>⟳</button><button data-up="${i}" aria-label="${SEC[x.s][1]} 위로"${i ? "" : " disabled"}>↑</button><button data-down="${i}" aria-label="${SEC[x.s][1]} 아래로"${i < list.length - 1 ? "" : " disabled"}>↓</button><button data-del="${i}" aria-label="${SEC[x.s][1]} 빼기">×</button></span></li>`).join("") || "<li><p>아직 섹션이 없습니다. 아래에서 골라 담으세요.</p></li>";
  $("pundo").disabled = !hist.length;
  for (const b of $("pbar").querySelectorAll("[data-w]")) b.setAttribute("aria-pressed", (b.dataset.w === "1") === wide);
  for (const b of $("pbar").querySelectorAll("[data-d]")) b.setAttribute("aria-pressed", (b.dataset.d === "1") === dark);
  $("pwarn").hidden = list.some(x => x.s === "form1") || !list.some(x => /#contact/.test(SEC[x.s][3].toString()));
  $("puse").textContent = `글꼴 ${currentFonts().name} · 색 ${currentColors().name}`;
}

/* 같은 이름표가 겹치거나 갈 곳이 없는 링크를 정리합니다 */
function links(body) {
  const seen = {};
  body = body.replace(/ id="([a-z]+)"/g, (_, id) => ` id="${id}${(seen[id] = (seen[id] || 0) + 1) > 1 ? "-" + seen[id] : ""}"`);
  const used = new Set([...body.matchAll(/href="#([a-z]+)"/g)].map(m => m[1]).filter(id => seen[id]));
  const swap = {};
  return body.replace(/href="#([a-z]+)"/g, (all, id) => {
    if (seen[id] || id === "contact") return seen[id] ? all : 'href="#"';
    swap[id] ||= Object.keys(seen).find(k => !used.has(k) && !Object.values(swap).includes(k)) || (seen.contact ? "contact" : "");
    return `href="#${swap[id]}"`;
  });
}
function html() {
  const c = currentColors(), f = currentFonts(), get = k => list.map(x => x.t[k] ?? (SEC[x.s][3]((_, key, d) => key === k ? "\u0001" + d + "\u0002" : "").match(/\u0001(.*?)\u0002/) || [])[1]).find(Boolean);
  const body = list.map(x => `<!-- ${SEC[x.s][0]}: ${SEC[x.s][1]} -->\n` + render(x, false)).join("\n\n");
  const page = links(body);
  const root = p => Object.entries(p).map(([k, v]) => `--${k}:${v}`).join(";");
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(get("brand") || get("title") || "새 페이지")}</title>
<meta name="description" content="${esc(get("lead") || "")}">
${f.urls.map(u => `<link rel="stylesheet" href="${u.replace(/&/g, "&amp;")}">`).join("\n")}
<style>
:root{color-scheme:light dark;${root(c.pal.light)}}
@media (prefers-color-scheme:dark){:root{${root(c.pal.dark)}}}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--bg)}
${cssOf(list)}
</style>
</head>
<body>
<div class="page">

${page}

</div>
</body>
</html>
`;
}
function say() {
  const rows = list.map((x, i) => {
    const first = [];
    SEC[x.s][3]((_, k, d) => { const v = x.t[k] ?? d; if (["brand", "title", "h0", "lead", "cta"].includes(k) && first.length < 3 && v) first.push(`‘${v}’`); return ""; });
    return `${i + 1}) ${SEC[x.s][2]}(${SEC[x.s][1]})${first.length ? ": " + first.join(", ") : ""}`;
  });
  return `한 페이지를 위에서부터 이 순서로 구성해 줘. ${rows.join(" / ")}. 휴대폰 너비 390px에서는 모두 한 줄로 쌓이게 해 줘.`;
}
const item = () => ({ id: "page", group: "페이지 구성", label: "페이지 구성", say: say(), solo: true });

function changed(go) { paint(go); save(); Cart.update(item()); }

/* ── 조작 ── */
root.addEventListener("click", e => { if (e.target.closest("a,button,summary,label")) e.preventDefault(); });
root.addEventListener("keyup", e => { if (e.key === " " && e.target.closest("summary")) e.preventDefault(); });
root.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset?.e && !e.isComposing) { e.preventDefault(); e.target.blur(); } });
root.addEventListener("submit", e => e.preventDefault());
let before = null, timer = 0;
root.addEventListener("focusin", e => { if (e.target.dataset?.e) before = snap(); });
root.addEventListener("input", e => {
  const k = e.target.dataset?.e, x = list.find(y => y.id === e.target.closest("[data-id]")?.dataset.id);
  if (!k || !x) return;
  if (before) { hist.push(before); before = null; $("pundo").disabled = false; }
  x.t[k] = e.target.textContent;
  clearTimeout(timer); timer = setTimeout(() => { save(); Cart.update(item()); }, 400);
});
$("stack").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.goId) return jump(d.goId);
  keep();
  let go;
  if (d.alt) { const x = list[d.alt], all = same(x.s); x.s = all[(all.indexOf(x.s) + 1) % all.length]; go = x.id; }
  if (d.up) { const i = +d.up; [list[i - 1], list[i]] = [list[i], list[i - 1]]; go = list[i - 1].id; }
  if (d.down) { const i = +d.down; [list[i + 1], list[i]] = [list[i], list[i + 1]]; go = list[i + 1].id; }
  if (d.del) list.splice(+d.del, 1);
  changed(go);
  const f = d.up ? `[data-up="${d.up - 1}"]` : d.down ? `[data-down="${+d.down + 1}"]` : d.alt ? `[data-alt="${d.alt}"]` : null;
  if (f) $("stack").querySelector(f)?.focus({ preventScroll: true });
};
$("pundo").onclick = () => { if (hist.length) { load(hist.pop()); changed(); } };
$("pbar").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.w) { wide = b.dataset.w === "1"; fit(); side(); save(); }
  if (b.dataset.d) { dark = b.dataset.d === "1"; paint(); save(); }
};
$("psets").innerHTML = SETS.map(([n], i) => `<button data-set="${i}">${n}</button>`).join("");
$("psets").onclick = e => { const b = e.target.closest("button"); if (!b) return; keep(); list = SETS[b.dataset.set][1].map(([s, t]) => add(s, t)); $("pw").scrollTop = 0; changed(); };

$("pal").innerHTML = [...new Set(Object.values(SEC).map(s => s[0]))].map(g => `<section><h3>${g}</h3><div>${Object.keys(SEC).filter(k => SEC[k][0] === g).map(k => `<article><div class="th" data-th="${k}" inert></div><p>${SEC[k][1]}</p><button data-add="${k}">추가</button></article>`).join("")}</div></section>`).join("");
$("pal").onclick = e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  keep();
  const s = b.dataset.add, x = add(s, sharedText()), g = SEC[s][0], last = list[list.length - 1];
  if (g === "메뉴") list.unshift(x);
  else if (g !== "맨 아래" && last && SEC[last.s][0] === "맨 아래") list.splice(-1, 0, x);
  else list.push(x);
  changed(x.id);
  const old = b.dataset.l ??= b.textContent; b.textContent = "추가했습니다"; setTimeout(() => b.textContent = old, 1200);
};
const sharedText = () => { const t = {}; for (const x of list) if (x.t.brand) t.brand = x.t.brand; return t; };
function thumbs() {
  const c = currentColors();
  for (const th of document.querySelectorAll("[data-th]")) {
    const k = th.dataset.th, r = th.shadowRoot || th.attachShadow({ mode: "open" }), z = th.clientWidth / 1000;
    r.innerHTML = `<style>:host{${varsOf(c.pal.light)}}.z{width:1000px;zoom:${z || .2}}${cssOf([{ s: k }])}</style><div class="z"><div class="page">${render({ s: k, t: {} }, false)}</div></div>`;
  }
}
$("phtml").onclick = e => Cart.copy(e.currentTarget, html());
$("psay").onclick = e => Cart.copy(e.currentTarget, say());

const was = Cart.store("page");
if (was?.list?.length) { load(JSON.stringify(was.list)); wide = !!was.wide; dark = !!was.dark; }
if (!list.length) list = SETS[1][1].map(([s, t]) => add(s, t));
Cart.bind($("ppick"), item);
const ro = new ResizeObserver(() => { if ($("pw").clientWidth) fit(); });
ro.observe($("pw"));
window.drawPage = () => { paint(); thumbs(); Cart.update(item()); };
FIND.push(...Object.entries(SEC).map(([id, x]) => ({ m: "page", id, n: `${x[0]}: ${x[1]}`, u: "페이지에 넣을 수 있는 구역", k: x[2] })));
window.PageTest = { SEC, html, say, get list() { return list; } };
}
