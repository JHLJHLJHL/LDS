/* textfx-loading 0.1 — 스켈레톤, 작성 중, 진행 표시, 내용으로 바뀌기
   HTML
     <div data-fx-load="doc" data-fx-motion="shimmer"></div>
       모양  doc card list table profile gallery board chat   움직임  shimmer pulse wave still
       작성  write draft sheet code scan                      진행    topbar bar steps upload
     data-fx-wait="0.4"   0.4초 안에 끝나면 아예 보이지 않게
     data-fx-once         작성 효과를 한 번만 (끝나면 fx:done)
   JS
     FXLoad.progress(el, 0.4)              0~1, 길이를 모르면 null
     const s = FXLoad.steps(el, ["파일 읽기", "분석하기"]);  s.next(); s.done(); s.fail()
     FXLoad.show(el, "fade", () => { ... })  스켈레톤을 걷고 내용을 채움 (fade, stagger, sharpen)
     FXLoad.from(el 또는 html)              같은 모양의 스켈레톤 HTML을 돌려줌 */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const b = (w, h = .8, s = "", c = "") => `<i class="sk${c}" style="width:${w};height:${h}em;${s}"></i>`;
  const o = d => b(d + "em", d, "", " o");
  const ln = (...w) => w.map(x => b(x + "%")).join("");
  const col = (s, st = "") => `<div class="fxl" style="${st}">${s}</div>`;
  const row = (s, st = "") => `<div class="fxl-r" style="${st}">${s}</div>`;
  const grid = (n, s, st = "") => `<div class="fxl-g" style="grid-template-columns:repeat(${n},minmax(0,1fr));${st}">${s}</div>`;

  /* ── 스켈레톤 모양 ── */
  const SHAPES = {
    doc:     () => col(b("58%", 1.7) + b("30%", .7) + "<span></span>" + ln(100, 96, 99, 92, 64) + "<span></span>" + b("36%", 1.1) + ln(98, 100, 47)),
    card:    () => col(b("100%", 9) + b("66%", 1.2) + ln(100, 78) + b("6.5em", 2.4, "border-radius:2em")),
    list:    () => col(many(4, i => row(o(2.8) + col(b([54, 40, 62, 46][i] + "%", .9) + b([86, 92, 74, 80][i] + "%", .7), "gap:.6em"))), "gap:1.3em"),
    table:   () => col(grid(4, many(4, i => b([70, 60, 64, 50][i] + "%", 1))) + many(5, r => `<span style="border-top:.1em solid var(--_b)"></span>` + grid(4, many(4, i => b([88, 56, 70, 44][(i + r) % 4] + "%")))), "gap:.85em"),
    profile: () => col(row(o(5) + col(b("48%", 1.3) + b("34%"), "gap:.7em")) + grid(3, many(3, () => b("100%", 3.2))) + ln(100, 94, 58), "gap:1.2em"),
    gallery: () => grid(3, many(6, () => `<i class="sk" style="width:100%;aspect-ratio:1"></i>`)),
    board:   () => col(grid(3, many(3, () => b("100%", 4))) + `<div class="fxl-r" style="align-items:end;height:8.5em;gap:.7em">${[45, 70, 55, 88, 64, 100, 78].map(h => `<i class="sk" style="flex:1;height:${h}%"></i>`).join("")}</div>`, "gap:1.1em"),
    chat:    () => col([[62, 2.6, 0], [44, 2.6, 1], [78, 4.2, 0], [36, 2.6, 1]].map(([w, h, me]) => b(w + "%", h, `border-radius:1.3em;${me ? "justify-self:end" : ""}`)).join(""), "gap:.9em")
  };

  /* ── 작성되는 중: 순서대로 한 조각씩 ── */
  const bar = (w, h = .8, s = "") => `<i class="sk" data-w="${w}" style="width:${w};height:${h}em;${s}"><u class="fxl-caret"></u></i>`;
  const grow = (a, z, w) => [{ width: 0, offset: 0 }, { width: 0, offset: a }, { width: w, offset: z }, { width: w, offset: 1 }];
  const SAMPLE = "회의에서 나온 내용을 정리했습니다.\n다음 주까지 자료를 모으고\n금요일에 초안을 나눕니다.";
  const WRITE = {
    write: {
      html: () => `<div class="fxl-paper">${[["52%", 1.5], 0, ["100%"], ["94%"], ["98%"], ["60%"], 0, ["34%", 1.1], ["96%"], ["72%"]].map(x => x ? `<div class="fxl-l">${bar(...x)}</div>` : "<span></span>").join("")}</div>`,
      pick: ".sk", each: 340, kf: (e, a, z) => grow(a, z, e.dataset.w)
    },
    code: {
      html: () => `<div class="fxl-paper">${[[0, 18, 30], [1, 12, 22, 16], [1, 26, 14], [2, 34], [2, 16, 28], [1, 10], [0, 8]].map(([d, ...w]) => `<div class="fxl-l" style="padding-left:${d * 1.5}em">${w.map((x, i) => bar(x + "%", .8, `background-color:${["var(--_a)", "color-mix(in srgb,currentColor 55%,transparent)", "var(--_b)"][(i + d) % 3]}`)).join("")}</div>`).join("")}</div>`,
      pick: ".sk", each: 230, kf: (e, a, z) => grow(a, z, e.dataset.w)
    },
    sheet: {
      html: () => `<div class="fxl-sheet">${many(4, i => `<span class="hd">${b([60, 54, 66, 50][i] + "%", .75, "background-color:color-mix(in srgb,currentColor 40%,transparent)")}</span>`)}${many(16, i => `<span>${b([86, 58, 72, 46, 64][i % 5] + "%", .75).replace('"sk"', '"sk c"')}</span>`)}</div>`,
      pick: ".c", each: 170, kf: (e, a, z, k) => [{ transform: "scaleX(0)", backgroundColor: "var(--_a)", offset: 0 }, { transform: "scaleX(0)", backgroundColor: "var(--_a)", offset: a }, { transform: "none", backgroundColor: "var(--_a)", offset: z }, { transform: "none", backgroundColor: "var(--_b)", offset: Math.min(.98, z + k * 2) }, { transform: "none", backgroundColor: "var(--_b)", offset: 1 }]
    },
    draft: {
      html: t => `<div class="fxl" style="gap:.35em">${(t || SAMPLE).split(/\n+/).map(s => s.trim()).filter(Boolean).map(s => `<div class="fxl-d"><span>${esc(s)}</span><i class="sk" aria-hidden="true"></i></div>`).join("")}</div>`,
      pick: ".fxl-d", each: 700, pair: true
    }
  };

  const live = new Map();
  const speedOf = el => Math.max(.1, parseFloat(getComputedStyle(el).getPropertyValue("--fx-speed")) || 1);
  const done = el => el.dispatchEvent(new CustomEvent("fx:done", { bubbles: true, detail: { name: el.getAttribute("data-fx-load") } }));

  function compose(el, st) {
    const W = WRITE[st.name], once = el.hasAttribute("data-fx-once"), parts = [...el.querySelectorAll(W.pick)];
    if (calm.matches) { el.firstElementChild.classList.add("fxl-still"); if (once) setTimeout(() => done(el)); return; }
    const T = W.each * parts.length + (once ? 0 : 1500), k = W.each / T;
    const opt = { duration: T, iterations: once ? 1 : Infinity, fill: "both", easing: "linear" };
    parts.forEach((e, i) => {
      const a = i * k, z = Math.min(1, a + k);
      if (W.pair) {
        st.anims.push(e.firstElementChild.animate([{ clipPath: "inset(0 100% 0 0)", offset: 0 }, { clipPath: "inset(0 100% 0 0)", offset: a }, { clipPath: "inset(0 0% 0 0)", offset: z }, { clipPath: "inset(0 0% 0 0)", offset: 1 }], opt),
          e.lastElementChild.animate([{ clipPath: "inset(0 0 0 0%)", offset: 0 }, { clipPath: "inset(0 0 0 0%)", offset: a }, { clipPath: "inset(0 0 0 100%)", offset: z }, { clipPath: "inset(0 0 0 100%)", offset: 1 }], opt));
        return;
      }
      st.anims.push(e.animate(W.kf(e, a, z, k), opt));
      const c = e.querySelector(".fxl-caret");
      if (c) st.anims.push(c.animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: a }, { opacity: 1, offset: a }, { opacity: 1, offset: z }, { opacity: 0, offset: z }, { opacity: 0, offset: 1 }], opt));
    });
    const s = speedOf(el);
    st.anims.forEach(x => { x.playbackRate = s; if (!st.on) x.pause(); });
    if (once) st.anims[st.anims.length - 1].finished.then(() => live.get(el) === st && done(el), () => {});
  }

  /* ── 진행 표시 ── */
  const FILE = `<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M3 0h12l8 8v17a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z" fill="var(--_b)"/><path d="M15 0l8 8h-6a2 2 0 0 1-2-2z" fill="var(--_a)"/><path d="M5 15h13M5 20h9" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg>`;
  const PROG = {
    topbar: () => `<div class="fxl-top fxl-any"><b></b></div>`,
    bar:    t => `<div class="fxl" style="gap:.6em"><div class="fxl-h"><span>${esc(t || "불러오는 중")}</span><span class="pc"></span></div><div class="fxl-bar fxl-any"><b></b></div></div>`,
    upload: t => `<div class="fxl-file">${FILE}<div class="fxl" style="gap:.55em"><div class="fxl-h"><span class="fxl-nm">${esc(t || "수업 자료.pdf")}</span><span class="pc"></span></div><div class="fxl-bar fxl-any"><b></b></div></div></div>`
  };
  function progress(el, v) {
    if (!live.has(el)) mount(el);
    const box = el.querySelector(".fxl-bar,.fxl-top"), pc = el.querySelector(".pc");
    if (!box) return;
    const n = v == null ? null : Math.round(Math.min(1, Math.max(0, v)) * 100);
    box.classList.toggle("fxl-any", n === null);
    if (n === null) { el.removeAttribute("aria-valuenow"); box.style.removeProperty("--v"); } else { el.setAttribute("aria-valuenow", n); box.style.setProperty("--v", n + "%"); }
    if (pc) pc.textContent = n === null ? "" : n + "%";
  }

  const MARK = { ok: `<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6"/></svg>`, no: `<svg viewBox="0 0 24 24"><path d="M12 4v10M12 20v.1"/></svg>` };
  function steps(el, names) {
    if (names) { if (live.has(el)) stop(live.get(el)); live.delete(el); el.textContent = names.join("|"); el.setAttribute("data-fx-load", "steps"); mount(el); } else if (!live.has(el)) mount(el);
    const li = [...el.querySelectorAll("li")];
    let at = -1;
    const set = (i, c) => { if (!li[i]) return; li[i].className = c; li[i].firstElementChild.innerHTML = MARK[c] || ""; c === "on" ? li[i].setAttribute("aria-current", "step") : li[i].removeAttribute("aria-current"); };
    const next = () => { set(at, "ok"); if (++at < li.length) set(at, "on"); else done(el); return at < li.length; };
    next();
    return { next, done() { while (at < li.length) next(); }, fail() { set(at, "no"); }, get at() { return at; } };
  }

  /* 미리보기에서만: 가짜로 진행시켜 봅니다 */
  function demo(el, st) {
    let v = 0, s = null;
    const go = () => {
      if (st.name === "steps") { if (!s || !s.next()) { if (s && !s.over) { s.over = true; return; } el.querySelectorAll("li").forEach(x => { x.className = ""; x.firstElementChild.innerHTML = ""; }); s = steps(el); } }
      else { progress(el, v > 1.15 ? (v = 0) : v); v += .06 + Math.random() * .12; }
    };
    go();
    st.timer = setInterval(() => st.on && go(), st.name === "steps" ? 1100 : 420);
  }

  /* ── 붙이고 떼기 ── */
  function mount(el) {
    const name = el.getAttribute("data-fx-load"), old = live.get(el);
    if (old) stop(old);
    const raw = old ? old.raw : el.textContent.trim(), st = { name, raw, anims: [], on: false };
    if (SHAPES[name] || name === "scan") {
      el.innerHTML = `<div aria-hidden="true"${name === "scan" ? ' class="fxl-paper"' : ""}>${SHAPES[name === "scan" ? "doc" : name]()}${name === "scan" ? '<div class="fxl-beam"></div>' : ""}</div>`;
      el.querySelectorAll(".sk").forEach((x, i) => x.style.setProperty("--i", i));
    } else if (WRITE[name]) el.innerHTML = name === "draft" ? WRITE.draft.html(raw) : `<div aria-hidden="true">${WRITE[name].html()}</div>`;
    else if (PROG[name]) el.innerHTML = PROG[name](raw);
    else if (name === "steps") el.innerHTML = `<ol class="fxl-steps">${(raw || "파일 읽기|분석하기|정리하기").split("|").map(s => `<li><i aria-hidden="true"></i><span>${esc(s.trim())}</span></li>`).join("")}</ol>`;
    else { console.warn(`textfx-loading: "${name}"이 없습니다.`); return; }
    live.set(el, st);
    if (PROG[name]) { el.setAttribute("role", "progressbar"); el.setAttribute("aria-valuemin", 0); el.setAttribute("aria-valuemax", 100); if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", raw || "불러오는 중"); }
    else if (name !== "draft" && name !== "steps") { el.setAttribute("role", "status"); if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", "불러오는 중"); }
    if (el.hasAttribute("data-fx-wait")) el.style.setProperty("--fx-wait", (parseFloat(el.getAttribute("data-fx-wait")) || .4) + "s");
    if (WRITE[name]) compose(el, st);
    if (el.hasAttribute("data-fx-demo") && (PROG[name] || name === "steps")) demo(el, st);
    io.observe(el);
  }
  function stop(st) { clearInterval(st.timer); st.anims.forEach(a => a.cancel()); st.anims = []; }
  function unmount(el) {
    const st = live.get(el);
    if (!st) return;
    stop(st); live.delete(el); io.unobserve(el);
    el.classList.remove("fxl-off");
    for (const a of ["role", "aria-label", "aria-valuenow", "aria-valuemin", "aria-valuemax"]) el.removeAttribute(a);
  }

  const io = new IntersectionObserver(list => {
    for (const { target: el, isIntersecting: on } of list) {
      const st = live.get(el);
      if (!st) continue;
      st.on = on; el.classList.toggle("fxl-off", !on);
      st.anims.forEach(a => { if (a.playState !== "finished") on ? a.play() : a.pause(); });
    }
  });
  const scan = (root = document) => root.querySelectorAll("[data-fx-load]").forEach(el => { if (!live.has(el)) mount(el); });

  new MutationObserver(list => {
    const dirty = new Set();
    const gather = n => { if (n.nodeType !== 1) return; if (n.hasAttribute("data-fx-load")) dirty.add(n); n.querySelectorAll("[data-fx-load]").forEach(e => dirty.add(e)); };
    for (const r of list) { if (r.type === "attributes") dirty.add(r.target); r.addedNodes.forEach(gather); r.removedNodes.forEach(gather); }
    dirty.forEach(el => {
      const name = el.getAttribute("data-fx-load"), st = live.get(el);
      if (!el.isConnected) return unmount(el);
      if (!name) { if (st) { unmount(el); el.textContent = ""; } return; }
      if (!st || st.name !== name) mount(el);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-fx-load"] });

  /* ── 내용으로 바뀌는 순간 ── */
  function show(el, how, fill) {
    unmount(el);
    el.removeAttribute("data-fx-load"); el.removeAttribute("data-fx-motion");
    el.textContent = "";
    fill(el);
    if (calm.matches) return;
    let parts = [el];
    if (how === "stagger") { parts = [...el.children]; while (parts.length === 1 && parts[0].children.length > 1) parts = [...parts[0].children]; }
    parts.forEach((x, i) => x.animate({
      fade: [{ opacity: 0 }, { opacity: 1 }],
      stagger: [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
      sharpen: [{ filter: "blur(18px)", opacity: .5 }, { filter: "blur(0)", opacity: 1 }]
    }[how] || [{ opacity: 0 }, { opacity: 1 }], { duration: how === "sharpen" ? 700 : 350, delay: how === "stagger" ? i * 80 : 0, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
  }

  /* ── 내 화면을 스켈레톤으로 ── */
  const PIC = "img,svg,video,canvas,picture,iframe,object,embed", BTN = "button,input,select,textarea,[role=button],.btn,.button";
  const blank = s => s.replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]/g, "가").replace(/[a-z]/g, "n").replace(/[A-Z]/g, "N").replace(/\d/g, "0");
  function clean(doc) {
    doc.querySelectorAll("script,link,meta,base,title,noscript,template").forEach(e => e.remove());
    doc.querySelectorAll("*").forEach(e => [...e.attributes].forEach(a => { if (/^on|^(src|srcset|poster|data|href|action|formaction|srcdoc|id|name|for|value|alt|title|data-e|contenteditable)$|^aria-/i.test(a.name)) e.removeAttribute(a.name); }));
  }
  /* source: HTML 문자열 또는 화면의 요소. host: 크기를 잴 때 쓰는 임시 자리 */
  function from(source, motion = "shimmer", host) {
    const doc = new DOMParser().parseFromString(typeof source === "string" ? source : source.outerHTML, "text/html");
    /* 화면에 있는 요소라면 사진의 실제 크기를 먼저 재 둡니다 */
    const real = typeof source === "string" ? [] : [...source.querySelectorAll(PIC)].map(e => e.getBoundingClientRect()), pw = source.clientWidth;
    if (real.length) doc.body.firstElementChild.querySelectorAll(PIC).forEach((e, i) => { e.dataset.size = [real[i].width, real[i].height, pw].join(); });
    const css = [...doc.querySelectorAll("style")].map(s => { s.remove(); return s.textContent; }).join("\n");
    clean(doc);
    const own = !host;
    if (own) { host = document.createElement("div"); host.style.cssText = "position:absolute;left:-9999px;top:0;width:" + (source.clientWidth || 600) + "px"; document.body.append(host); }
    const root = host.shadowRoot || host.attachShadow({ mode: "open" });
    const lib = [...document.styleSheets].map(s => { try { return [...s.cssRules].some(r => r.cssText.includes(".fx-skeleton")) ? [...s.cssRules].map(r => r.cssText).join("\n") : ""; } catch { return ""; } }).join("\n");
    root.innerHTML = `<style>${css.replace(/:root|(^|[\s,}])(html|body)(?=[\s,{:.])/g, (m, p) => m === ":root" ? ":host" : p + ":host")}</style><style>${lib}</style><div class="fx-skeleton" data-fx-motion="${esc(motion)}" role="status" aria-label="불러오는 중" aria-busy="true"></div>`;
    const box = root.lastElementChild;
    box.append(...doc.body.childNodes);
    box.querySelectorAll(PIC).forEach(e => {
      if (!box.contains(e) || e.closest("button")) return;
      const m = e.dataset.size?.split(",").map(Number), r = m ? { width: m[0], height: m[1] } : e.getBoundingClientRect(), p = m ? { width: m[2] } : e.parentElement.getBoundingClientRect(), s = document.createElement("span"), cs = getComputedStyle(e), small = r.width && r.width < p.width * .9;
      const z = host.currentCSSZoom || 1, ok = r.height > 8;
      s.className = "sk"; s.style.cssText = `${cs.display.startsWith("inline") ? `display:inline-block;vertical-align:${cs.verticalAlign};` : ""}width:${small ? Math.round(r.width / z) + "px" : "100%"};${ok && small ? `height:${Math.round(r.height / z)}px` : `aspect-ratio:${ok ? Math.round(r.width) + "/" + Math.round(r.height) : "16/9"}`};border-radius:${cs.borderRadius === "0px" ? "0" : cs.borderRadius}${cs.position === "absolute" ? ";position:absolute;inset:0;height:100%" : ""}`;
      e.replaceWith(s);
    });
    box.querySelectorAll(BTN).forEach(e => { e.classList.add("sk-b"); e.setAttribute("tabindex", "-1"); if (e.placeholder) e.removeAttribute("placeholder"); });
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    for (const n of texts) {
      if (!n.data.trim()) continue;
      const word = blank(n.data);
      if (n.parentElement.closest(".sk-b") || n.parentElement.tagName === "OPTION") { n.data = word; continue; }
      const [, l, m, r] = word.match(/^(\s*)([\s\S]*?)(\s*)$/), s = document.createElement("span");
      s.className = "sk-t"; s.textContent = m;
      n.replaceWith(l, s, r);
    }
    box.querySelectorAll("details").forEach(d => d.removeAttribute("name"));
    box.querySelectorAll(".sk,.sk-t,.sk-b").forEach((x, i) => x.style.setProperty("--i", i));
    const inner = box.cloneNode(true); inner.querySelectorAll("*").forEach(e => { if (motion !== "wave") { e.style.removeProperty("--i"); if (!e.getAttribute("style")) e.removeAttribute("style"); } });
    const html = inner.outerHTML;
    if (own) host.remove();
    return html;
  }

  calm.addEventListener("change", () => [...live.keys()].forEach(mount));
  window.FXLoad = { version: "0.1", mount, scan, progress, steps, show, from };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", () => scan()); else scan();
})();
