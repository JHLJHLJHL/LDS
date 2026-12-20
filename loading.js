/* 로딩 화면 탭 */
{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const K = "#14120f", W = "#ffffff", T = "#ff4b2b", Y = "#ffd84d", S = "#a9dcff", P = "#ffc2d9", B = "#1f3bff";
/* 묶음: 이름, 설명, 배경, 글자, 강조, 종류, 열 수, [id, 이름, 쓰임, 프롬프트 문장] */
const FAM = [
["작성되는 중", "AI가 문서나 표, 코드를 만드는 동안 무엇을 만드는지 보여 줍니다.", Y, K, T, "write", 3, [
  ["write", "줄 써지기", "문서 만드는 중", "문서를 만드는 동안 종이 모양 안에서 제목과 본문 줄이 위에서부터 하나씩 그어지는 애니메이션을 보여 줘."],
  ["draft", "초안에서 완성으로", "글이 다 되어 나타날 때", "회색 줄이 한 줄씩 실제 문장으로 바뀌며 글이 나타나게 해 줘."],
  ["sheet", "표 채우기", "표, 명단 만드는 중", "표를 만드는 동안 칸이 왼쪽 위부터 차례로 채워지는 애니메이션을 보여 줘."],
  ["code", "코드 작성", "코드 만드는 중", "코드를 만드는 동안 들여쓰기된 코드 줄이 하나씩 나타나는 애니메이션을 보여 줘."],
  ["scan", "문서 훑기", "읽기, 점검하는 중", "문서를 분석하는 동안 빛줄기가 문서를 위에서 아래로 훑는 애니메이션을 보여 줘."]]],
["스켈레톤", "내용이 들어갈 자리를 먼저 보여 줍니다. 움직임은 위에서 고릅니다.", S, K, K, "shape", 4, [
  ["doc", "문서", "글, 공지 본문", "본문을 불러오는 동안 제목과 문단 모양의 스켈레톤을 보여 줘."],
  ["card", "카드", "상품, 소식 카드", "카드를 불러오는 동안 사진, 제목, 두 줄 글, 버튼 모양의 스켈레톤을 보여 줘."],
  ["list", "목록", "사람, 알림 목록", "목록을 불러오는 동안 동그란 사진과 두 줄 글이 있는 스켈레톤 네 개를 보여 줘."],
  ["table", "표", "명단, 관리 화면", "표를 불러오는 동안 머리줄과 다섯 줄짜리 표 스켈레톤을 보여 줘."],
  ["profile", "프로필", "내 정보", "프로필을 불러오는 동안 큰 동그라미와 이름, 세 칸짜리 숫자 자리 스켈레톤을 보여 줘."],
  ["gallery", "사진첩", "사진 여러 장", "사진을 불러오는 동안 정사각형 여섯 개를 3열로 놓은 스켈레톤을 보여 줘."],
  ["board", "대시보드", "통계 화면", "통계를 불러오는 동안 숫자 칸 세 개와 막대그래프 모양의 스켈레톤을 보여 줘."],
  ["chat", "채팅", "대화 화면", "대화를 불러오는 동안 좌우로 엇갈린 말풍선 모양의 스켈레톤을 보여 줘."]]],
["진행 표시", "얼마나 남았는지, 지금 무엇을 하는지 알려 줍니다.", K, W, Y, "prog", 4, [
  ["steps", "단계 체크", "여러 일을 차례로 할 때", "오래 걸리는 작업은 단계 이름을 나열하고 끝난 단계에 체크 표시를 해 줘."],
  ["topbar", "상단 진행 줄", "페이지를 옮길 때", "페이지를 옮길 때 화면 맨 위에 얇은 진행 줄을 보여 줘."],
  ["bar", "퍼센트 막대", "남은 양을 알 때", "남은 양을 알 수 있으면 퍼센트가 적힌 진행 막대를 보여 줘."],
  ["upload", "파일 올리기", "파일 보낼 때", "파일을 올리는 동안 파일 이름과 퍼센트가 있는 진행 막대를 보여 줘."]]],
["내용으로 바뀌는 순간", "스켈레톤이 실제 내용으로 넘어가는 방법입니다.", P, K, K, "show", 3, [
  ["fade", "서서히 바뀌기", "가장 무난함", "내용이 도착하면 스켈레톤 자리에서 0.35초 동안 서서히 나타나게 해 줘."],
  ["stagger", "차례로 나타나기", "목록, 카드 여러 개", "내용이 도착하면 항목이 0.08초 간격으로 차례로 나타나게 해 줘."],
  ["sharpen", "흐림에서 또렷하게", "사진", "사진은 흐린 모습으로 먼저 보여 주고, 다 받으면 또렷해지게 해 줘."]]]
];
const ALL = FAM.flatMap(f => f[7].map(x => ({ id: x[0], name: x[1], use: x[2], ask: x[3], f, kind: f[5] })));
const find = id => ALL.find(x => x.id === id);
const MOVE = { shimmer: "쉬머", pulse: "숨쉬기", wave: "물결", still: "정지" };
const TEXT = {
  draft: ["문장 (줄마다 한 줄씩 나타납니다)", "회의에서 나온 내용을 정리했습니다.\n다음 주까지 자료를 모으고\n금요일에 초안을 나눕니다."],
  steps: ["단계 이름 (줄마다 하나)", "파일 읽기\n내용 분석하기\n문서로 정리하기"],
  bar: ["안내 글", "자료를 불러오는 중"], upload: ["파일 이름", "수업 자료.pdf"]
};

/* 내용으로 바뀌기 예시 */
const PIC = `<svg viewBox="0 0 400 220" style="display:block;width:100%;border-radius:.6em" role="img" aria-label="예시 그림"><rect width="400" height="220" fill="${S}"/><circle cx="300" cy="66" r="34" fill="${T}"/><path d="M0 160Q90 90 190 145T400 115V220H0z" fill="${B}" opacity=".55"/><path d="M0 195Q130 140 250 185T400 170V220H0z" fill="${B}"/></svg>`;
const REAL = {
  fade: `<div style="display:grid;gap:.55em"><b style="font-size:1.5em;line-height:1.3">봄 소풍 안내</b><span>금요일 아침 아홉 시에 모입니다. 도시락과 물을 챙겨 주세요.</span><span>비가 오면 다음 주로 미룹니다.</span></div>`,
  stagger: `<div style="display:grid;gap:1.1em">${["도서관 저녁 개방", "주말 나눔 장터", "새 자전거 길"].map((t, i) => `<div style="display:flex;gap:.9em;align-items:center"><span style="width:2.8em;height:2.8em;border-radius:50%;background:${[T, Y, B][i]};flex:none"></span><span><b>${t}</b><br>${["월요일부터", "토요일 열 시", "강변 2km"][i]}</span></div>`).join("")}</div>`,
  sharpen: PIC
};
function showDemo(el, how) {
  let on = false, t;
  const sk = { fade: "doc", stagger: "list", sharpen: "gallery" }[how];
  const skeleton = () => {
    if (how === "sharpen") { el.innerHTML = `<div style="filter:blur(18px);opacity:.5">${PIC}</div>`; return; }
    el.textContent = ""; el.setAttribute("data-fx-motion", "shimmer"); el.setAttribute("data-fx-load", sk);
  };
  const real = () => FXLoad.show(el, how, x => { x.innerHTML = REAL[how]; });
  const step = () => { if (!el.isConnected) return clearInterval(t); if (!el.offsetParent) return; (on = !on) ? real() : skeleton(); };
  skeleton(); t = setInterval(step, 1900);
  return () => clearInterval(t);
}

/* ── 큰 미리보기 ── */
let cur, motion = "shimmer", text = {}, end = null;
const PRE = { topbar: `<div class="pgm"><div style="display:flex;gap:1em;align-items:center;margin-bottom:1.6em"><b style="flex:1">우리 동네</b><span>소개</span><span>소식</span></div><b style="font-size:1.6em">새 소식</b><p style="margin-top:.6em">다른 화면으로 옮기는 동안 맨 위에 얇은 줄이 움직입니다.</p></div>` };
function host(x, t) {
  const m = x.kind === "shape" ? ` data-fx-motion="${motion}"` : "", d = x.kind === "prog" ? " data-fx-demo" : "";
  const raw = t == null ? "" : x.id === "steps" ? t.split("\n").filter(s => s.trim()).join("|") : t;
  return (PRE[x.id] || "") + `<div data-fx-load="${x.id}"${m}${d}>${esc(raw)}</div>`;
}
const textOf = () => TEXT[cur.id] ? (text[cur.id] ?? TEXT[cur.id][1]) : null;

function code() {
  const x = cur, t = textOf(), v = [];
  if ($("lsp").value != 1) v.push("--fx-speed:" + $("lsp").value);
  if (x.kind === "write" || x.kind === "prog") v.push("--fx-accent:" + $("lc2").value);
  const st = v.length ? ` style="${v.join("; ")}"` : "";
  if (x.kind === "shape") return `<div data-fx-load="${x.id}" data-fx-motion="${motion}" data-fx-wait="0.4"${st}></div>`;
  if (x.id === "draft") return `<div data-fx-load="draft" data-fx-once${st}>${esc(t)}</div>`;
  if (x.kind === "write") return `<div data-fx-load="${x.id}"${st}></div>`;
  if (x.id === "steps") return `<div id="steps"${st}></div>\n\n<script>\nconst s = FXLoad.steps(document.getElementById("steps"), ${JSON.stringify(t.split("\n").filter(a => a.trim()))})\n// 한 단계가 끝날 때마다\ns.next()\n// 문제가 생기면 s.fail()\n</script>`;
  if (x.id === "topbar") return `<div id="top" data-fx-load="topbar"${st}></div>\n\n<script>\n// 다 되면 지웁니다\ndocument.getElementById("top").remove()\n</script>`;
  if (x.kind === "prog") return `<div id="bar" data-fx-load="${x.id}"${st}>${esc(t)}</div>\n\n<script>\n// 0은 0%, 1은 100%. 길이를 모르면 null\nFXLoad.progress(document.getElementById("bar"), 0.4)\n</script>`;
  return `<div id="box" data-fx-load="${{ fade: "doc", stagger: "list", sharpen: "gallery" }[x.id]}" data-fx-motion="shimmer"></div>\n\n<script>\n// 내용이 도착하면\nFXLoad.show(document.getElementById("box"), "${x.id}", box => {\n  box.append(content)   // 실제 내용 요소\n})\n</script>`;
}
const say = () => `${cur.ask}${cur.kind === "shape" ? ` 움직임은 ${MOVE[motion]}${motion === "still" ? "로 움직이지 않게 하고" : "로 하고"}, 0.4초 안에 끝나면 보이지 않게 해 줘.` : ""} textfx-loading.css와 textfx-loading.js를 연결하고 이 코드를 써 줘: ${code().replace(/\s*\n\s*/g, " ")}`;
const item = () => ({ id: "load:" + cur.id, group: "로딩 화면", label: cur.name, say: say() });

function draw(user) {
  const st = $("lstage").style, d = $("ldemo");
  st.setProperty("--sb", $("lc3").value); st.setProperty("--sc", $("lc1").value); d.style.setProperty("--fx-accent", $("lc2").value); d.style.setProperty("--fx-speed", $("lsp").value);
  $("lspv").textContent = $("lsp").value;
  end?.(); end = null;
  d.innerHTML = cur.kind === "show" ? "<div></div>" : host(cur, textOf());
  if (cur.kind === "show") end = showDemo(d.firstElementChild, cur.id);
  $("lnm").textContent = cur.name; $("luse").textContent = cur.use;
  $("lmv").hidden = cur.kind !== "shape";
  for (const b of $("lmv").children) b.setAttribute("aria-pressed", b.dataset.m === motion);
  $("ltw").hidden = !TEXT[cur.id];
  $("lcode").textContent = code();
  for (const b of $("lfam").querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.k === cur.id);
  if (user) Cart.update(item());
  Cart.store("loading", { id: cur.id, motion, text, sp: $("lsp").value });
}
function choose(id) {
  cur = find(id) || ALL[0];
  const [, , bg, ink, acc] = cur.f;
  $("lc1").value = ink; $("lc2").value = acc; $("lc3").value = bg;
  if (TEXT[cur.id]) { $("ltn").textContent = TEXT[cur.id][0]; $("ltx").value = textOf(); }
  draw(); Cart.refresh();
}
const up = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });

$("lmv").innerHTML = Object.entries(MOVE).map(([k, n]) => `<button data-m="${k}">${n}</button>`).join("");
$("lfam").innerHTML = FAM.map(f => `<section class="lf" style="background:${f[2]};color:${f[3]};--fx-accent:${f[4]};--n:${f[6]}"><div class="in"><h2>${f[0]}</h2><p>${f[1]}</p><div class="g">${f[7].map((x, i) => `<button data-k="${x[0]}"${f[5] === "write" && !i ? ' class="w2"' : ""}><span class="bx" inert>${f[5] === "show" ? `<span data-show="${x[0]}"></span>` : host(find(x[0]))}</span><span class="nm"><b>${x[1]}</b>${x[2]}</span></button>`).join("")}</div></div></section>`).join("");
$("lfam").querySelectorAll("[data-show]").forEach(e => { e.style.display = "block"; showDemo(e, e.dataset.show); });
$("lfam").onclick = e => { const b = e.target.closest("button"); if (b) { choose(b.dataset.k); up(); } };
$("lmv").onclick = e => { const b = e.target.closest("button"); if (!b) return; motion = b.dataset.m; $("lfam").querySelectorAll("[data-fx-motion]").forEach(x => { if (!x.closest("[data-show]") && !x.dataset.show) x.setAttribute("data-fx-motion", motion); }); draw(true); };
$("ltx").oninput = () => { text[cur.id] = $("ltx").value; draw(true); };
for (const i of ["lsp", "lc1", "lc2", "lc3"]) $(i).oninput = () => draw(true);
$("lsay").onclick = e => Cart.copy(e.currentTarget, say());

/* ── 기다리는 시간에 맞춰 고르기 ── */
const WHEN = [
["1초 안에 끝남", "아무것도 보여 주지 않기", "잠깐 떴다 사라지는 로딩 표시는 오히려 화면이 깜빡이는 것처럼 보입니다. data-fx-wait=\"0.4\"를 붙이면 빨리 끝날 때 아예 나타나지 않습니다.", ["doc"]],
["1~10초", "스켈레톤", "내용이 들어갈 자리를 먼저 보여 주면 무엇이 나올지 알 수 있습니다. 실제 내용과 크기를 맞춰야 화면이 덜컥거리지 않습니다.", ["doc", "list", "card"]],
["10초 넘게 걸림", "진행률이나 단계", "얼마나 남았는지 알아야 기다릴 수 있습니다. 남은 양을 모르면 지금 하는 일이라도 단계로 보여 주세요. 취소 버튼도 함께 두면 좋습니다.", ["steps", "bar"]],
["AI가 만드는 중", "작성되는 중", "무엇을 만드는지 모양으로 보여 줍니다. 첫 글자가 도착하면 글자 효과 탭의 스트리밍으로 이어 주세요.", ["write", "sheet", "scan"]]
];
function when(i) {
  for (const b of $("lwhen").children) b.setAttribute("aria-pressed", +b.dataset.i === i);
  const [, n, d, l] = WHEN[i];
  $("lans").innerHTML = `<h3>${n}</h3><p>${esc(d)}</p><div class="acts" style="margin-top:14px">${l.map(k => `<button data-k="${k}">${find(k).name} 보기</button>`).join("")}</div>`;
}
$("lwhen").innerHTML = WHEN.map(([n], i) => `<button data-i="${i}">${n}</button>`).join("");
$("lwhen").onclick = e => { const b = e.target.closest("button"); if (b) when(+b.dataset.i); };
$("lans").onclick = e => { const b = e.target.closest("[data-k]"); if (b) { choose(b.dataset.k); up(); } };
when(1);

/* ── 내 화면을 스켈레톤으로 ── */
const SAMPLE = `<style>
.notice { font-family: sans-serif; border: 1px solid #ddd; border-radius: 16px; padding: 20px; }
.notice h3 { font-size: 22px; margin: 14px 0 6px; }
.notice p { line-height: 1.7; margin: 0 0 16px; }
.notice button { border: 0; border-radius: 99px; padding: 12px 20px; }
</style>
<article class="notice">
  <svg viewBox="0 0 16 7" width="100%"></svg>
  <h3>봄 소풍 안내</h3>
  <p>금요일 아침 아홉 시에 학교 앞에서 모입니다. 도시락과 물을 챙겨 주세요.</p>
  <button>신청하기</button>
</article>`;
let made = "", timer = 0;
function convert() {
  const src = $("lin").value.trim();
  if (!src) { made = ""; $("lout").textContent = "왼쪽에 HTML을 붙여 넣으세요."; return; }
  const h = document.createElement("div");
  h.id = "lres"; $("lres").replaceWith(h);
  try {
    made = FXLoad.from(src, $("lcm").value, h);
    $("lout").textContent = made;
    const n = (made.match(/class="[^"]*\bsk(-t|-b)?\b/g) || []).length;
    $("lcnt").textContent = `자리 ${n}곳을 찾았습니다.`;
  } catch (err) { made = ""; $("lout").textContent = "변환하지 못했습니다. HTML이 맞는지 확인해 주세요."; $("lcnt").textContent = ""; }
}
$("lcm").innerHTML = Object.entries(MOVE).map(([k, n]) => `<option value="${k}">${n}</option>`).join("");
$("lin").value = SAMPLE;
$("lin").oninput = () => { clearTimeout(timer); timer = setTimeout(convert, 300); };
$("lcm").onchange = convert;
$("lcopy").onclick = e => Cart.copy(e.currentTarget, made);
$("lpage").onclick = () => { $("lin").value = PageTest.html(); convert(); };
$("lclr").onclick = () => { $("lin").value = ""; convert(); $("lin").focus(); };

const was = Cart.store("loading");
if (was) { if (MOVE[was.motion]) motion = was.motion; if (was.text) text = was.text; if (was.sp) $("lsp").value = was.sp; }
choose(was?.id || "write");
Cart.bind($("lpick"), item);
let first = true;
FIND.push(...ALL.map(x => ({ m: "loading", id: x.id, n: x.name, u: x.use, k: x.f[0], p: x.ask, f: x.f[0], fd: x.f[1], shape: x.kind === "shape", go: () => choose(x.id) })));
window.LoadTile = (el, id) => { const x = find(id); if (x.kind === "show") return showDemo(el, id); el.innerHTML = host(x, TEXT[id]?.[1]); };
window.LoadCode = id => { const was = cur; cur = find(id); const c = code(); cur = was; return c; };
window.drawLoading = () => { draw(); if (first) { first = false; convert(); } };
}
