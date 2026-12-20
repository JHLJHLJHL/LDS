/* textfx-icons 0.1 — 답변 생성 중 아이콘과 상태 줄
   HTML
     <span data-fx-icon="spark"></span>
   JS
     const s = FXIcons.status(el, { icon: "spark", words: ["생각하는 중", "살펴보는 중"], every: 3.5, time: true })
     s.set("파일 읽는 중", "search")   문구와 아이콘 바꾸기
     s.done("완료")  /  s.fail("연결이 끊겼습니다")
     FXIcons.frames.braille            { frames: [...], ms: 80 } 터미널 프로그램에서도 사용 가능
   상태 줄의 글자 쉬머에는 textfx.css가 필요합니다. */
(() => {
  const swing = s => { const a = [...s]; return [...a, ...a.slice(1, -1).reverse()]; };

  /* ── 글자로 만든 것 ── */
  const frames = {
    spark:   { frames: swing("·✧✦✶✷✸"), ms: 130, still: 3 },
    braille: { frames: [..."⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏"], ms: 80 },
    orbit8:  { frames: [..."⣾⣽⣻⢿⡿⣟⣯⣷"], ms: 80 },
    line:    { frames: [..."|/-\\"], ms: 120, still: 1 },
    level:   { frames: swing("▁▂▃▄▅▆▇█"), ms: 80, still: 4 },
    moon:    { frames: [..."◐◓◑◒"], ms: 140 },
    corner:  { frames: [..."▖▘▝▗"], ms: 130 },
    jamo:    { frames: [..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"], ms: 130 }
  };
  if (typeof document === "undefined") { if (typeof module !== "undefined") module.exports = { frames }; return; }

  /* ── 5×5 점 격자: (가로, 세로, 초) → 밝기 ── */
  const ROUND = [], SPIRAL = [];
  for (let i = 0; i < 4; i++) ROUND.push([i, 0]);
  for (let i = 0; i < 4; i++) ROUND.push([4, i]);
  for (let i = 4; i > 0; i--) ROUND.push([i, 4]);
  for (let i = 4; i > 0; i--) ROUND.push([0, i]);
  { let x = 0, y = 0, dx = 1, dy = 0; const seen = new Set();
    for (let i = 0; i < 25; i++) {
      SPIRAL.push([x, y]); seen.add(x + "," + y);
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx > 4 || ny > 4 || seen.has(nx + "," + ny)) [dx, dy] = [-dy, dx];
      x += dx; y += dy;
    } }
  const at = (list, x, y) => list.findIndex(p => p[0] === x && p[1] === y);
  const HEART = ["01010", "11111", "11111", "01110", "00100"];
  const grid = {
    ripple:  (x, y, t) => .5 + .5 * Math.cos(Math.hypot(x - 2, y - 2) * 1.9 - t * 5),
    snake:   (x, y, t) => { const i = at(ROUND, x, y); return i < 0 ? 0 : 1 - ((t * 13 - i) % 16 + 16) % 16 / 8; },
    scan:    (x, y, t) => 1 - Math.abs(x - (2 - 2.6 * Math.cos(t * 3))) / 1.7,
    rain:    (x, y, t) => { const d = (t * 7 + [0, 5, 2, 7, 3.5][x]) % 9 - y; return d < 0 ? 0 : 1 - d / 3.5; },
    spiral:  (x, y, t) => { const d = (t * 16) % 38 - at(SPIRAL, x, y); return d < 0 ? 0 : 1 - d / 13; },
    twinkle: (x, y, t) => Math.pow(.5 + .5 * Math.sin(t * 3.4 + (x * 7 + y * 13) % 11 * 1.7), 2.5),
    wave:    (x, y, t) => 1 - Math.abs(y - (2 + 1.7 * Math.sin(t * 4.4 + x * 1.1))) / 1.3,
    heart:   (x, y, t) => { const p = t * 1.1 % 1, b = Math.max(Math.exp(-p * 9), p > .25 ? .8 * Math.exp(-(p - .25) * 7) : 0); return +HEART[y][x] ? .35 + .65 * b : 0; }
  };

  /* ── 도형 ── */
  const svg = s => `<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`;
  const shapes = {
    ring:   svg(`<circle class="ln dim" cx="12" cy="12" r="9"/><path class="ln spin" d="M12 3a9 9 0 0 1 9 9"/>`),
    dots:   svg([0, 1, 2].map(i => `<circle style="--i:${i}" cx="${4 + i * 8}" cy="13" r="2.6"/>`).join("")),
    bars:   svg([0, 1, 2, 3].map(i => `<rect style="--i:${i}" x="${2 + i * 5.5}" y="3" width="3.5" height="18" rx="1.7"/>`).join("")),
    planet: svg(`<circle class="ln dim" style="stroke-width:1.6" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/><circle class="spin" style="--d:1.5s" cx="12" cy="3" r="2.5"/>`),
    sonar:  svg(`<circle cx="12" cy="12" r="3"/>` + [0, 1].map(i => `<circle class="ln wv" style="--i:${i};stroke-width:2" cx="12" cy="12" r="10.5"/>`).join("")),
    flip:   svg(`<rect x="4" y="4" width="16" height="16" rx="3.5"/>`),
    pencil: svg(`<path class="ln ink" d="M3 21.5h10.5"/><g class="pen"><path d="M9.6 18.6l.8-4.2 8-8a2 2 0 0 1 2.9 0l.5.5a2 2 0 0 1 0 2.9l-8 8z"/></g>`),
    search: svg(`<g><circle class="ln" cx="10.5" cy="10.5" r="6"/><path class="ln" d="M15.2 15.2L20 20"/></g>`),
    check:  svg(`<path class="ln" d="M4.5 12.8l5 5L19.5 7"/>`),
    alert:  svg(`<path class="ln" d="M12 4v10"/><circle cx="12" cy="19.5" r="1.8"/>`)
  };

  const live = new Map();
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const speedOf = el => Math.max(.1, parseFloat(getComputedStyle(el).getPropertyValue("--fx-speed")) || 1);

  function mount(el, name = el.getAttribute("data-fx-icon")) {
    unmount(el);
    if (el.getAttribute("data-fx-icon") !== name) el.setAttribute("data-fx-icon", name);
    if (!el.hasAttribute("aria-label")) el.setAttribute("aria-hidden", "true");
    const st = { name, on: false, t: 0, k: 1, readAt: -1e9, frame: -1 };
    if (frames[name]) {
      const s = document.createElement("span");
      s.className = "fx-ch";
      st.text = document.createTextNode("");
      s.append(st.text); el.replaceChildren(s);
    } else if (grid[name]) {
      let s = "";
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) s += `<circle cx="${2.4 + x * 4.8}" cy="${2.4 + y * 4.8}" r="1.9"/>`;
      el.innerHTML = svg(s);
      st.dots = [...el.querySelectorAll("circle")];
    } else if (shapes[name]) el.innerHTML = shapes[name];
    else { console.warn(`textfx-icons: "${name}" 아이콘이 없습니다.`); return; }
    live.set(el, st);
    draw(st, true);
    io.observe(el);
  }

  function unmount(el) {
    if (!live.has(el)) return;
    live.delete(el); io.unobserve(el); el.classList.remove("fx-i-off");
  }

  function draw(st, still) {
    if (st.text) {
      const f = frames[st.name], n = still ? f.still || 0 : Math.floor(st.t * 1000 / f.ms) % f.frames.length;
      if (n !== st.frame) st.text.data = f.frames[st.frame = n];
    } else if (st.dots) {
      const t = still ? .55 : st.t, fn = grid[st.name];
      st.dots.forEach((d, i) => d.setAttribute("opacity", Math.min(1, Math.max(.13, fn(i % 5, Math.floor(i / 5), t))).toFixed(2)));
    }
  }

  /* 시계 하나로 모두 움직입니다. 화면에 보이는 것이 없으면 시계도 멈춥니다 */
  let raf = 0, last = 0;
  function tick(now) {
    raf = 0;
    const dt = Math.min(.2, (now - last) / 1000);
    let busy = false;
    if (dt >= .045) last = now;
    live.forEach((st, el) => {
      if (!st.on || !(st.text || st.dots)) return;
      busy = true;
      if (dt < .045) return;
      if (now - st.readAt > 500) { st.k = speedOf(el); st.readAt = now; }
      st.t += dt * st.k;
      draw(st);
    });
    if (busy && !calm.matches) raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };

  const io = new IntersectionObserver(list => {
    for (const { target: el, isIntersecting: on } of list) {
      const st = live.get(el);
      if (!st) continue;
      st.on = on;
      el.classList.toggle("fx-i-off", !on);
    }
    wake();
  });

  const scan = (root = document) => root.querySelectorAll("[data-fx-icon]").forEach(el => { if (!live.has(el)) mount(el); });

  new MutationObserver(list => {
    const dirty = new Set();
    const gather = n => {
      if (n.nodeType !== 1) return;
      if (n.hasAttribute("data-fx-icon")) dirty.add(n);
      n.querySelectorAll("[data-fx-icon]").forEach(e => dirty.add(e));
    };
    for (const r of list) {
      if (r.type === "attributes" || r.target.hasAttribute?.("data-fx-icon")) dirty.add(r.target);
      r.addedNodes.forEach(gather); r.removedNodes.forEach(gather);
    }
    dirty.forEach(el => {
      const name = el.getAttribute("data-fx-icon"), st = live.get(el);
      if (!el.isConnected) return unmount(el);
      if (!name) { if (st) { unmount(el); el.replaceChildren(); } return; }
      if (!st || st.name !== name || !el.firstElementChild) mount(el, name);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-fx-icon"] });

  calm.addEventListener("change", () => { live.forEach(st => { st.frame = -1; draw(st, calm.matches); }); wake(); });

  /* ── 상태 줄: 아이콘 + 문구 + 경과 시간 ── */
  const lines = new WeakMap();
  const clock = s => s < 60 ? `${s}초` : `${Math.floor(s / 60)}분 ${s % 60}초`;

  function status(el, o = {}) {
    lines.get(el)?.();
    const span = cls => { const s = document.createElement("span"); if (cls) s.className = cls; return s; };
    const icon = span(), word = span(), time = span("fx-status-time"), sr = span("fx-status-sr");
    let words = [], at = 0, since = 0, over = false, seen = false;
    const t0 = performance.now(), every = (o.every ?? 3.5) * 1000;
    const elapsed = () => Math.floor((performance.now() - t0) / 1000);
    word.setAttribute("aria-hidden", "true");
    time.setAttribute("aria-hidden", "true");
    el.classList.add("fx-status");
    el.setAttribute("role", "status");
    el.replaceChildren(icon, word, time, sr);

    const show = (text, name) => {
      words = [].concat(text); at = 0; since = performance.now();
      word.textContent = words[0]; sr.textContent = words[0];
      if (name) icon.setAttribute("data-fx-icon", name);
    };
    const tickTime = () => { const s = elapsed(); if (o.time !== false && s >= 1) time.textContent = clock(s); };
    const timer = setInterval(() => {
      if (el.isConnected) seen = true; else if (seen) return stop();
      tickTime();
      if (words.length > 1 && performance.now() - since >= every) {
        since = performance.now();
        word.textContent = words[at = (at + 1) % words.length];
      }
    }, 250);
    const stop = () => { clearInterval(timer); over = true; };
    lines.set(el, stop);
    word.setAttribute("data-fx", "shimmer");
    show(o.words?.length ? o.words : "생각하는 중", o.icon || "spark");

    const close = name => text => {
      if (over) return;
      tickTime(); stop();
      word.removeAttribute("data-fx");
      show(text, name);
    };
    const done = close("check"), fail = close("alert");
    return {
      set(text, name) { if (!over) show(text, name); },
      done: (text = "완료") => done(text),
      fail: (text = "멈췄습니다") => fail(text),
      get elapsed() { return elapsed(); }
    };
  }

  window.FXIcons = { version: "0.1", frames, names: { text: Object.keys(frames), grid: Object.keys(grid), shape: Object.keys(shapes) }, mount, scan, status };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", () => scan()); else scan();
})();
