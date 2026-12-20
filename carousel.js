/* 캐러셀 탭 */
{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const K = "#14120f", W = "#ffffff", T = "#ff4b2b", Y = "#ffd84d", S = "#a9dcff", P = "#ffc2d9", B = "#1f3bff";

/* ── 예시 그림 여덟 장: [제목, 글, 바탕색, 글자색, 그림] ── */
const R = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const D = (d, f) => `<path d="${d}" fill="${f}"/>`;
const ART = [
  ["해 지는 섬", "배로 세 시간", "#ff8a5c", K, C(200, 220, 92, Y) + D("M0 300Q70 190 150 262Q240 130 400 290V500H0z", "#8c2f39") + D("M0 330H400V500H0z", B) + R(120, 352, 160, 8, Y, 4) + R(150, 378, 100, 8, Y, 4) + R(170, 404, 60, 8, Y, 4)],
  ["달밤 산책", "강변 2km", "#141a4a", W, C(286, 120, 54, "#fff4c9") + C(264, 106, 50, "#141a4a") + [[60, 80], [120, 160], [180, 60], [340, 230], [90, 250]].map(([x, y]) => C(x, y, 4, "#fff4c9")).join("") + D("M0 350Q110 270 220 340T400 310V500H0z", "#2c357f") + D("M0 420Q140 350 260 410T400 390V500H0z", "#0b0f30") + R(92, 300, 7, 120, "#0b0f30") + C(95, 292, 15, Y)],
  ["창가 화분", "물은 일주일에 한 번", P, K, R(60, 40, 280, 300, W, 12) + R(194, 40, 12, 300, P) + R(60, 184, 280, 12, P) + D("M200 380Q110 350 96 220Q190 240 200 380zM204 380Q300 340 320 190Q214 220 204 380z", "#1c6335") + D("M140 372H262L242 470H160z", T) + R(130, 356, 142, 26, "#c9341a", 6)],
  ["돛단배", "바람 부는 날", S, K, C(84, 96, 40, W) + C(130, 106, 30, W) + D("M206 110V330H90z", W) + D("M222 150V330H320z", T) + D("M80 346H330L290 400H122z", K) + D("M0 400Q50 376 100 400T200 400T300 400T400 400V500H0z", B)],
  ["우리 골목", "문 여는 시간 열 시", Y, K, R(30, 190, 110, 240, T) + R(140, 120, 120, 310, W) + R(260, 220, 110, 210, B) + [[165, 150], [210, 150], [165, 215], [210, 215], [165, 280], [210, 280]].map(([x, y]) => R(x, y, 26, 40, S)).join("") + R(58, 230, 54, 40, Y) + R(288, 260, 54, 40, Y) + D("M22 190H148L130 160H40z", "#c9341a") + R(0, 430, 400, 70, K) + R(60, 340, 40, 90, K) + R(184, 360, 34, 70, K)],
  ["열기구", "아침 여섯 시 출발", "#e4f0dd", K, D("M200 60C300 60 330 160 300 230Q270 290 226 330H174Q130 290 100 230C70 160 100 60 200 60z", T) + D("M200 60C240 60 252 160 240 230Q228 290 214 330H186Q172 290 160 230C148 160 160 60 200 60z", Y) + R(176, 352, 48, 40, "#734939", 6) + R(180, 328, 4, 28, K) + R(216, 328, 4, 28, K) + D("M0 440Q100 390 200 430T400 420V500H0z", "#1c6335")],
  ["비 오는 날", "우산은 두 개", "#5a70ff", W, D("M60 250C60 150 130 90 200 90S340 150 340 250Q305 222 270 250Q235 222 200 250Q165 222 130 250Q95 222 60 250z", Y) + R(196, 70, 8, 30, K) + D("M196 240H204V390Q204 424 174 424T144 394H156Q156 412 174 412T196 390z", K) + [[60, 320], [110, 370], [290, 320], [330, 390], [250, 420], [50, 440]].map(([x, y]) => R(x, y, 6, 34, W, 3)).join("")],
  ["커피 한 잔", "두 번째 잔은 무료", "#f5dfd5", K, D("M90 220H290V340Q290 420 210 420H170Q90 420 90 340z", W) + D("M290 246H320Q356 246 356 288T316 336H290V312H312Q332 312 332 288T312 270H290z", W) + R(90, 220, 200, 34, "#734939") + R(60, 430, 270, 16, "#9c3417", 8) + D("M140 190Q120 160 144 134T144 80H156Q176 110 154 138T156 190zM220 190Q200 160 224 134T224 80H236Q256 110 234 138T236 190z", "#e0bba9")]
];
const pic = i => { const a = ART[i % 8]; return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${a[0]}"><rect width="400" height="500" fill="${a[2]}"/>${a[4]}</svg>`; };
const card = i => { const a = ART[i % 8]; return `<div style="display:grid;grid-template-rows:1fr auto;height:100%;background:#fff;color:${K}"><div style="min-height:0;overflow:hidden;position:relative"><div style="position:absolute;inset:0">${pic(i).replace("<svg", '<svg style="width:100%;height:100%;display:block"')}</div></div><div style="padding:.8em 1em .9em;line-height:1.4"><b style="display:block;font-size:1.15em">${a[0]}</b><span style="font-size:.88em">${a[1]}</span></div></div>`; };

/* ── 종류 ── */
const FAM = [
["빙글빙글 도는 것", "입체로 돌아갑니다. 사진이나 작품을 뽐낼 때 좋습니다.", K, W, [
  ["ring", "회전목마", "작품, 사진 여러 장", "사진이 회전목마처럼 둥글게 서서 천천히 도는 3D 캐러셀을 만들어 줘."],
  ["coverflow", "커버플로", "앨범, 책 표지", "가운데 한 장이 정면으로 보이고 양옆은 비스듬히 기울어진 커버플로를 만들어 줘."],
  ["wheel", "대관람차", "짧은 제목, 장면", "카드가 위아래로 굴러가는 세로 3D 캐러셀을 만들어 줘."],
  ["cube", "주사위", "한 장씩 집중", "주사위를 돌리듯 옆면이 넘어오는 3D 큐브 전환을 만들어 줘."]]],
["옆으로 넘기는 것", "손가락으로 밀어 보는 익숙한 방식입니다.", Y, K, [
  ["slide", "기본 슬라이드", "배너, 큰 사진", "한 번에 한 장씩 옆으로 밀어 넘기는 슬라이드를 만들어 줘."],
  ["peek", "양옆 살짝 보이기", "휴대폰 카드 목록", "가운데 카드가 크게 보이고 양옆 카드가 살짝 보이는 캐러셀을 만들어 줘."],
  ["marquee", "끝없이 흐르기", "로고, 함께한 곳", "카드가 끊기지 않고 한 방향으로 계속 흐르는 마퀴를 만들어 줘."],
  ["panels", "펼쳐지는 칸", "메뉴, 소개 네다섯 개", "세로로 나뉜 칸을 누르면 그 칸이 넓게 펼쳐지는 가로 아코디언을 만들어 줘."]]],
["겹쳐 놓은 것", "좁은 자리에서 여러 장을 보여 줍니다.", S, K, [
  ["stack", "카드 더미", "후기, 추천", "카드 더미에서 맨 위 장을 옆으로 넘기면 다음 장이 나오게 해 줘."],
  ["fan", "부채꼴", "카드 고르기", "카드가 손에 쥔 패처럼 부채꼴로 펼쳐지고 가운데 장이 올라오게 해 줘."],
  ["flip", "뒤집기", "퀴즈, 앞뒤 카드", "카드가 뒤집히면서 다음 장으로 바뀌게 해 줘."],
  ["fade", "겹쳐 바뀌기", "첫 화면 배경", "사진이 서서히 겹치며 다음 사진으로 바뀌게 해 줘."]]]
];
const ALL = FAM.flatMap(f => f[4].map(x => ({ id: x[0], name: x[1], use: x[2], ask: x[3], f })));
const find = id => ALL.find(x => x.id === id);
const FLOW = new Set(["ring", "wheel", "marquee"]);

/* ── 상태 ── */
let cur, mode = "pic", mine = [];
const count = () => mine.length || +$("kn").value;
const slides = (n, m, own = mine) => Array.from({ length: n }, (_, i) => own.length ? `<img src="${own[i].url}" alt="${esc(own[i].name)}">` : m === "card" ? `<div>${card(i)}</div>` : `<div>${pic(i)}</div>`).join("");
const autoOf = () => +$("ka").value;

function code() {
  const a = autoOf(), st = [], n = count();
  if ($("ks").value != 1) st.push("--fx-speed:" + $("ks").value);
  if ($("kr").value != 16) st.push(`--fx-round:${$("kr").value}px`);
  const one = i => mine.length ? `  <img src="${esc(mine[i].name)}" alt="사진 설명">` : mode === "card" ? `  <article class="card">\n    <img src="사진${i + 1}.jpg" alt="${ART[i % 8][0]}">\n    <h3>${ART[i % 8][0]}</h3>\n    <p>${ART[i % 8][1]}</p>\n  </article>` : `  <img src="사진${i + 1}.jpg" alt="${ART[i % 8][0]}">`;
  return `<div data-fx-carousel="${cur.id}"${a ? ` data-fx-auto="${a}"` : ""} aria-label="사진 넘겨 보기"${st.length ? ` style="${st.join("; ")}"` : ""}>\n${Array.from({ length: n }, (_, i) => one(i)).join("\n")}\n</div>`;
}
const say = () => `${cur.ask} ${mine.length ? "사진" : mode === "card" ? "카드" : "사진"} ${count()}장을 넣고, ${autoOf() ? (FLOW.has(cur.id) ? "저절로 천천히 움직이되" : `${autoOf()}초마다 저절로 넘어가되`) + " 멈춤 단추를 두고" : "저절로 움직이지 않게 하고"}, 손가락으로 밀기와 키보드 화살표로도 넘길 수 있게 해 줘. textfx-carousel.css와 textfx-carousel.js를 연결하고 <div data-fx-carousel="${cur.id}"${autoOf() ? ` data-fx-auto="${autoOf()}"` : ""}> 안에 한 장씩 넣으면 돼.`;
const item = () => ({ id: "car:" + cur.id, group: "캐러셀", label: cur.name, say: say() });

function draw(rebuild, user) {
  const st = $("kstage").style;
  st.setProperty("--sb", $("k2").value); st.setProperty("--sc", $("k1").value);
  $("knv").textContent = count() + "장"; $("kav").textContent = autoOf() ? (FLOW.has(cur.id) ? `한 칸에 ${autoOf()}초` : `${autoOf()}초마다`) : "안 함"; $("ksv").textContent = $("ks").value + "배"; $("krv").textContent = $("kr").value + "px";
  $("kn").disabled = !!mine.length; $("kclr").hidden = !mine.length;
  if (rebuild) {
    const a = autoOf();
    $("kdemo").innerHTML = `<div data-fx-carousel="${cur.id}"${a ? ` data-fx-auto="${a}"` : ""} aria-label="${cur.name} 예시">${slides(count(), mode)}</div>`;
  }
  const d = $("kdemo").firstElementChild;
  d.style.setProperty("--fx-speed", $("ks").value); d.style.setProperty("--fx-round", $("kr").value + "px");
  $("knm").textContent = cur.name; $("kuse").textContent = cur.use;
  for (const b of $("kmode").children) b.setAttribute("aria-pressed", b.dataset.m === mode && !mine.length);
  for (const b of $("kfam").querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.k === cur.id);
  $("kcode").textContent = code();
  if (user) Cart.update(item());
  Cart.store("carousel", { id: cur.id, mode, v: ["kn", "ka", "ks", "kr"].map(i => $(i).value) });
}
function choose(id) {
  cur = find(id) || ALL[0];
  $("k1").value = cur.f[3]; $("k2").value = cur.f[2];
  draw(true); Cart.refresh();
}
const up = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });

/* 작은 미리보기는 탭을 열 때 만듭니다 */
$("kfam").innerHTML = FAM.map((f, j) => `<section class="lf" style="background:${f[2]};color:${f[3]};--n:4"><div class="in"><h2>${f[0]}</h2><p>${f[1]}</p><div class="g">${f[4].map((x, i) => `<button data-k="${x[0]}"><span class="kb" inert data-i="${j * 4 + i}"></span><span class="nm"><b>${x[1]}</b>${x[2]}</span></button>`).join("")}</div></div></section>`).join("");
let ready = false;
FIND.push(...ALL.map(x => ({ m: "carousel", id: x.id, n: x.name, u: x.use, p: x.ask, f: x.f[0], fd: x.f[1], go: () => choose(x.id) })));
window.CarouselPic = pic;
window.drawCarousel = () => {
  if (ready) return; ready = true;
  draw(true);
  $("kfam").querySelectorAll(".kb").forEach(b => { const id = b.parentNode.dataset.k, n = id === "panels" ? 4 : 6; b.innerHTML = `<div data-fx-carousel="${id}" data-fx-auto="${FLOW.has(id) ? 2.6 : 2}" data-fx-controls="none" style="--fx-round:8px">${Array.from({ length: n }, (_, i) => `<div>${pic(i + +b.dataset.i)}</div>`).join("")}</div>`; });
};
$("kfam").onclick = e => { const b = e.target.closest("button"); if (b) { choose(b.dataset.k); up(); } };
$("kmode").onclick = e => { const b = e.target.closest("button"); if (!b) return; mode = b.dataset.m; drop(); draw(true, true); };
for (const i of ["kn", "ka"]) $(i).oninput = () => draw(true, true);
for (const i of ["ks", "kr", "k1", "k2"]) $(i).oninput = () => draw(false, true);
$("ksay").onclick = e => Cart.copy(e.currentTarget, say());

/* ── 내 사진: 휴대폰 사진은 커서 화면용으로 줄입니다 ── */
function drop() { mine.forEach(m => URL.revokeObjectURL(m.url)); mine = []; $("kfile").value = ""; $("kmsg").textContent = ""; }
async function shrink(file) {
  const im = new Image(), src = URL.createObjectURL(file);
  try {
    im.src = src; await im.decode();
    const s = Math.min(1, 1000 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, "image/webp", .85));
    return { url: URL.createObjectURL(blob || file), name: file.name };
  } finally { URL.revokeObjectURL(src); }
}
$("kfile").onchange = async e => {
  const files = [...e.target.files].slice(0, 12), extra = e.target.files.length - files.length;
  if (!files.length) return;
  $("kmsg").textContent = "사진을 준비하는 중";
  const got = (await Promise.allSettled(files.map(shrink))).filter(r => r.status === "fulfilled").map(r => r.value), bad = files.length - got.length;
  drop();
  if (!got.length) { $("kmsg").textContent = "열 수 있는 사진이 없습니다. JPG나 PNG로 다시 골라 주세요."; return draw(true); }
  mine = got;
  $("kmsg").textContent = `사진 ${got.length}장을 넣었습니다.${bad ? ` ${bad}장은 열지 못했습니다.` : ""}${extra > 0 ? " 한 번에 12장까지 볼 수 있습니다." : ""} 사진은 이 기기 밖으로 나가지 않습니다.`;
  draw(true, true);
};
$("kclr").onclick = () => { drop(); draw(true, true); };

/* ── 무엇을 보여 줄지에 맞춰 ── */
const WHEN = [
["사진, 작품", "회전목마나 커버플로", "그림 자체가 주인공일 때는 입체로 도는 쪽이 눈길을 끕니다. 글이 많으면 기울어진 장은 읽기 어려우니 그림 위주로 넣으세요.", ["ring", "coverflow"]],
["후기, 추천 글", "카드 더미나 양옆 살짝 보이기", "한 번에 한 장을 정면으로 보여 주어야 글을 읽을 수 있습니다. 다 읽기 전에 넘어가지 않게 자동 넘김은 끄는 편이 좋습니다.", ["stack", "peek"]],
["로고, 함께한 곳", "끝없이 흐르기", "하나하나 누를 필요가 없고 많다는 느낌만 주면 될 때 알맞습니다.", ["marquee"]],
["첫 화면 배경", "겹쳐 바뀌기", "글자 뒤에서 조용히 바뀌어야 합니다. 세 장 안팎, 5초 이상 간격을 권합니다.", ["fade"]],
["꼭 비교해야 하는 것", "캐러셀 대신 그리드", "요금제나 상품 비교처럼 나란히 보아야 하는 내용은 숨기지 마세요. 첫 장 뒤의 내용은 보지 않고 지나가는 사람이 많습니다.", []]
];
function when(i) {
  for (const b of $("kwhen").children) b.setAttribute("aria-pressed", +b.dataset.i === i);
  const [, n, d, l] = WHEN[i];
  $("kans").innerHTML = `<h3>${n}</h3><p>${d}</p>${l.length ? `<div class="acts" style="margin-top:14px">${l.map(k => `<button data-k="${k}">${find(k).name} 보기</button>`).join("")}</div>` : ""}`;
}
$("kwhen").innerHTML = WHEN.map(([n], i) => `<button data-i="${i}">${n}</button>`).join("");
$("kwhen").onclick = e => { const b = e.target.closest("button"); if (b) when(+b.dataset.i); };
$("kans").onclick = e => { const b = e.target.closest("[data-k]"); if (b) { choose(b.dataset.k); up(); } };
when(0);

const was = Cart.store("carousel");
if (was) { if (was.mode === "card") mode = "card"; ["kn", "ka", "ks", "kr"].forEach((i, n) => { if (was.v?.[n] != null) $(i).value = was.v[n]; }); }
choose(was?.id || "ring");
Cart.bind($("kpick"), item);
}
