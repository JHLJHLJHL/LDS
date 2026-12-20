/* textfx 0.2 — 글자 단위 효과와 재생 제어
   HTML
     <span data-fx="wave">글자</span>
     data-fx-on="view | hover | click | manual"  시작 시점 (기본 view: 화면에 보일 때)
     data-fx-delay="0.5"                         늦게 시작 (초)
     data-fx-loop="1.5"                          한 번짜리 효과를 반복 (쉬는 시간, 초)
     data-fx-from="100"                          count의 시작 숫자 (기본 0)
     data-fx-area                                hover·click을 받을 바깥 영역 표시
   JS
     TextFX.apply(el, "wave", {text, speed, accent, loop, on, delay, from})
     TextFX.play(el)      처음부터 다시
     TextFX.remove(el)    효과를 걷어내고 원래 글자로
     TextFX.stream(el)    AI 답변용. write(글자)로 이어 쓰고 end()로 마침
     el.addEventListener("fx:done", ...)   한 번짜리 효과가 끝났을 때
   나중에 추가된 요소와 바뀐 글자(el.textContent = "완료")는 알아서 따라갑니다. */
(() => {
  const SPLIT = { wave: 0, jelly: 0, rise: [.7, .05], drop: [.6, .06], flip: [.6, .07] }; // [길이, 글자 간격]
  const CSS_ONCE = { marker: .8, underline: .7 };
  const CSS_LOOP = ["shimmer", "gradient", "fill", "neon", "glitch", "depth", "pulse"];
  const JS = new Set([...Object.keys(SPLIT), "type", "scramble", "count", "swap", "stream"]);
  const ENDLESS = new Set([...CSS_LOOP, "wave", "jelly", "swap"]);
  const ENTER = new Set(["rise", "drop", "flip", "type", "scramble", "count", "stream"]);
  const state = new Map();
  const calm = matchMedia("(prefers-reduced-motion:reduce)");

  const chars = s => Intl.Segmenter
    ? [...new Intl.Segmenter("ko", { granularity: "grapheme" }).segment(s)].map(x => x.segment)
    : [...s];
  const num = (v, d) => { const n = parseFloat(v); return n >= 0 ? n : d; };
  const speedOf = el => Math.max(.1, parseFloat(getComputedStyle(el).getPropertyValue("--fx-speed")) || 1);
  const make = (cls, text = "") => {
    const s = document.createElement("span");
    s.className = cls; s.textContent = text;
    return s;
  };
  const child = (el, cls) => [...el.children].find(c => c.classList.contains(cls));
  const words = s => s.split("|").map(w => w.trim()).filter(Boolean);

  /* ── 한글 타자: "한" → ㅎ, 하, 한 / "왜" → ㅇ, 오, 왜 ── */
  const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  const V1 = { 9: 8, 10: 8, 11: 8, 14: 13, 15: 13, 16: 13, 19: 18 };
  const T1 = { 3: 1, 5: 4, 6: 4, 9: 8, 10: 8, 11: 8, 12: 8, 13: 8, 14: 8, 15: 8, 18: 17 };
  function strokes(ch) {
    const c = ch.charCodeAt(0) - 0xAC00;
    if (ch.length !== 1 || c < 0 || c > 11171) return [ch];
    const l = Math.floor(c / 588), v = Math.floor(c % 588 / 28), t = c % 28;
    const join = (v, t) => String.fromCharCode(0xAC00 + l * 588 + v * 28 + t);
    const out = [CHO[l]];
    if (v in V1) out.push(join(V1[v], 0));
    out.push(join(v, 0));
    if (t in T1) out.push(join(v, T1[t]));
    if (t) out.push(join(v, t));
    return out;
  }

  const pick = s => s[Math.floor(Math.random() * s.length)];
  function noise(ch) {
    if (/[가-힣]/.test(ch)) return String.fromCharCode(0xAC00 + Math.floor(Math.random() * 11172));
    if (/[0-9]/.test(ch)) return pick("0123456789");
    if (/[a-z]/.test(ch)) return pick("abcdefghkmnopqrsuvxyz");
    if (/[A-Z]/.test(ch)) return pick("ABCDEFGHKLNPRSTUVXYZ");
    return ch;
  }

  /* ── 글자 상자 만들기 ── */
  /* 화면 읽기 프로그램에는 원문 한 번만, 눈에는 쪼갠 글자를 */
  function shell(el, text) {
    const vis = make("fx-vis");
    vis.setAttribute("aria-hidden", "true");
    el.replaceChildren(make("fx-sr", text), vis);
    return vis;
  }

  /* 움직임 없이 글자만 */
  function plain(el, st) {
    st.shown = st.name === "swap" ? words(st.text).join(", ") : st.text;
    el.textContent = st.shown;
  }

  /* 지금 보이는 글자가 우리가 그린 것인지 (아니면 앱이 바꾼 글자) */
  const owned = (el, st) => JS.has(st.name) &&
    (!!child(el, "fx-vis") || (st.shown != null && el.textContent === st.shown));

  function textOf(el) {
    const st = state.get(el);
    if (st && owned(el, st)) return st.text;
    return (child(el, "fx-sr") || el).textContent.trim();
  }

  function split(el, text) {
    const vis = shell(el, text);
    let i = 0;
    for (const part of text.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s/.test(part)) { vis.append(" "); continue; }
      const w = make("fx-w");
      for (const ch of chars(part)) {
        const c = make("fx-c", ch);
        c.style.setProperty("--i", i++);
        w.append(c);
      }
      vis.append(w);
    }
    return i;
  }

  /* ── 재생 ── */
  function run(st, ms, draw, done) {
    const t0 = performance.now();
    const tick = now => {
      const t = Math.max(0, now - t0);
      draw(Math.min(t, ms));
      if (t < ms) st.raf = requestAnimationFrame(tick); else done();
    };
    st.raf = requestAnimationFrame(tick);
  }

  function halt(st) { cancelAnimationFrame(st.raf); clearTimeout(st.timer); }

  function finish(el, st) {
    el.dispatchEvent(new CustomEvent("fx:done", { bubbles: true, detail: { name: st.name } }));
    if (state.get(el) === st && st.loop && !calm.matches && !el.classList.contains("fx-off"))
      st.timer = setTimeout(() => play(el), num(el.getAttribute("data-fx-loop"), 1.5) * 1000);
  }

  const PLAYERS = {
    type(el, st, k) {
      const list = chars(st.text), frames = [];
      list.forEach((ch, i) => strokes(ch).forEach(s => frames.push([i, s])));
      const vis = shell(el, st.text), done = make("fx-done"), rest = make("fx-rest", st.text);
      vis.append(done, rest);
      let last = -1;
      const step = 75 / k;
      run(st, frames.length * step, t => {
        const n = Math.min(frames.length - 1, Math.floor(t / step));
        if (n === last || n < 0) return;
        last = n;
        const [i, s] = frames[n];
        done.textContent = list.slice(0, i).join("") + s;
        rest.textContent = list.slice(i + 1).join("");
      }, () => finish(el, st));
    },

    scramble(el, st, k) {
      const list = chars(st.text), vis = shell(el, st.text);
      let last = -1;
      run(st, (400 + list.length * 90) / k, t => {
        const n = Math.floor(t * k / 45);
        if (n === last) return;
        last = n;
        vis.textContent = list.map((ch, i) => t * k >= 400 + i * 90 ? ch : noise(ch)).join("");
      }, () => { vis.textContent = st.text; finish(el, st); });
    },

    /* "1,234명", "98.6%"처럼 앞뒤 글자와 쉼표·소수점 모양을 지킵니다 */
    count(el, st, k) {
      const m = st.text.match(/-?\d[\d,]*(\.\d+)?/), vis = shell(el, st.text);
      vis.textContent = st.text;
      if (!m) return finish(el, st);
      const to = parseFloat(m[0].replace(/,/g, "")), d = m[1] ? m[1].length - 1 : 0;
      const from = st.num ?? (parseFloat(el.getAttribute("data-fx-from")) || 0);
      st.num = null;
      const head = st.text.slice(0, m.index), tail = st.text.slice(m.index + m[0].length);
      const fmt = n => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: m[0].includes(",") });
      vis.style.minWidth = vis.offsetWidth + "px";
      vis.textContent = head + fmt(from) + tail;
      run(st, 1600 / k, t => {
        const e = 1 - Math.pow(1 - t * k / 1600, 4);
        vis.textContent = head + fmt(from + (to - from) * e) + tail;
      }, () => { vis.textContent = st.text; vis.style.minWidth = ""; st.last = to; finish(el, st); });
    },

    swap(el, st, k) {
      const list = words(st.text), vis = still(el, st);
      if (list.length < 2) return;
      const next = () => {
        const old = vis.lastElementChild, w = old.offsetWidth;
        st.at = (st.at + 1) % list.length;
        const now = make("fx-in", list[st.at]);
        old.className = "fx-out";
        vis.append(now);
        vis.style.width = w + "px";
        const to = now.offsetWidth;
        vis.style.width = to + "px";
        st.timer = setTimeout(() => {
          old.remove(); now.className = ""; vis.style.width = "";
          wait();
        }, 450 / k);
      };
      const wait = () => { st.timer = setTimeout(next, num(el.getAttribute("data-fx-loop"), 1.6) * 1000 / k); };
      wait();
    },

    /* 써 둔 글을 답변처럼 흘려보내기 */
    stream(el, st, k) {
      st.queue = st.text; st.open = false;
      pour(el, st, k, false);
    }
  };

  /* swap의 멈춘 모습: 지금 낱말 하나 */
  function still(el, st) {
    const list = words(st.text), vis = shell(el, list.join(", "));
    st.at = (st.at || 0) % (list.length || 1);
    vis.append(make("", list[st.at] || ""));
    return vis;
  }

  /* 도착한 글자를 고르게 풀어 줍니다. 밀리면 빨라지고, 다 나타난 글자는 하나로 합칩니다 */
  function pour(el, st, k, live) {
    const vis = make("fx-vis"), text = document.createTextNode(""), rest = make("fx-rest", live ? "" : st.queue);
    vis.append(text, rest);
    el.replaceChildren(vis);
    el.setAttribute("aria-busy", "true");
    vis.addEventListener("animationend", e => {
      e.target.fxEnd = true;
      let s;
      while ((s = text.nextSibling) && s.fxEnd) { text.data += s.textContent; s.remove(); }
    });
    let last = 0;
    const tick = now => {
      st.raf = 0;
      if (st.queue && now - last >= 40 / k) {
        last = now;
        const list = chars(st.queue);
        /* 이모지가 반만 도착했을 수 있으니 마지막 글자는 잠시 기다립니다 */
        const keep = st.open && /[^\x00-\x7f가-힣]/.test(list[list.length - 1]) ? 1 : 0;
        const n = Math.min(list.length - keep, live ? Math.ceil(list.length / 10) : 2);
        if (n > 0) {
          const out = list.slice(0, n).join("");
          st.queue = st.queue.slice(out.length);
          rest.before(make("fx-s", out));
          if (!live) rest.textContent = st.queue;
        }
      }
      if (st.queue || st.open) st.raf = requestAnimationFrame(tick);
      else { el.removeAttribute("aria-busy"); finish(el, st); }
    };
    st.raf = requestAnimationFrame(tick);
  }

  function play(el) {
    const st = state.get(el);
    if (!st) return;
    halt(st);
    st.played = true;
    el.classList.remove("fx-idle", "fx-wait");
    const { name } = st;
    if (calm.matches) {
      if (JS.has(name)) plain(el, st);
      if (!ENDLESS.has(name)) st.timer = setTimeout(() => finish(el, st));
      return;
    }
    st.shown = null;
    const k = speedOf(el);
    if (PLAYERS[name]) return PLAYERS[name](el, st, k);
    let len = CSS_ONCE[name];
    if (name in SPLIT) {
      const n = split(el, st.text), d = SPLIT[name];
      if (d) len = d[0] + n * d[1];
    }
    el.classList.add("fx-re");
    void el.offsetWidth;
    el.classList.remove("fx-re");
    if (len) st.timer = setTimeout(() => finish(el, st), len / k * 1000);
  }

  /* 쉬는 상태로: 계속 움직이는 효과와 형광펜·밑줄만 해당 */
  function rest(el) {
    const st = state.get(el);
    if (!st) return;
    st.active = false;
    if (ENDLESS.has(st.name) || st.name in CSS_ONCE) { halt(st); el.classList.add("fx-idle"); }
  }

  /* ── 시작 시점 ── */
  /* 화면에 들어올 때 시작하고, 벗어나면 쉬어서 배터리를 아낍니다 */
  const io = new IntersectionObserver(list => {
    for (const { target: el, isIntersecting: on } of list) {
      const st = state.get(el);
      if (!st) continue;
      el.classList.toggle("fx-off", !on);
      const cycle = st.loop || st.name === "swap";
      if (!on) { if (cycle) halt(st); continue; }
      if (st.on !== "view") { if (cycle && st.active) play(el); continue; }
      if (st.played) { if (cycle) play(el); continue; }
      st.played = true;
      if (st.delay && !calm.matches) st.timer = setTimeout(() => play(el), st.delay * 1000);
      else play(el);
    }
  });

  function listen(el, st) {
    const area = el.closest("a,button,label,[data-fx-area]") || el;
    const opt = { signal: st.ctl.signal };
    const go = () => {
      if (st.active) return;
      st.active = true;
      halt(st);
      if (st.delay && !calm.matches) st.timer = setTimeout(() => play(el), st.delay * 1000); else play(el);
    };
    if (st.on === "hover") {
      for (const e of ["pointerenter", "focusin"]) area.addEventListener(e, go, opt);
      for (const e of ["pointerleave", "focusout"]) area.addEventListener(e, () => rest(el), opt);
    } else if (st.on === "click") {
      area.addEventListener("click", () => {
        if (st.active && ENDLESS.has(st.name)) return rest(el);
        st.active = false; go();
      }, opt);
    }
  }

  /* ── 붙이고 떼기 ── */
  function detach(el) {
    const st = state.get(el);
    if (!st) return;
    halt(st); st.ctl.abort(); io.unobserve(el);
    const mine = owned(el, st);
    state.delete(el);
    st.open = false;
    el.classList.remove("fx-off", "fx-re", "fx-idle", "fx-wait");
    el.removeAttribute("aria-busy");
    if (mine) el.textContent = st.text;
  }

  function remove(el) { detach(el); el.removeAttribute("data-fx"); }

  function apply(el, name, o = {}) {
    if (!JS.has(name) && !ENDLESS.has(name) && !(name in CSS_ONCE)) console.warn(`textfx: "${name}" 효과가 없습니다.`);
    const text = o.text ?? textOf(el);
    detach(el);
    if (JS.has(name) && o.text == null && [...el.children].some(c => !/^fx-/.test(c.className)))
      console.warn(`textfx: "${name}"은 글자만 다룹니다. 안쪽 태그가 사라집니다.`, el);
    if (JS.has(name) || o.text != null) el.textContent = text;
    el.setAttribute("data-fx", name);
    if (o.speed != null) el.style.setProperty("--fx-speed", o.speed);
    if (o.accent != null) el.style.setProperty("--fx-accent", o.accent);
    for (const key of ["loop", "on", "delay", "from"]) if (o[key] != null) el.setAttribute("data-fx-" + key, o[key]);
    const st = {
      name, text, played: false, active: false, ctl: new AbortController(),
      loop: el.hasAttribute("data-fx-loop"),
      on: el.getAttribute("data-fx-on") || "view",
      delay: num(el.getAttribute("data-fx-delay"), 0)
    };
    state.set(el, st);
    if (name === "swap") still(el, st);
    if (st.on !== "view") { el.classList.add("fx-idle"); listen(el, st); }
    else if (st.delay && !calm.matches) el.classList.add(ENTER.has(name) ? "fx-wait" : "fx-idle");
    io.observe(el);
    return el;
  }

  function scan(root = document) {
    for (const el of root.querySelectorAll("[data-fx]")) if (!state.has(el)) apply(el, el.getAttribute("data-fx"));
  }

  /* ── AI 답변 이어 쓰기 ── */
  function stream(el, o = {}) {
    apply(el, "stream", { ...o, text: "", on: "manual" });
    el.removeAttribute("data-fx-on");
    const st = state.get(el);
    el.classList.remove("fx-idle");
    Object.assign(st, { played: true, queue: "", open: true });
    const still = calm.matches;
    if (still) { el.textContent = ""; st.shown = ""; } else pour(el, st, speedOf(el), true);
    return {
      write(chunk) {
        if (!st.open) return;
        st.text += chunk;
        if (still) plain(el, st); else st.queue += chunk;
      },
      end() {
        if (!st.open) return;
        st.open = false;
        if (still) finish(el, st);
      }
    };
  }

  /* ── 앱이 바꾼 것 따라가기 ── */
  function sync(el) {
    const st = state.get(el), name = el.getAttribute("data-fx");
    if (!el.isConnected || !name) return detach(el);
    if (!st || st.name !== name) return apply(el, name);
    if (owned(el, st)) return;
    const text = textOf(el);
    if (text === st.text && !(JS.has(name) && st.played)) return;
    st.text = text;
    st.open = false;
    if (name === "count") st.num = st.last;       // 이전 숫자에서 이어서
    if (name === "swap") { halt(st); st.at = 0; if (!calm.matches) still(el, st); }
    if (!st.played || el.classList.contains("fx-idle")) return;
    if (ENDLESS.has(name) && !JS.has(name)) return;
    if (el.classList.contains("fx-off") && st.on === "view") { halt(st); st.played = false; return; }
    play(el);
  }

  new MutationObserver(list => {
    const dirty = new Set();
    const gather = n => {
      if (n.nodeType !== 1) return;
      if (n.hasAttribute("data-fx")) dirty.add(n);
      n.querySelectorAll("[data-fx]").forEach(e => dirty.add(e));
    };
    for (const r of list) {
      const t = r.target.nodeType === 1 ? r.target : r.target.parentElement;
      if (!t) continue;
      if (r.type === "attributes") { dirty.add(t); continue; }
      if (t.closest(".fx-vis,.fx-sr")) continue;
      const host = t.closest("[data-fx]");
      if (host) dirty.add(host);
      r.addedNodes.forEach(gather);
      r.removedNodes.forEach(gather);
    }
    dirty.forEach(sync);
  }).observe(document.documentElement, {
    childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["data-fx"]
  });

  calm.addEventListener("change", () => state.forEach((st, el) => { if (st.played && !st.open) play(el); }));
  window.TextFX = { version: "0.2", apply, play, remove, scan, stream };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", () => scan()); else scan();
})();
