/* 효과 모음 탭을 만드는 공통 틀.
   항목 모양: { id, n 이름, u 쓰임, p 프롬프트, h HTML, c CSS, j 동작(root => {...}), lib 함께 내보낼 도우미, t 작은 칸에만 보일 HTML }
   CSS에서 쓰는 색: --a 강조, --b 둘째 색, --ink 글자, --bg 바탕.  높이: var(--vh,100vh) */
const Catalog = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const VARS = [["a", "강조색"], ["b", "둘째 색"], ["ink", "글자색"], ["bg", "배경"]];
  const views = {};

  /* 한 줄로 쓴 CSS를 읽기 좋게 */
  function tidy(css) {
    let d = 0, out = "", q = "", par = 0;
    for (const ch of css.replace(/\s*\n\s*/g, " ").trim()) {
      if (q) { out += ch; if (ch === q) q = ""; continue; }
      if (ch === '"' || ch === "'") { q = ch; out += ch; continue; }
      if (ch === "(") par++; if (ch === ")") par--;
      if (ch === "{") { d++; out = out.trimEnd() + " {\n" + "  ".repeat(d); }
      else if (ch === "}") { d--; out = out.trimEnd() + "\n" + "  ".repeat(d) + "}\n" + "  ".repeat(d); }
      else if (ch === ";" && !par) out += ";\n" + "  ".repeat(d);
      else out += ch;
    }
    return out.replace(/\n\s*\n/g, "\n").trim();
  }
  const base = "*{box-sizing:border-box}";
  const guard = "@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}";

  function code(x, col) {
    const v = VARS.filter(([k]) => x.lib || (x.c + x.h).includes(`--${k}`)).map(([k]) => `--${k}:${col[k]}`).join(";");
    return `<style>\n${tidy((v ? `:root{${v}}` : "") + base + x.c)}\n/* 움직임 줄이기를 켠 사람에게는 멈춰 보입니다 */\n${tidy(guard)}\n</style>\n\n${x.h.trim()}${x.j ? `\n\n<script>\n(${x.j.toString()})(document${x.lib ? `, ${x.lib.toString()}` : ""})\n</script>` : ""}`;
  }

  /* 그림자 방 안에 그려서 다른 효과와 CSS가 섞이지 않게 합니다 */
  function put(host, x, col, opt, small) {
    const r = host.shadowRoot || host.attachShadow({ mode: "open" });
    const Z = { buttons: [1.22, 1.9], cards: [.98, 1.5], party: [1.1, 1.6], popups: [1.02, 1.2], charts: [.82, 1.4], states: [.66, 1.15], start: [1, 1.7] }[opt.key] || [1, 1], zoom = small ? ({ star: .9, code: 1.05, dock: .88 })[x.id] || Z[0] : Math.max(1, Math.min(Z[1], host.clientWidth / 400, (host.clientHeight || 500) / 330));
    const h = host.clientHeight || 230, html = small && x.t ? x.t : x.h;
    r.innerHTML = `<style>:host{${VARS.map(([k]) => `--${k}:${col[k]}`).join(";")};--vh:${h}px;display:block;height:100%;background:var(--bg);color:var(--ink);font:500 ${small ? opt.size || 13 : opt.big || 16}px/1.6 "Pretendard Variable","Gothic A1",sans-serif;word-break:keep-all}${base}
.fx-view{height:100%;overflow:hidden auto;scrollbar-width:none;overscroll-behavior:${small ? "auto" : "contain"};position:relative}.fx-mid{height:100%;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:${small ? 10 : 24}px;zoom:${zoom}}.fx-full{height:100%;position:relative;overflow:hidden}
${Play.soft(x.c)}${opt.key === "buttons" ? ".bt,.fb button,.sg label{white-space:nowrap}" : ""}${guard}</style><div class="${opt.wrap}">${!small && x.t ? `<div style="zoom:1.5;display:grid;place-items:center;width:100%;margin-bottom:14px">${x.t}</div>` : ""}${html}</div>`;
    if (x.j && !(small && x.t)) try { x.j(r, x.lib); } catch (e) { console.error(x.id, e); }
    if (opt.loop && !calm.matches) { const el = r.lastElementChild; setTimeout(() => { if (el.isConnected) put(host, x, col, opt, small); }, opt.loop); }
    const again = Play.AGAIN[opt.key]?.[x.id];
    if (again && !calm.matches) { const el = r.lastElementChild; setTimeout(() => { if (el.isConnected) put(host, x, col, opt, small); }, again); }
    Play.run(host, opt.key, x.id, !small);
    if (opt.wrap === "fx-view" && !calm.matches) roll(r.lastElementChild);
  }
  /* 작은 칸은 저절로 오르내립니다 */
  function roll(v) {
    let t0 = performance.now();
    let hold = 0; for (const n of ["wheel", "pointerdown", "touchmove", "keydown"]) v.addEventListener(n, () => { hold = performance.now() + 5000; }, { passive: true });
    const go = now => {
      if (!v.isConnected) return;
      if (now < hold) { t0 = now - 300; return requestAnimationFrame(go); }
      const max = v.scrollHeight - v.clientHeight, T = Math.max(2600, max * 6.5), p = ((now - t0) / T) % 2.3;
      const q = p < 1 ? p : p < 1.15 ? 1 : p < 2.15 ? 2.15 - p : 0;
      v.scrollTop = max * (q < .5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q));
      requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  }

  const find = (key, id) => views[key].fams.flatMap(f => f.items).find(y => y.id === id);
  return { views, esc, code: (key, id, pal) => code(find(key, id), pal), tile: (host, key, id, pal, big) => put(host, find(key, id), pal, views[key], !big), add(key, o) { views[key] = { key, wrap: "fx-mid", ...o }; } };
})();
/* 묶음 색: 바탕, 글자, 강조, 둘째 색 */
const PAL = {
  white: { bg: "#ffffff", ink: "#14120f", a: "#ff4b2b", b: "#1f3bff" }, ink: { bg: "#14120f", ink: "#ffffff", a: "#ffd84d", b: "#ff4b2b" },
  sun: { bg: "#ffd84d", ink: "#14120f", a: "#ff4b2b", b: "#1f3bff" }, sky: { bg: "#a9dcff", ink: "#14120f", a: "#1f3bff", b: "#ff4b2b" },
  pink: { bg: "#ffc2d9", ink: "#14120f", a: "#ff4b2b", b: "#1f3bff" }, blue: { bg: "#1f3bff", ink: "#ffffff", a: "#ffd84d", b: "#ff8fab" }
};
/* 예시 그림 */
const IMG = n => `<svg class="im" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="사진 자리">${[
  `<rect width="400" height="260" fill="#a9dcff"/><circle cx="300" cy="78" r="38" fill="#ffd84d"/><path d="M0 170Q90 90 190 155T400 120V260H0z" fill="#5a70ff"/><path d="M0 215Q130 150 250 205T400 190V260H0z" fill="#1f3bff"/>`,
  `<rect width="400" height="260" fill="#ffd84d"/><rect x="60" y="60" width="110" height="160" rx="10" fill="#ff4b2b"/><circle cx="240" cy="150" r="66" fill="#14120f"/><rect y="214" width="400" height="46" fill="#8c2f39"/>`,
  `<rect width="400" height="260" fill="#ffc2d9"/><path d="M200 230V120" stroke="#14120f" stroke-width="7"/><path d="M200 160Q120 160 108 78Q192 84 200 160zM200 132Q280 132 294 54Q206 56 200 132z" fill="#1c6335"/><path d="M152 200H248L236 254H164z" fill="#ff4b2b"/>`,
  `<rect width="400" height="260" fill="#141a4a"/><circle cx="290" cy="70" r="34" fill="#fff4c9"/><path d="M0 120Q50 92 100 120T200 120T300 120T400 120V260H0z" fill="#2c357f"/><path d="M0 180Q50 150 100 180T200 180T300 180T400 180V260H0z" fill="#5a70ff"/><path d="M150 150H214L198 176H166zM180 146V78L216 138z" fill="#ffd84d"/>`][n % 4]}</svg>`;
