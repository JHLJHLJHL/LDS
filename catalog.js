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
    const Z = { buttons: [1.22, 1.9], cards: [.98, 1.5], party: [1.1, 1.6], popups: [1.02, 1.2], charts: [.82, 1.4], states: [.66, 1.15], start: [1, 1.7] }[opt.key] || [1, 1], zoom = small ? (({ star: .9, code: 1.05, dock: .88 })[x.id] || Z[0]) * Math.max(.55, Math.min(1, (host.clientHeight || 230) / 230)) : Math.max(1, Math.min(Z[1], host.clientWidth / 400, (host.clientHeight || 500) / 330));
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
const IMG = n => `<svg class="im" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${["등대가 있는 아침 바다", "과일 가게 차양", "창가의 화분과 고양이", "밤 골목"][n % 4]}">${[
  `<rect width="400" height="260" fill="#f4b183"/><rect y="70" width="400" height="50" fill="#f7c59b"/><circle cx="118" cy="150" r="46" fill="#fff1c7"/><rect y="150" width="400" height="110" fill="#1d5c74"/><rect x="88" y="160" width="64" height="4" rx="2" fill="#f7c59b"/><rect x="100" y="172" width="38" height="4" rx="2" fill="#f7c59b"/><rect x="72" y="186" width="30" height="4" rx="2" fill="#f7c59b"/><rect x="132" y="190" width="24" height="4" rx="2" fill="#f7c59b"/><rect x="96" y="206" width="44" height="4" rx="2" fill="#f7c59b"/><path d="M250 260L262 196Q300 170 352 184L400 172V260Z" fill="#17323f"/><path d="M304 184L312 74H334L342 184Z" fill="#fbf4e6"/><path d="M309 116h28l1 20h-30z" fill="#d8472f"/><rect x="310" y="58" width="26" height="16" fill="#17323f"/><path d="M306 58L323 44L340 58Z" fill="#d8472f"/><rect x="317" y="62" width="12" height="10" fill="#ffcf5c"/><path d="M180 214H232L222 228H190Z" fill="#fbf4e6"/><path d="M205 212V176L228 210Z" fill="#d8472f"/>`,
  `<rect width="400" height="260" fill="#2f6b4f"/><path d="M0 0H50V54Q25 82 0 54Z" fill="#d8472f"/><path d="M50 0H100V54Q75 82 50 54Z" fill="#f6efe0"/><path d="M100 0H150V54Q125 82 100 54Z" fill="#d8472f"/><path d="M150 0H200V54Q175 82 150 54Z" fill="#f6efe0"/><path d="M200 0H250V54Q225 82 200 54Z" fill="#d8472f"/><path d="M250 0H300V54Q275 82 250 54Z" fill="#f6efe0"/><path d="M300 0H350V54Q325 82 300 54Z" fill="#d8472f"/><path d="M350 0H400V54Q375 82 350 54Z" fill="#f6efe0"/><rect x="28" y="168" width="344" height="92" fill="#8a5a34"/><rect x="28" y="168" width="344" height="12" fill="#a8744a"/><circle cx="66" cy="150" r="20" fill="#f0921e"/><circle cx="60" cy="143" r="5" fill="#ffc065"/><circle cx="102" cy="150" r="20" fill="#f0921e"/><circle cx="96" cy="143" r="5" fill="#ffc065"/><circle cx="138" cy="150" r="20" fill="#f0921e"/><circle cx="132" cy="143" r="5" fill="#ffc065"/><circle cx="84" cy="120" r="20" fill="#f0921e"/><circle cx="78" cy="113" r="5" fill="#ffc065"/><circle cx="120" cy="120" r="20" fill="#f0921e"/><circle cx="114" cy="113" r="5" fill="#ffc065"/><circle cx="102" cy="92" r="20" fill="#f0921e"/><circle cx="96" cy="85" r="5" fill="#ffc065"/><circle cx="190" cy="150" r="18" fill="#c2303a"/><path d="M190 133q3-10 11-11" stroke="#f6efe0" stroke-width="3" fill="none"/><circle cx="224" cy="150" r="18" fill="#c2303a"/><path d="M224 133q3-10 11-11" stroke="#f6efe0" stroke-width="3" fill="none"/><circle cx="207" cy="121" r="18" fill="#c2303a"/><path d="M207 104q3-10 11-11" stroke="#f6efe0" stroke-width="3" fill="none"/><path d="M262 168Q250 112 306 108Q366 110 356 168Z" fill="#f2c14e"/><path d="M286 116Q292 140 288 168M322 112Q334 138 330 168" stroke="#c98f22" stroke-width="5" fill="none"/><rect x="146" y="196" width="108" height="42" rx="4" fill="#f6efe0"/><rect x="160" y="208" width="80" height="6" rx="3" fill="#2f6b4f"/><rect x="172" y="222" width="56" height="5" rx="2.5" fill="#d8472f"/>`,
  `<rect width="400" height="260" fill="#c8506e"/><rect x="66" y="20" width="268" height="196" fill="#f6efe0"/><rect x="78" y="32" width="244" height="172" fill="#8fc7d8"/><path d="M78 170Q140 120 210 160T322 140V204H78Z" fill="#4f8f7a"/><circle cx="276" cy="72" r="20" fill="#fff1c7"/><rect x="196" y="32" width="8" height="172" fill="#f6efe0"/><rect y="204" width="400" height="56" fill="#7a2f45"/><rect x="52" y="200" width="296" height="16" fill="#f6efe0"/><path d="M104 200L96 156H152L144 200Z" fill="#d97a3c"/><path d="M124 156Q96 130 86 92Q122 108 124 156ZM124 156Q128 100 152 78Q166 122 124 156ZM124 156Q146 134 176 130Q162 160 124 156Z" fill="#1f5c43"/><path d="M240 200Q232 154 262 146L258 122L272 134H290L304 122L300 148Q322 164 316 200Z" fill="#23202b"/><circle cx="270" cy="150" r="3" fill="#ffcf5c"/><circle cx="291" cy="150" r="3" fill="#ffcf5c"/><path d="M314 196Q350 196 340 160" stroke="#23202b" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  `<rect width="400" height="260" fill="#1b2150"/><circle cx="30" cy="30" r="2" fill="#dfe6ff"/><circle cx="88" cy="58" r="1.5" fill="#dfe6ff"/><circle cx="150" cy="24" r="2" fill="#dfe6ff"/><circle cx="214" cy="70" r="1.5" fill="#dfe6ff"/><circle cx="262" cy="30" r="2" fill="#dfe6ff"/><circle cx="372" cy="96" r="1.5" fill="#dfe6ff"/><circle cx="120" cy="96" r="1.5" fill="#dfe6ff"/><circle cx="350" cy="26" r="2" fill="#dfe6ff"/><circle cx="322" cy="66" r="30" fill="#fff1c7"/><circle cx="336" cy="56" r="26" fill="#1b2150"/><path d="M0 150L44 118L88 150V260H0Z" fill="#3b3f86"/><rect x="100" y="164" width="76" height="96" fill="#54478f"/><path d="M92 164H184L172 144H104Z" fill="#c2566b"/><path d="M220 260V142L262 110L304 142V260Z" fill="#2f6e86"/><rect x="314" y="180" width="86" height="80" fill="#3b3f86"/><rect x="36" y="176" width="9" height="12" fill="#ffcf5c"/><rect x="56" y="176" width="9" height="12" fill="#ffcf5c"/><rect x="36" y="200" width="9" height="12" fill="#ffcf5c"/><rect x="118" y="190" width="9" height="12" fill="#ffcf5c"/><rect x="138" y="214" width="9" height="12" fill="#ffcf5c"/><rect x="236" y="168" width="9" height="12" fill="#ffcf5c"/><rect x="256" y="168" width="9" height="12" fill="#ffcf5c"/><rect x="256" y="192" width="9" height="12" fill="#ffcf5c"/><rect x="330" y="202" width="9" height="12" fill="#ffcf5c"/><rect x="350" y="202" width="9" height="12" fill="#ffcf5c"/><rect y="236" width="400" height="24" fill="#0e1230"/><rect x="194" y="150" width="5" height="90" fill="#0e1230"/><circle cx="196.5" cy="148" r="11" fill="#ffcf5c"/>`][n % 4]}</svg>`;
