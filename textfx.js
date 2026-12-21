/* textfx 0.3 — 글자 단위 효과와 재생 제어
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
  const SPLIT = { wave: 0, jelly: 0, rise: [.7, .05], drop: [.6, .06], flip: [.6, .07],
    blur: [.7, .07], fold: [.6, .08], converge: [.9, .03], shuffle: [1, .02], boil: 0, fall: 0, swing: 0, weight: 0, hop: 0, ring: 0 }; // [길이, 글자 간격]
  const CSS_ONCE = { marker: .8, underline: .7, tracking: .9, skew: .8, reveal: 1.1, pop: .7 };
  const CSS_LOOP = ["shimmer", "gradient", "fill", "neon", "glitch", "depth", "pulse", "stretch", "outline", "squiggle"];
  const JS = new Set([...Object.keys(SPLIT), "type", "scramble", "count", "swap", "stream",
    "odometer", "splitflap", "retype", "gooey", "pixelate", "particles", "split", "echo"]);
  const ENDLESS = new Set([...CSS_LOOP, "wave", "jelly", "swap", "boil", "fall", "swing", "weight", "hop", "ring", "split", "echo", "gooey"]);
  const ENTER = new Set(["rise", "drop", "flip", "type", "scramble", "count", "stream",
    "blur", "fold", "converge", "shuffle", "tracking", "skew", "reveal", "pop", "odometer", "splitflap", "retype", "pixelate", "particles"]);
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
    const w = words(st.text);
    st.shown = st.name === "swap" ? w.join(", ") : st.name === "gooey" ? w[0] || "" : st.name === "retype" ? w[w.length - 1] || "" : st.text;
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
        /* 글자마다 늘 같은 '흩어지는 방향'을 -1~1 사이로 정해 둡니다 */
        c.style.setProperty("--rx", Math.sin(i * 12.9 + 1).toFixed(3));
        c.style.setProperty("--ry", Math.cos(i * 7.3 + 2).toFixed(3));
        c.style.setProperty("--i", i++);
        w.append(c);
      }
      vis.append(w);
    }
    vis.style.setProperty("--n", i);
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

  /* 캔버스 효과용: 글자 자리를 그대로 두고 그 위에 같은 글꼴로 그립니다 */
  function board(el, st, pad) {
    const vis = shell(el, st.text), ghost = make("fx-ghost", st.text), cv = document.createElement("canvas");
    cv.className = "fx-cv"; vis.append(ghost, cv);
    const cs = getComputedStyle(el), size = parseFloat(cs.fontSize), p = Math.round(size * pad);
    const w = Math.max(1, ghost.offsetWidth), h = Math.max(1, ghost.offsetHeight);
    cv.width = w + p * 2; cv.height = h + p * 2;
    Object.assign(cv.style, { left: -p + "px", top: -p + "px", width: cv.width + "px", height: cv.height + "px" });
    const paint = g => {
      g.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      g.fillStyle = cs.color; g.textBaseline = "middle"; g.textAlign = "center";
      g.fillText(st.text, cv.width / 2, cv.height / 2, w);
    };
    return { vis, cv, g: cv.getContext("2d", { willReadFrequently: true }), paint };
  }

  /* 두 낱말이 녹아 붙게 하는 필터는 문서에 한 번만 넣습니다 */
  function goo() {
    if (document.getElementById("fx-goo")) return;
    document.body.insertAdjacentHTML("beforeend", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="fx-goo"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 30 -12"/></filter></svg>');
  }

  const PLAYERS = {
    odometer(el, st, k) {
      const vis = shell(el, st.text), cols = [];
      chars(st.text).forEach(ch => {
        if (/\s/.test(ch)) return vis.append(ch);
        const box = make("fx-od"), strip = make("fx-strip", [noise(ch), noise(ch), noise(ch), noise(ch), noise(ch), ch].join("\n"));
        box.append(make("fx-ghost", ch), strip); vis.append(box); cols.push(strip);
      });
      const len = 900 + cols.length * 120;
      run(st, len / k, t => cols.forEach((s, i) => {
        const p = Math.min(1, t * k / (900 + i * 120));
        s.style.transform = "translateY(" + -5 * (1 - Math.pow(1 - p, 3)) * 1.2 + "em)";
      }), () => finish(el, st));
    },

    splitflap(el, st, k) {
      const vis = shell(el, st.text), list = chars(st.text);
      const tiles = list.map(ch => { const t = make(/\s/.test(ch) ? "fx-gap" : "fx-tile", ch); vis.append(t); return t; });
      let last = -1;
      run(st, (600 + list.length * 140) / k, t => {
        const n = Math.floor(t * k / 80);
        if (n === last) return;
        last = n;
        tiles.forEach((e, i) => {
          if (e.className === "fx-gap") return;
          const done = t * k >= 600 + i * 140;
          e.textContent = done ? list[i] : noise(list[i]);
          e.classList.toggle("fx-turn", !done && n % 2 === 0);
        });
      }, () => { tiles.forEach((e, i) => { e.textContent = list[i]; e.classList.remove("fx-turn"); }); finish(el, st); });
    },

    retype(el, st, k) {
      const w = words(st.text), a = chars(w[0] || ""), b = chars(w[w.length - 1] || "");
      const vis = shell(el, w[w.length - 1] || ""), line = make("fx-line"), caret = make("fx-caret");
      vis.append(line, caret);
      const t1 = a.length * 90, t2 = t1 + 500, t3 = t2 + 500, total = t3 + b.length * 90;
      run(st, total / k, t => {
        const at = t * k;
        line.classList.toggle("fx-pick", at >= t2 && at < t3);
        line.textContent = at < t3 ? a.slice(0, Math.ceil(at / 90)).join("") : b.slice(0, Math.ceil((at - t3) / 90)).join("");
      }, () => { line.textContent = b.join(""); finish(el, st); });
    },

    gooey(el, st, k) {
      goo();
      const list = words(st.text), vis = shell(el, list.join(", "));
      const a = make("fx-a", list[0] || ""), b = make("fx-b", list[1] || list[0] || "");
      vis.append(a, b);
      const t0 = performance.now();
      const set = (e, p) => { e.style.filter = "blur(" + Math.min(.35, (1 / Math.max(p, .01) - 1) * .06) + "em)"; e.style.opacity = Math.pow(p, .4); };
      const tick = now => {
        /* 1.4초 멈춰 있다가 1초 동안 다음 낱말로 녹아 바뀝니다 */
        const t = (now - t0) * k, n = Math.floor(t / 2400), p = Math.max(0, (t % 2400 - 1400) / 1000);
        if (list.length > 1) { a.textContent = list[n % list.length]; b.textContent = list[(n + 1) % list.length]; }
        set(a, 1 - p); set(b, p);
        vis.classList.toggle("fx-melt", p > 0);
        st.raf = requestAnimationFrame(tick);
      };
      tick(t0);
    },

    pixelate(el, st, k) {
      const { vis, cv, g, paint } = board(el, st, .2);
      const src = document.createElement("canvas"); src.width = cv.width; src.height = cv.height;
      paint(src.getContext("2d"));
      const small = document.createElement("canvas"), sg = small.getContext("2d");
      const big = parseFloat(getComputedStyle(el).fontSize) / 4;
      run(st, 1200 / k, t => {
        const px = Math.max(1, Math.round(big * (1 - t * k / 1200)));
        small.width = Math.ceil(cv.width / px); small.height = Math.ceil(cv.height / px);
        sg.drawImage(src, 0, 0, small.width, small.height);
        g.imageSmoothingEnabled = false;
        g.clearRect(0, 0, cv.width, cv.height);
        g.drawImage(small, 0, 0, small.width * px, small.height * px);
      }, () => { vis.textContent = st.text; finish(el, st); });
    },

    particles(el, st, k) {
      const { vis, cv, g, paint } = board(el, st, 1);
      paint(g);
      const data = g.getImageData(0, 0, cv.width, cv.height).data, dots = [];
      for (let y = 0; y < cv.height; y += 3) for (let x = 0; x < cv.width; x += 3)
        if (data[(y * cv.width + x) * 4 + 3] > 128) dots.push([x, y, Math.random() * cv.width, Math.random() * cv.height]);
      const color = getComputedStyle(el).color;
      run(st, 1400 / k, t => {
        const e = 1 - Math.pow(1 - t * k / 1400, 3);
        g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = color;
        for (const [x, y, fx, fy] of dots) g.fillRect(fx + (x - fx) * e, fy + (y - fy) * e, 2.4, 2.4);
      }, () => { vis.textContent = st.text; finish(el, st); });
    },

    split(el, st) { copy(el, st); },
    echo(el, st) { copy(el, st); },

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

  /* 글자 복사본을 CSS가 겹쳐 그릴 수 있게 data-t에 담습니다 */
  function copy(el, st) {
    const vis = shell(el, st.text), line = make("fx-line", st.text);
    line.dataset.t = st.text; vis.append(line);
  }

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
      const cycle = st.loop || st.name === "swap" || st.name === "gooey";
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
  window.TextFX = { version: "0.3", apply, play, remove, scan, stream };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", () => scan()); else scan();
})();
