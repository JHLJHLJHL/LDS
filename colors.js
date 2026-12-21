/* 색 조합. 밝은 화면과 어두운 화면이 한 짝입니다.
   조합을 더하려면 PALS에 한 줄을 추가합니다. 색 순서는 TK와 같습니다. */
{
const $ = i => document.getElementById(i);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const TK = [["bg", "배경"], ["card", "카드"], ["ink", "글자"], ["mute", "보조 글자"], ["line", "선"], ["accent", "포인트"], ["on", "버튼 글자"]];
const PALS = [
["citrus", "잉크와 감귤", "업무 도구, 관리 화면", "#ffffff #f4f4f1 #16181d #5c616b #dddfe3 #c2410c #ffffff", "#15171c #20232a #f2f3f5 #a5abb6 #343943 #ff8a4c #15171c"],
["blossom", "벚꽃 잡지", "브랜드 이야기, 봄 행사", "#ffe0e8 #fff5f7 #2b1219 #74424f #f2b8c6 #b4123f #ffffff", "#2b1219 #3b1b25 #ffe4ea #d9a3b1 #5a2c3a #ff8fab #2b1219"],
["cobalt", "파랑 가득", "서비스 첫 화면", "#1f3bff #1730d6 #ffffff #dfe4ff #5a70ff #ffd84d #14120f", "#0d1240 #171e5c #eef0ff #a9b1ea #2b3486 #ffd84d #0d1240"],
["yuja", "유자", "할인, 축제 알림", "#ffd84d #ffe88f #1c1a10 #574d1a #dcb52b #1c1a10 #ffd84d", "#1c1a10 #2a2718 #ffeeb0 #c2b274 #48421f #ffd84d #1c1a10"],
["sea", "맑은 바다", "기관 안내, 공공 서비스", "#ffffff #e6f1fb #0b2540 #48607a #c5d8ea #0059b3 #ffffff", "#0b1b2b #13283d #eaf3fb #9db4ca #27435f #6cb6ff #0b1b2b"],
["grape", "포도밤", "공연, 음악", "#f9ecf7 #ffffff #2a0f2e #6c4a70 #e4cfe4 #8a1c7c #ffffff", "#210b26 #33163a #f9e8f7 #c9a3c9 #522a5a #ff9de2 #210b26"],
["forest", "숲길", "환경, 농산물, 여행", "#e4f0dd #f8fcf5 #14261a #47604e #c0d6ba #1c6335 #ffffff", "#101c14 #1a2a1f #e8f3e6 #9fb8a3 #2e4535 #7fd195 #101c14"],
["mono", "흑백과 빨강", "포스터, 작품 소개", "#ffffff #f0f0f0 #000000 #595959 #c8c8c8 #d0021b #ffffff", "#0c0c0c #1b1b1b #ffffff #a8a8a8 #363636 #ff6b6f #0c0c0c"],
["hanji", "한지와 쪽빛", "전통문화, 전시", "#ece9dd #f8f6ee #1d1c18 #5d594c #cfcab8 #1f3a6e #ffffff", "#1d1c18 #2a2923 #f1efe6 #b3afa1 #434137 #9db8ea #1d1c18"],
["brick", "벽돌 카페", "카페, 식당, 공방", "#f5dfd5 #fff6f1 #33150c #734939 #e0bba9 #9c3417 #ffffff", "#26110b #381c14 #fbe9e1 #cfa594 #563024 #ff9f7a #26110b"],
["mint", "민트 진료실", "건강, 예약", "#d9f3ef #f6fdfc #0c2b2b #3d5e5e #afd8d3 #00665f #ffffff", "#0a2020 #123030 #e2f6f4 #93b8b6 #214a49 #5fd6cd #0a2020"],
["apricot", "살구 놀이방", "어린이, 교육", "#ffe3bd #fff7ea #3a2410 #6f4f2e #f0c88f #0b6175 #ffffff", "#2a1a0c #3b2715 #ffeeda #d2b08c #5b4027 #6fd0e4 #2a1a0c"]
].map(([id, name, use, l, d]) => ({ id, name, use, light: pack(l.split(" ")), dark: pack(d.split(" ")) }));
function pack(a) { return Object.fromEntries(TK.map(([k], i) => [k, a[i]])); }

/* ── 색 계산: 밝기를 사람 눈에 맞춰 다루는 OKLCH ── */
const lin = c => (c /= 255) <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
const gam = c => c <= .0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - .055;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lum = h => { const [r, g, b] = rgb(h).map(lin); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
function toLch(h) {
  const [r, g, b] = rgb(h).map(lin);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  const A = 1.9779984951 * l - 2.4285922050 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .8086757660 * s;
  return [.2104542553 * l + .7936177850 * m - .0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)];
}
function fromLch(L, C, H) {
  for (let c = C; ; c -= .004) {                      // 화면에 없는 색이면 채도를 낮춥니다
    const a = Math.max(c, 0) * Math.cos(H), b = Math.max(c, 0) * Math.sin(H);
    const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.2914855480 * b) ** 3;
    const v = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.7076147010 * s];
    if (c <= 0 || v.every(x => x > -.0005 && x < 1.0005)) return "#" + v.map(x => Math.round(Math.min(1, Math.max(0, gam(Math.max(0, x)))) * 255).toString(16).padStart(2, "0")).join("");
  }
}
/* 색조는 두고 밝기만 움직여 대비를 맞춥니다 */
function reach(fg, backs, min = 4.5) {
  const ok = c => backs.every(b => ratio(c, b) >= min);
  if (ok(fg)) return fg;
  const [L, C, H] = toLch(fg);
  for (let d = .01; d <= 1; d += .01) for (const x of [L - d, L + d]) if (x >= 0 && x <= 1) { const c = fromLch(x, C, H); if (ok(c)) return c; }
  return ["#000000", "#ffffff"].sort((a, b) => Math.min(...backs.map(k => ratio(b, k))) - Math.min(...backs.map(k => ratio(a, k))))[0];
}
function fix(p) {
  p.ink = reach(p.ink, [p.bg, p.card]); p.mute = reach(p.mute, [p.bg, p.card]);
  p.accent = reach(p.accent, [p.bg, p.card]); p.on = reach(p.on, [p.accent]);
  return p;
}
/* 대표색 하나로 만들기 */
function grow(hex) {
  const [L, C, H] = toLch(hex), t = k => Math.min(C, k);
  const dark = { bg: fromLch(.19, t(.03), H), card: fromLch(.26, t(.04), H), ink: fromLch(.96, t(.015), H), mute: fromLch(.76, t(.035), H), line: fromLch(.38, t(.05), H), accent: fromLch(Math.max(L, .76), C, H) };
  dark.on = dark.bg;
  let light;
  if (L > .8) {                                        // 노랑처럼 밝은 색은 배경으로 써야 제 색이 납니다
    light = { bg: hex, card: fromLch(Math.min(.97, L + .06), C * .6, H), ink: fromLch(.2, t(.03), H), mute: fromLch(.42, t(.06), H), line: fromLch(L - .1, C, H), accent: fromLch(.2, t(.03), H), on: hex };
  } else light = { bg: fromLch(.985, t(.008), H), card: fromLch(.95, t(.025), H), ink: fromLch(.22, t(.04), H), mute: fromLch(.48, t(.04), H), line: fromLch(.88, t(.04), H), accent: hex, on: "#ffffff" };
  return { light: fix(light), dark: fix(dark) };
}

/* ── 상태 ── */
let mode = "light", cur, pal;
const clone = p => ({ light: { ...p.light }, dark: { ...p.dark } });
const vars = p => TK.map(([k]) => `--p-${k}:${p[k]}`).join(";");
const CHECK = [["글자와 배경", "ink", "bg"], ["보조 글자와 배경", "mute", "bg"], ["보조 글자와 카드", "mute", "card"], ["포인트와 배경", "accent", "bg"], ["버튼 글자와 버튼", "on", "accent"]];

$("ctk").innerHTML = TK.map(([k, n]) => `<label for="c-${k}">${n}<input id="c-${k}" type="color"></label>`).join("");
const mini = (p, n) => `<span class="mi" style="${vars(p)}"><span class="l1">${n}</span><span class="l2">오늘 일정 세 개가 있습니다</span><span class="l3"><i>시작하기</i><u>더 보기</u></span></span>`;
$("ctiles").innerHTML = PALS.map(p => `<div class="tl"><button data-p="${p.id}">${mini(p.light, p.name)}${mini(p.dark, "어두운 화면")}<span class="sr">${p.use}</span></button><div class="ta"><button data-say>Copy prompt</button><button data-cart="color:${p.id}">스크랩</button></div></div>`).join("");

function code() {
  const block = (p, t) => TK.map(([k, n]) => `${t}--${k}: ${p[k]};`.padEnd(t.length + 20) + `/* ${n} */`).join("\n");
  return `:root {
  color-scheme: light dark;
${block(pal.light, "  ")}
}
@media (prefers-color-scheme: dark) {
  :root {
${block(pal.dark, "    ")}
  }
}
body { background: var(--bg); color: var(--ink); }
a { color: var(--accent); }
.card { background: var(--card); border: 1px solid var(--line); }
.button { background: var(--accent); color: var(--on); }`;
}
const list = p => TK.map(([k, n]) => `${n} ${p[k]}`).join(", ");
const say = () => `색은 CSS 변수로 먼저 정하고 그 값만 써 줘. 밝은 화면은 ${list(pal.light)}. 어두운 화면은 ${list(pal.dark)}. 기기 설정에 따라 바뀌게 하고, 포인트 색은 버튼과 링크에만 써 줘.`;
const item = () => ({ id: "color:" + cur.id, group: "색", label: "색 " + cur.name, say: say(), solo: true });

function draw(user) {
  const p = pal[mode], s = $("cstage");
  for (const [k] of TK) { s.style.setProperty("--p-" + k, p[k]); $("c-" + k).value = p[k]; }
  const f = window.currentPair?.();
  if (f) { $("ch").textContent = f.title; $("cp").textContent = f.body; $("ch").style.cssText = f.titleCss; $("cp").style.cssText = f.bodyCss; }
  for (const b of $("cmode").children) b.setAttribute("aria-pressed", b.dataset.m === mode);
  $("cnm").textContent = cur.name; $("cuse").textContent = cur.use;
  let bad = 0;
  $("cchk").innerHTML = CHECK.map(([n, a, b]) => {
    const r = ratio(p[a], p[b]), ok = r >= 4.5; bad += !ok;
    return `<li class="${ok ? "" : "no"}"><span style="background:${p[b]};color:${p[a]}">가나</span><b>${(Math.floor(r * 10) / 10).toFixed(1)}</b><em>${n}<br>${ok ? "읽기 좋음" : "대비 부족"}</em></li>`;
  }).join("");
  $("cfix").hidden = !bad;
  $("ccode").textContent = code();
  for (const b of $("ctiles").querySelectorAll("button[data-p]")) b.setAttribute("aria-pressed", b.dataset.p === cur.id);
  if (user) Cart.update(item());
  Cart.store("colors", { id: cur.id, pal, mode, brand: $("cbrand").value });
}
function choose(p, saved) { cur = p; pal = clone(saved || p); draw(); Cart.refresh(); }
const mine = () => ({ id: "mine", name: "내 색", use: "대표색 " + $("cbrand").value + "에서 만든 조합", ...grow($("cbrand").value) });

$("cmode").onclick = e => { const b = e.target.closest("button"); if (b) { mode = b.dataset.m; draw(); } };
$("ctk").oninput = e => { pal[mode][e.target.id.slice(2)] = e.target.value; draw(true); };
$("cfix").onclick = () => { fix(pal[mode]); draw(true); };
$("cbrand").oninput = () => { const had = cur.id === "mine"; choose(mine()); if (had) Cart.update(item()); };
$("creset").onclick = () => { choose(cur.id === "mine" ? mine() : cur); Cart.update(item()); };
$("csay").onclick = e => Cart.copy(e.currentTarget, say());
$("ctiles").onclick = e => { const b = e.target.closest("button"); if (!b) return; choose(PALS.find(p => p.id === b.closest(".tl").querySelector("[data-p]").dataset.p)); if (b.dataset.cart) Cart.toggle(item()); else Cart.copy(b.dataset.p ? b.parentElement.querySelector("[data-say]") : b, say()); };

const was = Cart.store("colors");
if (was?.brand) $("cbrand").value = was.brand;
mode = was?.mode === "dark" ? "dark" : "light";
const valid = was?.pal && ["light", "dark"].every(m => TK.every(([k]) => /^#[0-9a-f]{6}$/i.test(was.pal[m]?.[k])));
choose(was?.id === "mine" ? mine() : PALS.find(p => p.id === was?.id) || PALS[2], valid ? was.pal : null);
Cart.bind($("cpick"), item);
FIND.push(...PALS.map(p => ({ m: "colors", id: p.id, n: p.name, u: p.use || "", go: () => choose(p) })));
window.currentColors = () => ({ name: cur.name, pal });
window.drawColors = () => draw();
window.ColorTest = { PALS, grow, ratio, CHECK, toLch, fromLch };
}
