/* textfx-carousel 0.1 — 돌려 보고 넘겨 보는 효과
   HTML
     <div data-fx-carousel="ring" data-fx-auto="3">
       <img src="1.jpg" alt="설명">  <div>카드</div>  ...
     </div>
     종류  ring coverflow wheel cube / slide peek marquee panels / stack fan flip fade
     data-fx-auto="3"          3초마다 넘김 (ring, wheel, marquee는 계속 흐름). 없으면 멈춰 있음
     data-fx-controls="none"   아래 단추 숨기기
   JS
     const c = FXCarousel.get(el)   c.next(); c.prev(); c.go(2); c.play(); c.pause(); c.index
     FXCarousel.refresh(el)         안의 카드를 바꾼 뒤 다시 만들기
     el.addEventListener("fx:change", e => e.detail.index) */
(() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const { PI, abs, cos, sin, tan, sign, min, max, round, floor } = Math;
  const cap = (x, a, b) => min(b, max(a, x));

  /* d: 가운데에서 몇 칸 떨어졌는지(소수 포함), n: 장 수, w·h: 한 장의 크기
     돌려주는 값: [변형, 투명도, 앞뒤 순서] */
  const LOOK = {
    ring(d, n, w) {
      const a = d / n * 2 * PI, R = w * 1.08 / 2 / tan(PI / n), c = cos(a);
      return [`translateZ(${-R}px) rotateY(${a}rad) translateZ(${R}px)`, c > -.05 ? 1 : .5, round(c * 100)];
    },
    wheel(d, n, w, h) {
      const a = d / n * 2 * PI, R = h * 1.1 / 2 / tan(PI / n), c = cos(a);
      return [`translateZ(${-R}px) rotateX(${-a}rad) translateZ(${R}px)`, cap(c * 1.6, 0, 1), round(c * 100)];
    },
    coverflow(d, n, w) {
      const m = abs(d), k = min(m, 1), x = sign(d) * (k * .62 + max(0, m - 1) * .3) * w;
      return [`translateX(${x}px) translateZ(${-k * .45 * w}px) rotateY(${-sign(d) * k * 58}deg)`, cap(4 - m, 0, 1), 100 - round(m * 10)];
    },
    cube(d, n, w) {
      return [`translateZ(${-w / 2}px) rotateY(${d * 90}deg) translateZ(${w / 2}px)`, abs(d) < .999 ? 1 : 0, 100 - round(abs(d) * 50)];
    },
    marquee(d, n, w) { return [`translateX(${d * (w + 16)}px)`, 1, 1]; },
    stack(d, n, w, h) {
      if (d < 0) return [`translateX(${d * w * 1.25}px) rotate(${d * 16}deg)`, cap((1 + d) * 2, 0, 1), 200];
      return [`translateY(${-min(d, 3.5) * h * .05}px) scale(${1 - min(d, 3.5) * .06})`, cap(4 - d, 0, 1), 100 - round(d * 10)];
    },
    fan(d, n, w, h) {
      const m = abs(d);
      return [`translateY(${h * .9}px) rotate(${d * 11}deg) translateY(${-h * .9 - max(0, 1 - m) * h * .07}px)`, cap(3.6 - m, 0, 1), 100 - round(m * 10)];
    },
    flip(d) { return [`rotateY(${cap(d, -1, 1) * 180}deg)`, abs(d) < .5 ? 1 : 0, 100 - round(abs(d) * 50)]; },
    fade(d) { const m = min(abs(d), 1); return [`scale(${1 + m * .05})`, 1 - m, 100 - round(m * 50)]; }
  };
  const TALL = { ring: 1.08, coverflow: 1.06, wheel: 2.1, cube: 1.34, stack: 1.24, fan: 1.36, flip: 1.08, marquee: 1, fade: 1 };   // 보이는 높이 ÷ 한 장의 높이
  const LEAST = { ring: 6, wheel: 7, coverflow: 5, stack: 3, fan: 5, cube: 3, flip: 3, fade: 2, marquee: 4 };                       // 모자라면 복제해 채움
  const FLOW = { ring: 1, wheel: 1, marquee: 1 };
  const NAMES = [...Object.keys(LOOK), "slide", "peek", "panels"];
  const ICON = { prev: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`, next: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`, pause: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>`, play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>` };
  const live = new Map();

  function mount(el) {
    unmount(el);
    const kind = el.getAttribute("data-fx-carousel");
    if (!NAMES.includes(kind)) { console.warn(`textfx-carousel: "${kind}"이 없습니다.`); return; }
    const kids = [...el.children], real = kids.length;
    if (!real) return;
    const ctl = new AbortController(), on = (t, e, f, o = {}) => t.addEventListener(e, f, { ...o, signal: ctl.signal });
    const view = document.createElement("div"), native = kind === "slide" || kind === "peek", panels = kind === "panels";
    view.className = "fxc-view" + (native ? " scroll" : panels ? " panels" : "");
    view.tabIndex = 0;
    const list = [...kids], saved = kids.map(k => [k.getAttribute("style"), k.getAttribute("role"), k.getAttribute("aria-label")]);
    if (!native && !panels) {
      const need = max(LEAST[kind], kind === "marquee" ? 8 : 0);
      while (list.length < need) for (const k of kids) { const c = k.cloneNode(true); c.setAttribute("aria-hidden", "true"); c.inert = true; c.fxCopy = true; list.push(c); }
    }
    list.forEach((s, i) => {
      s.classList.add("fxc-s");
      if (!s.fxCopy && s.tagName !== "IMG") { s.setAttribute("role", "group"); if (!s.hasAttribute("aria-label")) s.setAttribute("aria-label", `${i + 1} / ${real}`); }
      view.append(s);
    });
    el.append(view);
    el.setAttribute("role", "region"); el.setAttribute("aria-roledescription", "캐러셀");
    if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", "넘겨 보기");

    const n = list.length, sec = parseFloat(el.getAttribute("data-fx-auto")) || 0, flow = !!FLOW[kind];
    const st = { el, view, kids, saved, ctl, kind, pos: 0, to: 0, w: 1, h: 1, seen: false, hold: 0, off: !sec, wait: 0, raf: 0, last: 0, idx: -1 };
    const speed = () => max(.1, parseFloat(getComputedStyle(el).getPropertyValue("--fx-speed")) || 1);
    let k = speed();

    const wrap = d => kind === "stack" ? ((d % n) + n + 1) % n - 1 : ((d % n) + n * 1.5) % n - n / 2;
    function measure() {
      k = speed();
      if (native || panels) return draw();
      st.w = list[0].offsetWidth || 1; st.h = list[0].offsetHeight || 1;
      view.style.height = st.h * TALL[kind] + "px";
      view.style.perspective = max(600, st.w * (kind === "wheel" ? 2.4 : 3)) + "px";
      view.style.perspectiveOrigin = "50% " + (kind === "ring" ? "42%" : "50%");
      draw();
    }
    function draw() {
      if (native) {
        if (kind === "peek") list.forEach(s => { const m = min(1, abs((s.offsetLeft + s.offsetWidth / 2 - view.scrollLeft - view.clientWidth / 2) / (s.offsetWidth || 1))); s.style.transform = `scale(${1 - m * .1})`; s.style.opacity = 1 - m * .45; });
      } else if (panels) list.forEach((s, i) => { s.style.flexGrow = 1 + 5 * max(0, 1 - abs(i - st.pos)); s.dataset.open = abs(i - st.pos) < .5; });
      else {
        const y = kind === "stack" ? st.h * .07 : kind === "fan" ? st.h * .04 : 0;
        list.forEach((s, i) => {
          const d = wrap(i - st.pos), [t, o, z] = LOOK[kind](d, n, st.w, st.h);
          s.style.transform = `translate(-50%,-50%) translateY(${y}px) ${t}`; s.style.opacity = o; s.style.zIndex = z;
          s.style.visibility = o <= .01 ? "hidden" : "";
        });
      }
      const i = native || panels ? round(cap(st.pos, 0, n - 1)) : ((round(st.pos) % n + n) % n) % real;
      if (i !== st.idx) { st.idx = i; mark(i); el.dispatchEvent(new CustomEvent("fx:change", { bubbles: true, detail: { index: i } })); }
    }

    /* 시계: 움직일 일이 있을 때만 돕니다 */
    const auto = () => sec && !st.off && !st.hold && st.seen && !calm.matches && !document.hidden;
    function tick(now) {
      st.raf = 0;
      const dt = min(.05, (now - st.last) / 1000); st.last = now;
      if (auto() && !st.drag) {
        if (flow && !st.jump) { st.to += dt * k / sec; st.pos += (st.to - st.pos) * min(1, dt * 10); }
        else if ((st.wait += dt * k) >= sec) { st.wait = 0; step(1, true); }
      }
      if (!native && !(flow && auto() && !st.jump) && !st.drag) {
        const gap = st.to - st.pos;
        if (abs(gap) < .0015) { st.pos = st.to; st.jump = false; } else st.pos += gap * (1 - Math.exp(-dt * 7.5 * k));
      }
      if (!native) draw();
      if (auto() || st.drag || (!native && st.pos !== st.to)) st.raf = requestAnimationFrame(tick);
    }
    const wake = () => { if (!st.raf) { st.last = performance.now(); st.raf = requestAnimationFrame(tick); } };

    const toSlide = i => view.scrollTo({ left: list[i].offsetLeft + list[i].offsetWidth / 2 - view.clientWidth / 2, behavior: calm.matches ? "auto" : "smooth" });
    function go(t) {
      st.wait = 0;
      if (native) return toSlide(cap(t, 0, n - 1));
      st.to = panels ? cap(t, 0, n - 1) : t; st.jump = true;
      if (calm.matches) { st.pos = st.to; draw(); } else wake();
    }
    function step(v) {
      if (native || panels) { const t = st.idx + v; return go(t >= n ? 0 : t < 0 ? n - 1 : t); }
      go(round(st.to) + v);
    }
    /* 단추: 가까운 쪽으로 돌아갑니다 */
    const goTo = i => { if (native || panels) return go(i); let best = Infinity; for (let j = i; j < n; j += real) { const d = wrap(j - st.to); if (abs(d) < abs(best)) best = d; } go(round(st.to + best)); };

    /* ── 조작 ── */
    let bar, dots, num, pp;
    if (el.getAttribute("data-fx-controls") !== "none") {
      bar = document.createElement("div"); bar.className = "fxc-bar";
      bar.innerHTML = `<button type="button" aria-label="이전">${ICON.prev}</button>${real <= 10 ? `<div class="fxc-dots">${kids.map((_, i) => `<button type="button" aria-label="${i + 1}번째"></button>`).join("")}</div>` : `<span class="fxc-num"></span>`}<button type="button" aria-label="다음">${ICON.next}</button>${sec ? `<button type="button" class="fxc-pp"></button>` : ""}`;
      el.append(bar);
      dots = [...bar.querySelectorAll(".fxc-dots button")]; num = bar.querySelector(".fxc-num"); pp = bar.querySelector(".fxc-pp");
      const b = [...bar.children].filter(x => x.tagName === "BUTTON");
      on(b[0], "click", () => step(-1)); on(b[1], "click", () => step(1));
      dots.forEach((d, i) => on(d, "click", () => goTo(i)));
      if (pp) on(pp, "click", () => st.off || calm.matches ? play() : pause());
    }
    function mark(i) {
      dots?.forEach((d, j) => j === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
      if (num) num.textContent = `${i + 1} / ${real}`;
    }
    function face() { if (pp) { const stop = st.off || calm.matches; pp.innerHTML = stop ? ICON.play : ICON.pause; pp.setAttribute("aria-label", stop ? "자동 넘김 시작" : "자동 넘김 멈춤"); pp.hidden = calm.matches; } }
    const play = () => { st.off = !sec; face(); wake(); }, pause = () => { st.off = true; if (flow) { st.to = round(st.to); st.jump = true; } face(); wake(); };

    on(view, "keydown", e => {
      if (e.target !== view) return;
      const v = { ArrowRight: 1, ArrowDown: kind === "wheel" ? 1 : 0, ArrowLeft: -1, ArrowUp: kind === "wheel" ? -1 : 0 }[e.key];
      if (v) { e.preventDefault(); step(v); }
    });
    for (const [a, b] of [["pointerenter", "pointerleave"], ["focusin", "focusout"]]) {
      on(el, a, e => { if (e.pointerType !== "touch") st.hold |= a === "focusin" ? (e.target.matches(":focus-visible") ? 2 : 0) : 1; });
      on(el, b, () => { st.hold &= ~(b === "focusout" ? 2 : 1); wake(); });
    }
    if (native) {                                        // 손가락은 브라우저가, 마우스 끌기는 여기서
      let x0 = 0, s0 = 0, i0 = 0, down = false, moved = 0;
      on(view, "pointerdown", e => { if (e.pointerType !== "mouse" || e.button) return; down = true; moved = 0; x0 = e.clientX; s0 = view.scrollLeft; i0 = st.idx; });
      on(window, "pointermove", e => { if (!down) return; const d = e.clientX - x0; moved = max(moved, abs(d)); if (moved > 5) { view.style.scrollSnapType = "none"; view.scrollLeft = s0 - d; } });
      on(window, "pointerup", e => { if (!down) return; down = false; if (moved <= 5) return; const d = e.clientX - x0, t = abs(d) > 50 && st.idx === i0 ? i0 - sign(d) : st.idx; toSlide(cap(t, 0, n - 1)); setTimeout(() => { view.style.scrollSnapType = ""; }, 450); });
      on(view, "click", e => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, { capture: true });
      on(view, "dragstart", e => e.preventDefault());
    }
    if (native) on(view, "scroll", () => { const c = view.scrollLeft + view.clientWidth / 2; let b = 0, m = Infinity; list.forEach((s, i) => { const d = abs(s.offsetLeft + s.offsetWidth / 2 - c); if (d < m) { m = d; b = i; } }); st.pos = b; st.wait = 0; draw(); }, { passive: true });
    else {
      let x0 = 0, p0 = 0, vx = 0, lx = 0, lt = 0, moved = 0, hit = -1;
      const size = () => kind === "wheel" ? st.h * 1.1 : kind === "coverflow" ? st.w * .6 : kind === "fan" ? st.w * .5 : panels ? view.clientWidth / n : min(st.w + 16, 340);
      const axis = e => kind === "wheel" ? e.clientY : e.clientX;
      if (kind === "wheel") view.style.touchAction = "pan-x";
      on(view, "pointerdown", e => {
        if (e.button) return;
        x0 = lx = axis(e); p0 = st.pos; lt = e.timeStamp; vx = moved = 0; hit = list.findIndex(s => s.contains(e.target)); st.down = true;
      });
      on(window, "pointermove", e => {
        if (!st.down) return;
        const x = axis(e); moved = max(moved, abs(x - x0));
        if (!st.drag) { if (moved < 6) return; st.drag = true; view.classList.add("drag"); try { view.setPointerCapture(e.pointerId); } catch {} }
        vx = (x - lx) / max(1, e.timeStamp - lt); lx = x; lt = e.timeStamp;
        st.pos = p0 - (x - x0) / size(); if (panels) st.pos = cap(st.pos, 0, n - 1); st.to = st.pos; wake();
      });
      const up = () => { if (!st.down) return; st.down = false; if (!st.drag) return; st.drag = false; view.classList.remove("drag"); go(round(st.pos - cap(vx * 160 / size(), -1.4, 1.4))); };
      on(window, "pointerup", up); on(window, "pointercancel", up);
      on(view, "click", e => {
        if (moved >= 6) { e.preventDefault(); e.stopPropagation(); moved = 0; return; }
        if (hit < 0) return;
        const d = panels ? hit - st.pos : wrap(hit - st.pos);
        if (abs(d) > .5) { e.preventDefault(); go(round(panels ? hit : st.pos + d)); }
      }, { capture: true });
      on(view, "dragstart", e => e.preventDefault());
    }
    on(document, "visibilitychange", wake);
    const ro = new ResizeObserver(measure); ro.observe(el);
    const io = new IntersectionObserver(l => { st.seen = l[l.length - 1].isIntersecting; if (st.seen) wake(); }); io.observe(el);
    st.end = () => { ctl.abort(); ro.disconnect(); io.disconnect(); cancelAnimationFrame(st.raf); bar?.remove(); };
    st.api = { next: () => step(1), prev: () => step(-1), go: goTo, play, pause, get index() { return st.idx; }, get playing() { return !!sec && !st.off; } };
    st.face = face;
    live.set(el, st);
    face(); measure();
  }

  function unmount(el) {
    const st = live.get(el);
    if (!st) return;
    st.end(); live.delete(el);
    st.kids.forEach((k, i) => {
      k.classList.remove("fxc-s");
      ["style", "role", "aria-label"].forEach((a, j) => st.saved[i][j] == null ? k.removeAttribute(a) : k.setAttribute(a, st.saved[i][j]));
      delete k.dataset.open;
      if (k.parentNode === st.view) el.append(k);
    });
    [...st.view.children].forEach(c => { if (!c.fxCopy) { c.classList.remove("fxc-s"); el.append(c); } });
    st.view.remove();
    for (const a of ["role", "aria-roledescription"]) el.removeAttribute(a);
  }
  const scan = (root = document) => root.querySelectorAll("[data-fx-carousel]").forEach(el => { if (!live.has(el)) mount(el); });

  new MutationObserver(list => {
    const dirty = new Set(), gather = n => { if (n.nodeType !== 1) return; if (n.hasAttribute("data-fx-carousel")) dirty.add(n); n.querySelectorAll("[data-fx-carousel]").forEach(e => dirty.add(e)); };
    for (const r of list) { if (r.type === "attributes") dirty.add(r.target); r.addedNodes.forEach(gather); r.removedNodes.forEach(gather); }
    dirty.forEach(el => {
      const name = el.getAttribute("data-fx-carousel"), st = live.get(el);
      if (!el.isConnected || !name) return unmount(el);
      if (!st || st.kind !== name) mount(el);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-fx-carousel"] });

  calm.addEventListener("change", () => live.forEach(st => st.face()));
  window.FXCarousel = { version: "0.1", mount, scan, refresh: mount, remove: unmount, get: el => live.get(el)?.api, names: NAMES };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", () => scan()); else scan();
})();
