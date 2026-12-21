/* 배경 효과 */
{
/* 배경마다 어울리는 제목과 한 줄 */
const TITLE = {
  flow: ["천천히, 그러나 분명하게", "오늘의 색이 다음 장면으로"], aurora: ["북쪽 하늘의 밤", "빛이 춤추는 시간"],
  blob: ["말랑말랑 연구소", "정해진 모양은 없어요"], mesh: ["색이 번지는 오후", "작은 화방의 첫 전시"],
  stripe: ["단 3일 반짝 세일", "놓치면 내년에"], ray: ["합격을 축하합니다", "오늘의 주인공은 당신"],
  wave: ["여름은 바다부터", "파도 소리 들리는 방"], dots: ["메모는 가볍게", "생각나는 대로 점 하나"],
  grid: ["방과 후 코딩 교실", "한 칸씩 쌓아 올리기"], floor: ["GAME START", "동전을 넣고 시작하세요"],
  topo: ["지도에 없는 길", "주말 능선 걷기"], paper: ["그리운 당신에게", "천천히 눌러쓴 편지"],
  shape: ["모양 친구 놀이터", "세모 네모 동그라미"], star: ["별 헤는 밤", "불을 끄면 더 잘 보여요"],
  meteor: ["소원을 말해 봐", "떨어지기 전에 얼른"], snow: ["첫눈 오는 날", "따뜻한 코코아 한 잔"],
  rain: ["비 오는 날의 서재", "빗소리를 배경 삼아"], petal: ["꽃길만 걷자", "새 학기의 첫걸음"],
  cloud: ["구름 따라 떠나기", "가벼운 배낭 하나면"], bubble: ["톡 쏘는 여름 한 잔", "얼음 가득 레몬 소다"],
  fire: ["반딧불이 숲의 밤", "숨죽이고 걸어 보세요"], light: ["어둠 속의 전시", "비추는 만큼 보입니다"],
  net: ["사람과 사람을 잇다", "점 하나에서 시작된 연결"], dotwave: ["손끝에 반응하는 화면", "가까이 갈수록 커집니다"],
  tile: ["톡, 눌러 보세요", "색이 물결처럼 번집니다"], depth: ["한 걸음 더 깊이", "움직이면 겹이 살아납니다"],
  trail: ["발자국을 남겨요", "지나간 자리마다 색"],
  dither: ["밤에도 지켜보는 눈", "점 하나로 그린 도시"], cells: ["0과 1의 정원", "켜지고 꺼지며 자라는 무늬"],
  vortex: ["한 문장의 소용돌이", "가운데로 빨려 듭니다"]
};
const T = id => `<div class="tx"><h2>${TITLE[id][0]}</h2><p>${TITLE[id][1]}</p></div>`;
const TC = `.bg{position:relative;overflow:hidden;isolation:isolate;min-height:var(--vh,100vh);display:grid;place-items:center;background:var(--bg);color:var(--ink)}.tx{position:relative;z-index:2;text-align:center;padding:1em}.tx h2{margin:0;text-wrap:balance;word-break:keep-all;font-size:clamp(1.5em,6vw,3.4em);line-height:1.2;font-weight:900}.tx p{margin:.5em 0 0}`;
const g = (id, n, u, p, css, inner = "", j) => ({ id, n, u, p, h: `<section class="bg ${id}">${inner}\n  ${T(id)}\n</section>`, c: TC + css, j });
/* 캔버스로 그리는 배경의 공통 준비: 크기 맞추기, 보일 때만 그리기 */
const cv = (id, n, u, p, css, j) => g(id, n, u, p, `canvas{position:absolute;inset:0;width:100%;height:100%}` + css, `\n  <canvas aria-hidden="true"></canvas>`, j);

Catalog.add("backdrop", { group: "배경 효과", wrap: "fx-full", hint: "움직여 보거나 눌러 보세요",
fams: [
{ n: "색이 흐르는 배경", d: "첫 화면을 부드럽게 채웁니다.", ...PAL.white, bg: "#ffffff", items: [
  g("flow", "천천히 흐르는 색", "첫 화면", "두세 가지 색이 천천히 섞이며 흐르는 배경을 만들어 줘.", `.flow{color:#14120f;background:linear-gradient(120deg,#a9dcff,#ffc2d9,#ffd84d,#a9dcff) 0/300% 300%;animation:fw 14s ease-in-out infinite alternate}@keyframes fw{to{background-position:100% 100%}}`),
  g("aurora", "오로라", "밤 분위기", "어두운 하늘에 오로라처럼 빛 띠가 일렁이는 배경을 만들어 줘.", `.aurora{background:#0b1026;color:#fff}.aurora i{position:absolute;width:70%;height:60%;border-radius:50%;filter:blur(50px);opacity:.75;mix-blend-mode:screen;animation:au 9s ease-in-out infinite alternate}.aurora i:nth-child(1){background:#12b886;left:-10%;top:-12%}.aurora i:nth-child(2){background:#3b5bff;right:-12%;top:4%;animation-duration:12s}.aurora i:nth-child(3){background:#b4237a;left:20%;bottom:-28%;animation-duration:15s}@keyframes au{to{transform:translate(22%,14%) scale(1.25) rotate(25deg)}}`, "<i></i><i></i><i></i>"),
  g("blob", "몽글몽글 덩어리", "부드러운 화면", "물방울 같은 덩어리가 모양을 바꾸며 떠다니는 배경을 만들어 줘.", `.blob i{position:absolute;width:46%;aspect-ratio:1;animation:bb 9s ease-in-out infinite alternate}.blob i:nth-child(1){background:#ffd84d;left:-8%;top:-18%}.blob i:nth-child(2){background:#a9dcff;right:-10%;top:18%;animation-duration:12s}.blob i:nth-child(3){background:#ffc2d9;left:22%;bottom:-34%;animation-duration:14s}@keyframes bb{0%{border-radius:42% 58% 63% 37%/45% 40% 60% 55%}50%{border-radius:60% 40% 35% 65%/58% 62% 38% 42%}100%{border-radius:38% 62% 55% 45%/62% 38% 62% 38%;transform:translate(14%,10%) rotate(40deg)}}`, "<i></i><i></i><i></i>"),
  g("mesh", "물감 번지기", "브랜드 소개", "여러 색 물감이 부드럽게 번진 듯한 배경을 만들고 아주 천천히 움직이게 해 줘.", `.mesh{color:#14120f;background:radial-gradient(60% 70% at var(--x,20%) 20%,#ffc2d9,transparent 70%),radial-gradient(60% 70% at 85% var(--y,25%),#a9dcff,transparent 70%),radial-gradient(70% 70% at 60% 95%,#ffe88f,transparent 70%),#fff;animation:ms 11s ease-in-out infinite alternate}@property --x{syntax:"<percentage>";inherits:false;initial-value:20%}@property --y{syntax:"<percentage>";inherits:false;initial-value:25%}@keyframes ms{to{--x:65%;--y:80%}}`),
  g("stripe", "흐르는 사선 줄", "행사, 세일", "굵은 사선 줄무늬가 옆으로 천천히 흐르는 배경을 만들어 줘.", `.stripe{color:#14120f}.stripe::before{content:"";position:absolute;inset:0 -80px;background:repeating-linear-gradient(45deg,#ffd84d 0 28.28px,#ffe88f 28.28px 56.57px);animation:sr 3s linear infinite}@keyframes sr{to{transform:translateX(80px)}}`),
  g("ray", "퍼지는 햇살", "축하, 발표", "가운데에서 햇살이 퍼지며 천천히 도는 배경을 만들어 줘.", `.ray{background:#ffd84d;color:#14120f}.ray::before{content:"";position:absolute;width:220%;aspect-ratio:1;background:repeating-conic-gradient(#ffe88f 0 10deg,transparent 0 20deg);border-radius:50%;animation:ry 50s linear infinite}@keyframes ry{to{transform:rotate(1turn)}}`),
  g("wave", "물결 겹치기", "바다, 여름", "화면 아래에 물결 세 겹이 서로 다른 빠르기로 흐르게 해 줘.", `.wave{background:#a9dcff;color:#14120f}.wave svg{position:absolute;left:0;bottom:-1px;width:200%;height:42%;animation:wv 9s linear infinite}.wave svg:nth-child(1){height:52%;animation-duration:15s;opacity:.5}.wave svg:nth-child(2){height:46%;animation-duration:11s;animation-direction:reverse;opacity:.6}@keyframes wv{to{transform:translateX(-50%)}}.tx{transform:translateY(-18%)}`, Array.from({ length: 3 }, (_, i) => `<svg viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true"><path fill="${["#5a70ff", "#3b5bff", "#1f3bff"][i]}" d="M0 40Q50 10 100 40T200 40T300 40T400 40T500 40T600 40T700 40T800 40V100H0z"/></svg>`).join(""))
]},
{ n: "무늬", d: "은은하게 깔아 빈 느낌을 없앱니다.", ...PAL.sky, items: [
  g("dots", "점무늬", "어디에나", "작은 점이 고르게 찍힌 배경을 만들고 가장자리는 흐려지게 해 줘.", `.dots::before{content:"";position:absolute;inset:0;background:radial-gradient(var(--ink) 1.6px,transparent 2px) 0/22px 22px;opacity:.35;-webkit-mask:radial-gradient(closest-side,#000,transparent);mask:radial-gradient(closest-side,#000,transparent)}`),
  g("grid", "움직이는 모눈", "기술, 공부", "모눈종이 같은 줄이 대각선으로 천천히 움직이는 배경을 만들어 줘.", `.grid::before{content:"";position:absolute;inset:-40px;background:linear-gradient(var(--ink) 1.5px,transparent 0) 0/40px 40px,linear-gradient(90deg,var(--ink) 1.5px,transparent 0) 0/40px 40px;opacity:.18;animation:gd 4s linear infinite}@keyframes gd{to{transform:translate(40px,40px)}}`),
  g("floor", "끝없는 바닥", "게임, 옛날 느낌", "원근감 있는 모눈 바닥이 앞으로 끝없이 다가오는 배경을 만들어 줘.", `.floor{background:linear-gradient(#141a4a 50%,#0b0f30 50%);color:#fff;perspective:220px}.floor::before{content:"";position:absolute;left:-60%;right:-60%;top:50%;height:120%;transform-origin:50% 0;transform:rotateX(68deg);background:linear-gradient(#ff8fab 2px,transparent 0) 0/50px 50px,linear-gradient(90deg,#ff8fab 2px,transparent 0) 0/50px 50px;animation:fr 1.6s linear infinite}@keyframes fr{to{background-position:0 50px,0 50px}}.tx{align-self:start;padding-top:10%}`),
  g("topo", "등고선", "여행, 지도", "지도의 등고선 같은 곡선이 겹겹이 있는 배경을 만들어 줘.", `.topo i{position:absolute;inset:-60%;background:repeating-radial-gradient(ellipse 70% 50% at 32% 42%,transparent 0 22px,var(--ink) 22px 23.5px);opacity:.2;animation:tp 24s ease-in-out infinite alternate}.topo i+i{background:repeating-radial-gradient(ellipse 60% 80% at 72% 64%,transparent 0 26px,var(--ink) 26px 27.5px);animation-direction:alternate-reverse}@keyframes tp{to{transform:rotate(14deg) scale(1.15)}}`, "<i></i><i></i>"),
  g("paper", "종이 질감", "편지, 전시", "종이처럼 자잘한 알갱이가 보이는 질감을 배경에 얹어 줘.", `.paper::before{content:"";position:absolute;inset:0;opacity:.28;mix-blend-mode:multiply;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")}`),
  g("shape", "떠다니는 도형", "어린이, 행사", "동그라미, 네모, 세모가 화면 여기저기에서 천천히 떠다니게 해 줘.", `.shape i{position:absolute;width:var(--s);aspect-ratio:1;left:var(--x);top:var(--y);background:var(--c);animation:sh var(--t) ease-in-out infinite alternate}@keyframes sh{to{transform:translate(16px,-34px) rotate(120deg)}}`, [["8%", "16%", "54px", "#ff4b2b", "50%", 5], ["80%", "12%", "62px", "#ffd84d", "12px", 7], ["16%", "70%", "66px", "#1f3bff", "tri", 6], ["74%", "68%", "48px", "#ffc2d9", "50%", 8], ["48%", "8%", "34px", "#14120f", "8px", 6], ["90%", "46%", "36px", "#ff4b2b", "tri", 5]].map(([x, y, s, c, r, t]) => `<i style="--x:${x};--y:${y};--s:${s};--c:${c};--t:${t}s;${r === "tri" ? "clip-path:polygon(50% 0,100% 100%,0 100%)" : "border-radius:" + r}"></i>`).join(""))
]},
{ n: "하늘과 날씨", d: "계절이나 이야기가 있는 화면에 어울립니다.", ...PAL.ink, items: [
  cv("star", "반짝이는 별", "밤하늘", "밤하늘에 크고 작은 별이 제각각 반짝이는 배경을 만들어 줘.", `.star{background:linear-gradient(#0b1026,#2c357f);color:#fff}`, root => {
    const c = root.querySelector("canvas"), x = c.getContext("2d");
    let w, h, on = true, dots = [];
    const size = () => { const d = Math.min(2, devicePixelRatio); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); dots = Array.from({ length: w * h / 3500 }, () => [Math.random() * w, Math.random() * h, Math.random() * 1.7 + .4, Math.random() * 6, Math.random() * 2 + 1]); };
    new ResizeObserver(() => { size(); draw(0); }).observe(c);
    new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c);
    const draw = t => { x.clearRect(0, 0, w, h); x.fillStyle = "#fff"; for (const [a, b, r, p, s] of dots) { x.globalAlpha = .55 + .45 * Math.sin(t / 1000 * s + p); x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } };
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    (function loop(t = 0) { if (!c.isConnected) return; if (on) draw(t); requestAnimationFrame(loop); })();
  }),
  g("meteor", "별똥별", "소원, 밤", "밤하늘에 별똥별이 이따금 사선으로 떨어지게 해 줘.", `.meteor{background:linear-gradient(#0b1026,#2c357f);color:#fff}.meteor i{position:absolute;left:var(--x);top:-10%;width:130px;height:2px;border-radius:2px;background:linear-gradient(90deg,#fff,transparent);transform:rotate(-38deg);opacity:0;animation:mt 5s linear var(--d) infinite}@keyframes mt{0%{opacity:0;transform:rotate(-38deg) translateX(0)}3%{opacity:1}18%,100%{opacity:0;transform:rotate(-38deg) translateX(-900px)}}`, [["30%", 0], ["55%", 1.3], ["75%", 2.6], ["95%", .7], ["112%", 3.4]].map(([x, d]) => `<i style="--x:${x};--d:${d}s"></i>`).join("")),
  cv("snow", "눈 내리기", "겨울", "함박눈이 좌우로 살랑거리며 내리는 배경을 만들어 줘.", `.snow{background:linear-gradient(#3a4a8c,#a9bce8);color:#fff}`, root => {
    const c = root.querySelector("canvas"), x = c.getContext("2d");
    let w, h, on = true, f = [];
    const size = () => { const d = Math.min(2, devicePixelRatio); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); f = Array.from({ length: Math.min(160, w * h / 3000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 3 + 1, p: Math.random() * 6 })); };
    new ResizeObserver(() => { size(); draw(0); }).observe(c);
    new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c);
    const draw = t => { x.clearRect(0, 0, w, h); x.fillStyle = "#fff"; for (const o of f) { o.y += o.r * .35; if (o.y > h + 5) { o.y = -5; o.x = Math.random() * w; } x.globalAlpha = .5 + o.r / 8; x.beginPath(); x.arc(o.x + Math.sin(t / 900 + o.p) * 12, o.y, o.r, 0, 7); x.fill(); } };
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    (function loop(t = 0) { if (!c.isConnected) return; if (on) draw(t); requestAnimationFrame(loop); })();
  }),
  g("rain", "비 내리기", "차분한 이야기", "가느다란 빗줄기가 사선으로 내리는 배경을 만들어 줘.", `.rain{background:linear-gradient(#39507a,#7f9cc7);color:#fff}.rain i{position:absolute;left:var(--x);top:-20%;width:1.5px;height:var(--l);background:linear-gradient(transparent,#fffc);transform:rotate(10deg);animation:rn var(--t) linear var(--d) infinite}@keyframes rn{to{transform:rotate(10deg) translateY(calc(var(--vh,100vh)*1.5))}}`, Array.from({ length: 34 }, (_, i) => `<i style="--x:${(i * 37) % 112}%;--l:${40 + (i * 17) % 50}px;--t:${(.6 + (i * 13) % 6 / 10).toFixed(1)}s;--d:-${((i * 29) % 20 / 10).toFixed(1)}s"></i>`).join("")),
  g("petal", "꽃잎 날리기", "봄, 입학", "분홍 꽃잎이 빙글빙글 돌며 떨어지는 배경을 만들어 줘.", `.petal{background:linear-gradient(#ffe0e8,#ffc2d9);color:#14120f}.petal i{position:absolute;left:var(--x);top:-12%;width:16px;height:13px;border-radius:90% 10% 80% 20%;background:#ff8fab;animation:pt var(--t) linear var(--d) infinite}@keyframes pt{50%{margin-left:60px}to{transform:translateY(calc(var(--vh,100vh)*1.3)) rotate(540deg) rotateY(360deg)}}`, Array.from({ length: 20 }, (_, i) => `<i style="--x:${(i * 41) % 100}%;--t:${6 + (i * 7) % 6}s;--d:-${(i * 13) % 11}s"></i>`).join("")),
  g("cloud", "흘러가는 구름", "하늘, 여행", "파란 하늘에 구름이 크기와 빠르기를 달리하며 흘러가게 해 줘.", `.cloud{background:linear-gradient(#5aa9ff,#cfe9ff);color:#14120f}.cloud i{position:absolute;top:var(--y);left:-40%;width:var(--w);aspect-ratio:3;border-radius:99px;background:#fff;opacity:var(--o);animation:cd var(--t) linear var(--d) infinite}.cloud i::before,.cloud i::after{content:"";position:absolute;bottom:20%;border-radius:50%;background:#fff;aspect-ratio:1}.cloud i::before{left:16%;width:38%}.cloud i::after{left:42%;width:46%}@keyframes cd{to{left:120%}}`, [["14%", "150px", .95, 26, 4], ["58%", "200px", .8, 34, 20], ["30%", "96px", .7, 20, 13], ["76%", "120px", .9, 30, 6]].map(([y, w, o, t, d]) => `<i style="--y:${y};--w:${w};--o:${o};--t:${t}s;--d:-${d}s"></i>`).join("")),
  g("bubble", "올라오는 물방울", "바닷속, 음료", "아래에서 투명한 물방울이 보글보글 올라오게 해 줘.", `.bubble{background:linear-gradient(#1f3bff,#0b1a6b);color:#fff}.bubble i{position:absolute;bottom:-18%;left:var(--x);width:var(--s);aspect-ratio:1;border-radius:50%;border:2px solid #fff9;background:radial-gradient(circle at 32% 30%,#fff9 0 12%,transparent 14%);animation:bu var(--t) ease-in var(--d) infinite}@keyframes bu{40%{margin-left:18px}to{margin-left:-12px;transform:translateY(calc(var(--vh,100vh)*-1.4))}}`, Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 43) % 98}%;--s:${12 + (i * 11) % 34}px;--t:${5 + (i * 5) % 6}s;--d:-${(i * 7) % 9}s"></i>`).join("")),
  g("fire", "반딧불이", "여름밤, 숲", "어두운 숲에서 반딧불이가 떠다니며 켜졌다 꺼지게 해 줘.", `.fire{background:linear-gradient(#0c1f17,#1b4030);color:#fff}.fire i{position:absolute;left:var(--x);top:var(--y);width:7px;height:7px;border-radius:50%;background:#eaff8f;box-shadow:0 0 16px 5px #d6f75b99;animation:ff var(--t) ease-in-out var(--d) infinite alternate,fg 2.4s ease-in-out var(--d) infinite alternate}@keyframes ff{to{transform:translate(70px,-50px)}}@keyframes fg{to{opacity:.1}}`, Array.from({ length: 18 }, (_, i) => `<i style="--x:${(i * 31) % 92 + 3}%;--y:${(i * 47) % 84 + 8}%;--t:${4 + i % 5}s;--d:-${(i * 7) % 8}s"></i>`).join(""))
]},
{ n: "점과 글자로 그리기", d: "작은 점과 글자만으로 화면을 채웁니다.", ...PAL.ink, items: [
  cv("dither", "초록 점묘 풍경", "기술, 보안", "밤 풍경을 초록 한 가지 색의 작은 점으로만 그린 디더링 배경을 만들고 풍경이 옆으로 천천히 흘러가게 해 줘.", `.dither{background:#07130d;color:#d9ffe4}.dither canvas{image-rendering:pixelated}.dither .tx{background:#07130dd9;border-radius:12px}`, root => {
    const c = root.querySelector("canvas"), x = c.getContext("2d"), s = document.createElement("canvas"), y = s.getContext("2d", { willReadFrequently: true });
    const P = 3, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    let w, h, on = true, last = -99, town = [];
    const size = () => { w = s.width = c.width = Math.max(1, Math.ceil(c.clientWidth / P)); h = s.height = c.height = Math.max(1, Math.ceil(c.clientHeight / P)); town = []; for (let a = 0; a < w * 2; a += 7 + Math.random() * 12) town.push([a, 8 + Math.random() * 14, h * (.25 + Math.random() * .5)]); };
    const draw = t => {
      if (!w || !h) return;
      const off = t / 70 % (w * 2), g = y.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#000"); g.addColorStop(1, "#8a8a8a"); y.fillStyle = g; y.fillRect(0, 0, w, h);
      y.fillStyle = "#fff"; y.beginPath(); y.arc(w * .78, h * .2, h * .08, 0, 7); y.fill();
      for (const [a, bw, bh] of town) for (const k of [0, w * 2]) {
        const bx = Math.round(a - off + k); if (bx > w || bx + bw < 0) continue;
        y.fillStyle = "#2a2a2a"; y.fillRect(bx, h - bh, bw, bh); y.fillStyle = "#d8d8d8";
        for (let wy = Math.round(h - bh) + 3; wy < h - 2; wy += 4) for (let wx = 2; wx < bw - 2; wx += 3) if ((Math.round(a) * 7 + wx * 13 + wy * 3) % 5 < 2) y.fillRect(bx + wx, wy, 1, 2);
      }
      const d = y.getImageData(0, 0, w, h), p = d.data;
      for (let i = 0; i < w * h; i++) { const o = i * 4, lit = (p[o] * .3 + p[o + 1] * .59 + p[o + 2] * .11) / 16 > B[(i % w & 3) + ((i / w | 0) & 3) * 4]; p[o] = lit ? 125 : 7; p[o + 1] = lit ? 255 : 19; p[o + 2] = lit ? 154 : 13; p[o + 3] = 255; }
      x.putImageData(d, 0, 0);
    };
    new ResizeObserver(() => { size(); draw(0); }).observe(c);
    new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    (function loop(t = 0) { if (!c.isConnected) return; if (on && t - last > 66) { last = t; draw(t); } requestAnimationFrame(loop); })();
  }),
  cv("cells", "켜지고 꺼지는 칸", "실험, 예술", "빨강과 검정 네모 칸이 이웃 칸에 따라 켜지고 꺼지며 무늬가 계속 바뀌는 배경을 만들어 줘. 꺼진 칸에는 작은 + 표시를 둬.", `.cells{background:#0d0d0d;color:#fff}.cells .tx{background:#0d0d0de0;border-radius:12px}`, root => {
    const c = root.querySelector("canvas"), x = c.getContext("2d"), S = 22;
    let w, h, W, H, on = true, last = 0, a = [];
    const seed = () => { a = Array.from({ length: W * H }, () => Math.random() < .3 ? 1 : 0); };
    const size = () => { const d = Math.min(2, devicePixelRatio); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); W = Math.ceil(w / S); H = Math.ceil(h / S); seed(); };
    const step = () => {
      const b = a.map((v, i) => { const cx = i % W, cy = i / W | 0; let n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) n += a[(cy + dy + H) % H * W + (cx + dx + W) % W]; return n === 3 || (v && n === 2) ? 1 : 0; });
      for (let k = 0; k < W * H / 60; k++) b[Math.random() * W * H | 0] = 1;
      a = b;
    };
    const draw = () => {
      x.clearRect(0, 0, w, h);
      for (let i = 0; i < W * H; i++) { const px = i % W * S, py = (i / W | 0) * S; if (a[i]) { x.fillStyle = "#ff2a1a"; x.fillRect(px, py, S, S); } else { x.fillStyle = "#ff2a1a55"; x.fillRect(px + S / 2 - 3, py + S / 2 - .5, 6, 1); x.fillRect(px + S / 2 - .5, py + S / 2 - 3, 1, 6); } }
    };
    new ResizeObserver(() => { size(); draw(); }).observe(c);
    new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    (function loop(t = 0) { if (!c.isConnected) return; if (on && t - last > 180) { last = t; step(); draw(); } requestAnimationFrame(loop); })();
  }),
  cv("vortex", "글자 소용돌이", "첫 화면, 소개", "한 문장을 겹겹의 동그라미를 따라 늘어놓고, 동그라미가 번갈아 반대로 돌면서 가운데로 빨려 들어가게 해 줘.", `.vortex{background:#151515;color:#f2f2f2}.vortex .tx{background:#151515e0;border-radius:50%;padding:1.4em}`, root => {
    const c = root.querySelector("canvas"), x = c.getContext("2d"), TEXT = "끝없이 이어지는 이야기 · ", Q = 1.32;
    let w, h, on = true;
    const size = () => { const d = Math.min(2, devicePixelRatio); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
    const draw = t => {
      if (!w || !h) return;
      x.clearRect(0, 0, w, h); x.fillStyle = "#f2f2f2"; x.textAlign = "center"; x.textBaseline = "middle";
      const s = t / 2600, R = Math.hypot(w, h) / 2, r0 = 22;
      for (let n = Math.floor(s) - 1; n < Math.floor(s) + 40; n++) {
        const r = r0 * Q ** (n - s); if (r > R + 40) break; if (r < 14) continue;
        const fs = r * .13, k = Math.floor(Math.PI * 2 * r / (fs * 1.05)), dir = n % 2 ? 1 : -1;
        x.font = `700 ${fs}px sans-serif`; x.globalAlpha = Math.min(1, (r - 14) / 40);
        for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2 + dir * t / 5200; x.save(); x.translate(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); x.rotate(a + Math.PI / 2); x.fillText(TEXT[(i + n * 3 & 0xffff) % TEXT.length], 0, 0); x.restore(); }
      }
      x.globalAlpha = 1;
    };
    new ResizeObserver(() => { size(); draw(0); }).observe(c);
    new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    (function loop(t = 0) { if (!c.isConnected) return; if (on) draw(t); requestAnimationFrame(loop); })();
  })
]},
{ n: "손을 따라 반응하기", d: "마우스나 손가락을 따라 움직입니다.", ...PAL.blue, items: [
  g("light", "손전등", "전시, 예고", "어두운 화면에서 마우스를 따라 동그란 빛이 비치며 아래 무늬가 보이게 해 줘.", `.light{background:#14120f;color:#fff}.light::before{content:"";position:absolute;inset:0;background:repeating-conic-gradient(#ffd84d 0 25%,#ff4b2b 0 50%) 0/64px 64px;-webkit-mask:radial-gradient(130px circle at var(--x,50%) var(--y,40%),#000,transparent);mask:radial-gradient(130px circle at var(--x,50%) var(--y,40%),#000,transparent)}`, "", root => {
    const b = root.querySelector(".light");
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.setProperty("--x", e.clientX - r.left + "px"); b.style.setProperty("--y", e.clientY - r.top + "px"); });
  }),
  cv("net", "이어지는 점", "기술, 연결", "떠다니는 점들이 가까워지면 선으로 이어지고 마우스 쪽으로도 이어지게 해 줘.", `.net{background:#1f3bff;color:#fff}`, root => {
    const c = root.querySelector("canvas"), x = c.getContext("2d"), m = { x: -999, y: -999 };
    let w, h, on = true, p = [];
    const size = () => { const d = Math.min(2, devicePixelRatio); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); p = Array.from({ length: Math.min(70, w * h / 6500) }, () => ({ x: Math.random() * w, y: Math.random() * h, a: Math.random() - .5, b: Math.random() - .5 })); };
    const draw = () => {
      x.clearRect(0, 0, w, h); x.fillStyle = x.strokeStyle = "#fff";
      p.forEach((o, i) => {
        o.x += o.a * .7; o.y += o.b * .7;
        if (o.x < 0 || o.x > w) o.a *= -1;
        if (o.y < 0 || o.y > h) o.b *= -1;
        x.globalAlpha = .9; x.beginPath(); x.arc(o.x, o.y, 2, 0, 7); x.fill();
        for (const q of [...p.slice(i + 1), m]) { const d = Math.hypot(o.x - q.x, o.y - q.y); if (d < 95) { x.globalAlpha = (1 - d / 95) * .7; x.beginPath(); x.moveTo(o.x, o.y); x.lineTo(q.x, q.y); x.stroke(); } }
      });
    };
    new ResizeObserver(() => { size(); draw(); }).observe(c);
    new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c);
    c.parentNode.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    (function loop() { if (!c.isConnected) return; if (on) draw(); requestAnimationFrame(loop); })();
  }),
  cv("dotwave", "밀려나는 점", "첫 화면", "고르게 놓인 점들이 마우스가 가까이 오면 밀려나며 커지게 해 줘.", `.dotwave{background:#ffc2d9;color:#14120f}`, root => {
    const c = root.querySelector("canvas"), x = c.getContext("2d"), m = { x: -999, y: -999, t: 0 };
    let w, h, on = true;
    const size = () => { const d = Math.min(2, devicePixelRatio); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
    const draw = t => {
      x.clearRect(0, 0, w, h); x.fillStyle = "#b4123f";
      const idle = t - m.t > 1500, mx = idle ? w / 2 + Math.cos(t / 1300) * w * .32 : m.x, my = idle ? h / 2 + Math.sin(t / 900) * h * .3 : m.y;
      for (let a = 12; a < w; a += 24) for (let b = 12; b < h; b += 24) {
        const d = Math.hypot(a - mx, b - my) || 1, f = Math.max(0, 1 - d / 120);
        x.beginPath(); x.arc(a + (a - mx) / d * f * 16, b + (b - my) / d * f * 16, 2 + f * 5, 0, 7); x.fill();
      }
    };
    new ResizeObserver(() => { size(); draw(0); }).observe(c);
    new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(c);
    c.parentNode.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; m.t = performance.now(); });
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    (function loop(t = 0) { if (!c.isConnected) return; if (on) draw(t); requestAnimationFrame(loop); })();
  }),
  g("tile", "누르면 퍼지는 타일", "놀이, 소개", "바닥 타일을 누르면 그 자리에서 물결처럼 색이 퍼져 나가게 해 줘.", `.tile{background:#ffd84d;color:#14120f}.tile div.gr{position:absolute;inset:0;display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:1fr;gap:2px}.tile b{background:#ffe88f;cursor:pointer}.tx{pointer-events:none}`, `<div class="gr" aria-hidden="true"></div>`, root => {
    const g = root.querySelector(".gr"), W = 12, H = 8;
    g.innerHTML = "<b></b>".repeat(W * H);
    const go = n => [...g.children].forEach((b, i) => b.animate([{ background: "#ffe88f" }, { background: "#ff4b2b", transform: "scale(.82)" }, { background: "#ffe88f" }], { duration: 620, delay: Math.hypot(i % W - n % W, (i / W | 0) - (n / W | 0)) * 70 }));
    g.addEventListener("click", e => { const n = [...g.children].indexOf(e.target); if (n >= 0) go(n); });
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) go(40);
  }),
  g("depth", "기울어지는 겹", "대표 그림", "마우스 위치에 따라 앞뒤 그림이 서로 다른 만큼 움직여 깊이가 느껴지게 해 줘.", `.depth{background:#141a4a;color:#fff}.depth i{position:absolute;border-radius:50%;transform:translate(calc(var(--x,0)*var(--k)*1px),calc(var(--y,0)*var(--k)*1px));transition:transform .25s ease-out}`, [["#ffd84d", "18%", "12%", "90px", 14], ["#5a70ff", "62%", "50%", "230px", 34], ["#ff4b2b", "4%", "62%", "130px", 58], ["#ffc2d9", "80%", "8%", "60px", 80]].map(([c, l, t, s, k]) => `<i style="background:${c};left:${l};top:${t};width:${s};height:${s};--k:${k}"></i>`).join(""), root => {
    const b = root.querySelector(".depth");
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.setProperty("--x", (e.clientX - r.left) / r.width - .5); b.style.setProperty("--y", (e.clientY - r.top) / r.height - .5); });
  }),
  g("trail", "따라오는 자취", "개인 사이트", "마우스가 지나간 자리에 동그라미들이 남았다가 작아지며 사라지게 해 줘.", `.trail{touch-action:pan-y}.trail u{position:absolute;width:34px;height:34px;margin:-17px;border-radius:50%;pointer-events:none}`, "", root => {
    const b = root.querySelector(".trail");
    let last = 0, n = 0;
    const drop = (x, y) => {
      const u = document.createElement("u");
      u.style.cssText = `left:${x}px;top:${y}px;background:${["#ffd84d", "#ff8fab", "#a9dcff", "#ff4b2b"][n++ % 4]}`;
      b.append(u);
      u.animate([{ transform: "scale(1)" }, { transform: "scale(0)" }], { duration: 900, easing: "ease-in" }).onfinish = () => u.remove();
    };
    b.addEventListener("pointermove", e => { if (e.timeStamp - last < 35) return; last = e.timeStamp; const r = b.getBoundingClientRect(); drop(e.clientX - r.left, e.clientY - r.top); });
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let t = 0;
    const id = setInterval(() => { if (!b.isConnected) return clearInterval(id); if (performance.now() - last > 2000) { t += .22; drop(b.clientWidth * (.5 + .36 * Math.cos(t)), b.clientHeight * (.5 + .34 * Math.sin(t * 1.6))); } }, 70);
  })
]}],
tips: [["글이 먼저입니다", "배경 위 글자가 잘 보이는지 먼저 확인하세요. 움직이는 무늬 위에는 짧고 굵은 글만 올리는 편이 좋습니다."], ["한 페이지에 하나만", "움직이는 배경은 전력을 많이 씁니다. 첫 화면에만 쓰고 나머지는 단색으로 두세요."], ["느릴수록 고급스럽습니다", "빠르게 움직이는 배경은 글을 읽는 데 방해가 됩니다."], ["멈출 수 있게", "움직임 줄이기를 켠 사람에게는 멈춘 모습이 보이도록 코드에 넣어 두었습니다."]]
});
}
