/* 미리보기 자동 재생: 마우스 화살표가 움직이며 올리고, 누르고, 적는 모습을 보여 줍니다.
   사람이 직접 만지면 잠시 멈추고, 움직임 줄이기를 켜면 재생하지 않습니다 */
const Play = (() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)"), ARROW = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 3l14.500 7.600-6.200 1.800-3 5.900z" fill="#fff" stroke="#111" stroke-width="1.600" stroke-linejoin="round"/></svg>`.replace(/(\.\d)00\b/g, "$1");
  /* 효과 코드의 :hover 같은 조건을 클래스로도 켤 수 있게 바꿉니다 */
  const soft = css => css.replace(/(?<!hover):hover\b/g, ":is(:hover,.p-hover)").replace(/:active\b/g, ":is(:active,.p-press)").replace(/:focus-within\b/g, ":is(:focus-within,.p-focus)").replace(/:focus(?!-)/g, ":is(:focus,.p-focus)");

  const H = (s, ms = 1500) => async p => { for (const e of p.all(s)) { await p.to(e); p.cls(e, "p-hover", true); await p.wait(ms); p.cls(e, "p-hover", false); await p.wait(250); } await p.out(); };
  const T = (s, ms = 1900) => async p => { for (const e of p.all(s)) { await p.to(e); await p.tap(e); await p.wait(ms); } await p.out(); };
  const M = (s, ms = 3600) => async p => { const e = p.one(s); await p.roam(e, ms); await p.out(); };
  const W = (s, text, after) => async p => { const e = p.one(s); await p.to(e); p.cls(e, "p-focus", true); await p.wait(300); await p.type(e, text); await p.wait(900); if (after) await after(p, e); await p.wait(500); p.cls(e, "p-focus", false); p.fill(e, ""); await p.out(); };
  /* 마우스 효과: 커서가 쉬지 않고 돌아다닙니다. 모양을 바꾸는 효과에서는 화살표를 숨깁니다 */
  const BARE = ["ring", "invert", "blob", "goo", "cross", "arrow", "name", "hint", "orbit", "snap", "target", "clock", "echo", "snake", "lens", "shade"];
  const tour = s => async p => { const l = p.all(s); for (const e of l) { const r = e.getBoundingClientRect(); await p.glide(p.one(".ms"), r.left + r.width * .5, r.top + r.height * .55, 620); await p.glide(p.one(".ms"), r.left + r.width * .62, r.top + r.height * .45, 800); const b = p.one(".ms").getBoundingClientRect(); await p.glide(p.one(".ms"), b.left + b.width * (.2 + .6 * Math.random()), b.top + b.height * .84, 560); } };
  const WANDER = {
    all: async p => { const e = p.one(".ms"); for (let i = 0; i < 400; i++) { const r = e.getBoundingClientRect(), a = performance.now() / 780; p.move(e, r.left + r.width * (.5 + .36 * Math.sin(a) + .06 * Math.sin(a * 2.7)), r.top + r.height * (.5 + .33 * Math.sin(a * 1.63 + 1))); await p.wait(16); } },
    ring: tour("button"), snap: tour("button"), target: tour("button"), hint: tour("[data-t]"), peek: tour("li"),
    click: async p => { const e = p.one(".ms"), r = e.getBoundingClientRect(); for (const [x, y] of [[.3, .35], [.68, .3], [.5, .65]]) { await p.glide(e, r.left + r.width * x, r.top + r.height * y, 420); p.do(() => e.dispatchEvent(new PointerEvent("pointerdown", { clientX: p.x, clientY: p.y, bubbles: true }))); await p.press(); await p.wait(420); } },
    duck: async p => { const e = p.one(".ms"); for (const [x, y] of [[.2, .3], [.8, .4], [.3, .75], [.75, .72]]) { const r = e.getBoundingClientRect(); await p.glide(e, r.left + r.width * x, r.top + r.height * y, 600); await p.wait(1500); } } };
  const PLAY = {
    buttons: { lift: H(".bt"), sweep: H(".bt"), bloom: H(".bt"), shine: H(".bt"), draw: H(".bt"), roll: H(".bt"), arrow: H(".bt"), under: H(".lk"), bell: H(".bt"),
      press: T(".bt", 700), neo: async p => { const e = p.one(".bt"); await p.to(e); p.cls(e, "p-hover", true); await p.wait(600); await p.tap(e, 320); await p.wait(500); p.cls(e, "p-hover", false); await p.out(); },
      jelly: T(".bt", 1100), burst: T(".bt", 1100), load: T(".bt", 3600), fill: T(".bt", 4200), copy: T(".bt"), like: T(".hk", 1500), follow: T(".bt", 1500), fab: T(".fb>button", 1700),
      ripple: async p => { const e = p.one(".bt"); for (const k of [.25, .7]) { await p.to(e, k); p.ev(e, "pointerdown", k); await p.press(); await p.wait(800); } await p.out(); },
      magnet: M(".mg"), spot: M(".bt"),
      hold: async p => { const e = p.one(".bt"); await p.to(e); p.cur.classList.add("dn"); p.ev(e, "pointerdown"); await p.wait(500); p.ev(e, "pointerup"); p.cur.classList.remove("dn"); await p.wait(700); p.cur.classList.add("dn"); p.ev(e, "pointerdown"); await p.wait(1150); p.ev(e, "pointerup"); p.cur.classList.remove("dn"); await p.wait(1700); await p.out(); },
      slide: async p => { const e = p.one("button"), w = p.one(".sl").getBoundingClientRect().width; await p.to(e); const r = e.getBoundingClientRect(), x = r.left + r.width / 2; p.ev(e, "pointerdown"); p.cur.classList.add("dn"); for (let i = 0; i <= 30; i++) { p.at(x + i / 30 * w, r.top + r.height / 2); p.ev(e, "pointermove", .5, x + i / 30 * w); await p.wait(24); } p.ev(e, "pointerup"); p.cur.classList.remove("dn"); await p.wait(2000); await p.out(); },
      switch: T("input", 1100), night: T(".nt", 1500), check: T("input", 1300), todo: T("input", 900), seg: T("input", 900), chip: T("input", 800),
      star: async p => { const l = p.all("label").reverse(); for (const e of l.slice(0, 4)) { await p.to(e); p.cls(e, "p-hover", true); await p.wait(160); p.cls(e, "p-hover", false); } await p.tap(l[3]); await p.wait(1300); await p.out(); },
      num: async p => { const [a, b] = p.all("button"); for (const e of [b, b, b, a, a, a]) { await p.to(e); await p.tap(e); await p.wait(380); } await p.out(); },
      range: async p => { const e = p.one("input"); await p.to(e); for (let i = 0; i < 64; i++) { e.value = 5 + 4.8 * Math.sin(i / 10); p.input(e); const r = e.getBoundingClientRect(); p.at(r.left + r.width * e.value / 10, r.top + r.height / 2); await p.wait(45); } await p.out(); },
      float: W("input", "김하늘"), line: W("input", "바다로 12"), valid: W("input", "하늘"), find: W("input", "바다 여행"), pass: W("input", "Haneul-2026!"), grow: W("textarea", "좋은 글입니다.\n저도 다녀왔습니다.\n또 가고 싶습니다."), limit: async p => { const e = p.one("textarea"), was = e.value; await p.to(e); for (const c of " 아침마다 바다를 걷고 저녁에는 글을 쓰며 지냅니다. 놀러 오세요.") { if (e.value.length >= 60) break; e.value += c; p.input(e); await p.wait(70); } await p.wait(1200); e.value = was; p.input(e); await p.out(); },
      shake: async p => { const b = p.one("button"); await p.to(b); await p.press(); p.do(() => p.one("form").dispatchEvent(new Event("submit", { cancelable: true }))); await p.wait(2200); await p.out(); },
      code: async p => { const l = p.all("input"); await p.to(l[0]); for (let i = 0; i < 6; i++) { l[i].value = "284106"[i]; p.input(l[i]); await p.wait(260); } await p.wait(1200); for (const e of l) { e.value = ""; } await p.out(); },
      tags: async p => { const e = p.one("input"); await p.to(e); const had = p.all("button").length; for (const w of ["여행", "책"]) { await p.type(e, w); await p.wait(250); e.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true })); await p.wait(450); } await p.wait(900); for (const b of p.all("button").slice(had).reverse()) { p.do(() => b.click()); await p.wait(300); } await p.out(); },
      drop: async p => { const e = p.one(".dz"); await p.to(e); e.classList.add("over"); await p.wait(1600); e.classList.remove("over"); const s = p.one("span"), was = s.textContent; s.textContent = "봄 소풍 사진.jpg"; await p.wait(1300); s.textContent = was; await p.out(); } },
    cards: { lift: H(".cd"), zoom: H(".cd", 1900), gray: H(".cd"), bar: H(".cd"), sweep: H(".cd"), up: H(".cd", 2000), door: H(".cd", 2000), peel: H(".cd"), fan: H(".fn", 1900), dim: H(".cd", 900), tilt: M(".cd"), glare: M(".cd"), holo: M(".cd"), spot: M(".cd"), edge: M(".cd"), flip: T(".fp", 1700), open: T(".cd button", 1900),
      compare: async p => { const e = p.one("input"); for (let i = 0; i < 80; i++) { e.value = 50 + 40 * Math.sin(i / 12); p.input(e); const r = e.getBoundingClientRect(); p.at(r.left + r.width * e.value / 100, r.top + r.height / 2); await p.wait(45); } await p.out(); } },
    popups: { tour: T("button", 1500), burger: T("button", 1900), context: async p => { const e = p.one(".cx"); await p.to(e, .4); const r = p.cur.getBoundingClientRect(); p.do(() => e.dispatchEvent(new MouseEvent("contextmenu", { clientX: p.x, clientY: p.y, bubbles: true, cancelable: true }))); await p.press(); await p.wait(1800); const u = p.one("ul"); if (u) u.hidden = true; await p.out(); }, dock: M(".dk"), tabs: T("[role=tab]", 1200), acc: T("button", 1300), tip: H(".tp button", 900), help: T("button", 1700), card: H("a", 1900) },
    backdrop: { light: M(".bg", 5200), depth: M(".bg", 5200), net: M(".bg", 6000), trail: M(".bg", 5200), dotwave: M(".bg", 5200), tile: async p => { const g = p.all(".gr b"); for (const i of [27, 68]) { if (!g[i]) break; await p.to(g[i]); await p.tap(g[i]); await p.wait(1500); } await p.out(); } },
    party: {},
    cursor: Object.fromEntries(["ring", "invert", "blob", "goo", "cross", "arrow", "name", "hint", "orbit", "snap", "target", "clock", "comet", "rainbow", "strings", "echo", "pixel", "ink", "brush", "photo", "text", "snake", "foot", "water", "balloon", "dust", "spark", "soap", "smoke", "click", "note", "eyes", "lens", "xray", "scratch", "push", "weight", "shade", "needle", "bend", "peek", "duck", "glow"].map(id => [id, WANDER[id] || WANDER.all])) };
  const AGAIN = { popups: { notice: 3400 } };

  async function run(host, m, id, big) {
    if (calm.matches) return;
    const root = host.shadowRoot, fn = m === "party" ? (["ping"].includes(id) ? null : T("[data-go]", ["undo", "toast"].includes(id) ? 3600 : 2600)) : PLAY[m]?.[id];
    if (!fn) return;
    const cur = document.createElement("div"); cur.className = "cur"; cur.innerHTML = ARROW; host.append(cur);
    const slot = document.createElement("slot"); root.append(slot);
    const token = root.firstElementChild, box = host.closest(".pv"), alive = () => host.isConnected && root.firstElementChild === token;
    let busy = false, hold = 0;
    const stop = () => { hold = performance.now() + (matchMedia("(hover:hover)").matches ? 900 : 6000); cur.style.opacity = 0; root.querySelectorAll(".p-hover,.p-press,.p-focus").forEach(e => e.classList.remove("p-hover", "p-press", "p-focus")); };
    box.addEventListener("pointermove", e => { if (e.isTrusted) stop(); }); box.addEventListener("pointerdown", e => { if (e.isTrusted) stop(); }); box.addEventListener("focusin", e => { if (e.isTrusted && box.matches(":focus-within")) stop(); });
    class Off extends Error {}
    const wait = ms => new Promise((ok, no) => setTimeout(() => !alive() || performance.now() < hold ? no(new Off()) : ok(), ms));
    const p = { cur, x: 0, y: 0, wait,
      one: s => root.querySelector(s), all: s => [...root.querySelectorAll(s)],
      at(x, y) { const r = host.getBoundingClientRect(); p.x = x; p.y = y; cur.style.transform = `translate(${x - r.left}px,${y - r.top}px)`; },
      async to(e, k = .5) { if (!e) throw new Off(); const r = e.getBoundingClientRect(); cur.style.transition = ""; cur.style.opacity = 1; p.at(r.left + r.width * k, r.top + r.height * (r.height > 120 ? .55 : .62)); await wait(520); },
      /* 초점을 옮기는 효과가 화면의 초점을 빼앗지 않게 합니다 */
      do(f) { const had = document.activeElement, P = HTMLElement.prototype, E = Element.prototype, a = P.focus, b = E.setPointerCapture, n = navigator.clipboard?.writeText; P.focus = () => {}; E.setPointerCapture = () => {}; if (n) try { navigator.clipboard.writeText = async () => {}; } catch {} try { f(); } catch {} finally { P.focus = a; if (document.activeElement === host && had !== host) { root.activeElement?.blur(); if (had !== document.body) had.focus({ preventScroll: true }); } E.setPointerCapture = b; if (n) try { delete navigator.clipboard.writeText; } catch {} } },
      async press() { cur.classList.add("dn"); await wait(150); cur.classList.remove("dn"); },
      async tap(e, ms = 130) { p.cls(e, "p-press", true); cur.classList.add("dn"); await wait(ms); p.do(() => e.click()); p.cls(e, "p-press", false); cur.classList.remove("dn"); },
      cls(e, c, on) { for (let x = e; x && x !== root; x = x.parentElement) x.classList.toggle(c, on); },
      ev(e, t, k = .5, x) { const r = e.getBoundingClientRect(); p.do(() => e.dispatchEvent(new PointerEvent(t, { clientX: x ?? r.left + r.width * k, clientY: r.top + r.height / 2, pointerId: 1, bubbles: true, cancelable: true }))); },
      input(e) { p.do(() => { e.dispatchEvent(new Event("input", { bubbles: true })); }); },
      fill(e, v) { e.value = v; p.input(e); },
      async type(e, t) { for (const c of t) { e.value += c; p.input(e); await wait(95); } },
      async roam(e, ms) { await p.to(e); p.cls(e, "p-hover", true); cur.style.transition = "opacity .2s"; const t0 = performance.now(); while (performance.now() - t0 < ms) { const r = e.getBoundingClientRect(), a = (performance.now() - t0) / 620, x = r.left + r.width * (.5 + .4 * Math.sin(a)), y = r.top + r.height * (.5 + .34 * Math.sin(a * 1.7)); p.at(x, y); p.do(() => e.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, pointerId: 1, bubbles: true }))); await wait(33); } p.do(() => e.dispatchEvent(new PointerEvent("pointerleave"))); p.cls(e, "p-hover", false); cur.style.transition = ""; },
      move(e, x, y) { cur.style.transition = "opacity .2s"; cur.style.opacity = BARE.includes(id) ? 0 : 1; p.at(x, y); e.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, pointerId: 1, bubbles: true })); },
      async glide(e, x, y, ms) { const b = e.getBoundingClientRect(), fx = p.x || b.left + b.width / 2, fy = p.y || b.top + b.height / 2, t0 = performance.now(); for (;;) { const k = Math.min(1, (performance.now() - t0) / ms), q = k * k * (3 - 2 * k); p.move(e, fx + (x - fx) * q, fy + (y - fy) * q); if (k >= 1) break; await wait(16); } },
      async out() { cur.style.opacity = 0; await wait(big ? 900 : 1200); } };
    await new Promise(r => setTimeout(r, big ? 500 : 300 + Math.random() * 1300));
    while (alive()) {
      if (performance.now() < hold) { await new Promise(r => setTimeout(r, 300)); continue; }
      try { await fn(p); } catch (e) { if (!(e instanceof Off)) { console.error(m, id, e); return; } root.querySelectorAll(".p-hover,.p-press,.p-focus").forEach(x => x.classList.remove("p-hover", "p-press", "p-focus")); cur.classList.remove("dn"); cur.style.opacity = 0; }
      await new Promise(r => setTimeout(r, 120));
    }
  }
  return { run, soft, AGAIN };
})();
