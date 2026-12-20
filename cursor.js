/* 마우스 효과: 커서를 따라다니거나 커서에 반응하는 것들 */
{
/* 마우스 위치와 그리기 반복을 맡는 도우미. 내보낸 코드에도 함께 들어갑니다 */
const MOVE = (root, draw) => {
  const box = root.querySelector(".ms"), cv = box.querySelector("canvas"), g = cv && cv.getContext("2d"), css = getComputedStyle(box);
  const m = { box, g, x: 0, y: 0, cx: 0, cy: 0, dx: 0, dy: 0, w: 1, h: 1, on: false };
  for (const k of ["a", "b", "ink", "bg"]) m[k] = css.getPropertyValue("--" + k).trim();
  /* 화면 주사율이 달라도 같은 빠르기로 따라가게 합니다 */
  m.ease = (r, dt) => 1 - Math.pow(1 - r, dt * 60);
  m.over = s => m.on && [...box.querySelectorAll(s)].find(e => { const r = e.getBoundingClientRect(); return m.cx >= r.left && m.cx <= r.right && m.cy >= r.top && m.cy <= r.bottom; });
  m.rect = e => { const r = e.getBoundingClientRect(), b = box.getBoundingClientRect(); return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2, w: r.width, h: r.height }; };
  const size = () => {
    m.w = box.clientWidth; m.h = box.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    if (cv && (cv.width !== Math.round(m.w * d) || cv.height !== Math.round(m.h * d))) { cv.width = Math.round(m.w * d); cv.height = Math.round(m.h * d); g.setTransform(d, 0, 0, d, 0, 0); }
  };
  const at = e => { const r = box.getBoundingClientRect(); m.cx = e.clientX; m.cy = e.clientY; m.x = e.clientX - r.left; m.y = e.clientY - r.top; if (!m.on) m.on = m.fresh = true; };
  box.addEventListener("pointermove", at);
  box.addEventListener("pointerdown", e => { at(e); m.down = true; });
  box.addEventListener("pointerleave", () => { m.on = false; });
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  let last = performance.now(), lx = 0, ly = 0;
  const tick = now => {
    if (!box.isConnected) return;
    const dt = Math.min((now - last) / 1000, .05) || .016; last = now; size();
    if (m.fresh) { lx = m.x; ly = m.y; }
    m.dx = m.x - lx; m.dy = m.y - ly; lx = m.x; ly = m.y;
    if (g) g.clearRect(0, 0, m.w, m.h);
    draw(m, dt, now / 1000);
    m.fresh = m.down = false;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const S = `body{margin:0}.ms{position:relative;height:var(--vh,100vh);overflow:hidden;background:var(--bg);color:var(--ink);touch-action:pan-y;container-type:size}.ms canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.ms .pt{position:absolute;left:0;top:0;pointer-events:none;will-change:transform;opacity:0;z-index:2}.ms .tt{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font-weight:800;font-size:clamp(28px,13cqw,104px);line-height:1.2;letter-spacing:-.03em;margin:0;word-break:keep-all}`;
const HIDE = `@media(hover:hover){.ms{cursor:none}}`;
const ROW = `.ro{position:absolute;inset:0;display:flex;flex-wrap:wrap;gap:20px;align-content:center;justify-content:center;align-items:center;padding:20px}.ro button{font:inherit;font-weight:700;border:0;border-radius:99px;min-height:48px;padding:0 22px;color:var(--ink);background:color-mix(in srgb,var(--ink) 14%,transparent)}`;
const CV = `<canvas aria-hidden="true"></canvas>`, TT = t => `<p class="tt">${t}</p>`;
const c = (id, n, u, p, css, h, j) => ({ id, n, u, p, c: S + css, h: `<div class="ms">${h}</div>`, j, lib: MOVE });

Catalog.add("cursor", { group: "마우스 효과", wrap: "fx-full", fams: [
{ n: "커서 바꾸기", d: "기본 화살표 대신 다른 모양을 씁니다.", ...PAL.ink, items: [
  c("ring", "늦게 따라오는 고리", "포트폴리오, 브랜드", "작은 점은 마우스에 딱 붙고 둥근 고리는 조금 늦게 따라오게 해 줘.", HIDE + ROW + `.dot{width:8px;height:8px;border-radius:50%;background:var(--ink)}.rg{width:44px;height:44px;border-radius:50%;border:2px solid var(--a)}`, `<div class="ro"><button>소개</button><button>작품</button></div><i class="pt rg" aria-hidden="true"></i><i class="pt dot" aria-hidden="true"></i>`, (root, move) => {
    const d = root.querySelector(".dot"), r = root.querySelector(".rg"); let x = 0, y = 0, s = 1;
    move(root, (m, dt) => {
      if (m.fresh) { x = m.x; y = m.y; }
      const k = m.ease(.16, dt); x += (m.x - x) * k; y += (m.y - y) * k; s += ((m.over("button") ? 1.8 : 1) - s) * k;
      d.style.transform = `translate(${m.x}px,${m.y}px) translate(-50%,-50%)`; r.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`;
      d.style.opacity = r.style.opacity = m.on ? 1 : 0;
    });
  }),
  c("invert", "색이 뒤집히는 동그라미", "큰 제목", "마우스를 따라다니는 동그라미 안에서 글자와 바탕의 색이 서로 뒤집히게 해 줘.", HIDE + `.iv{width:clamp(80px,30cqw,190px);aspect-ratio:1;border-radius:50%;background:#fff;mix-blend-mode:difference}`, TT("밤의<br>산책") + `<i class="pt iv" aria-hidden="true"></i>`, (root, move) => {
    const e = root.querySelector(".iv"); let x = 0, y = 0, s = 0;
    move(root, (m, dt) => { if (m.fresh) { x = m.x; y = m.y; } const k = m.ease(.18, dt); x += (m.x - x) * k; y += (m.y - y) * k; s += ((m.on ? 1 : 0) - s) * k; e.style.opacity = 1; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`; });
  }),
  c("blob", "늘어나는 물방울", "어린이, 놀이", "물방울이 마우스를 따라오면서 빠르게 움직일수록 그 방향으로 길쭉하게 늘어나게 해 줘.", HIDE + `.bl{width:54px;height:54px;border-radius:50%;background:var(--a)}`, `<i class="pt bl" aria-hidden="true"></i>`, (root, move) => {
    const e = root.querySelector(".bl"); let x = 0, y = 0, a = 0;
    move(root, (m, dt) => { if (m.fresh) { x = m.x; y = m.y; } const k = m.ease(.16, dt), dx = m.x - x, dy = m.y - y, far = Math.hypot(dx, dy); x += dx * k; y += dy * k; if (far > 1) a = Math.atan2(dy, dx); const s = Math.min(far / 90, .7); e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${a}rad) scale(${1 + s},${1 - s * .55})`; });
  }),
  c("goo", "끈적하게 이어지는 방울", "놀이, 음료", "방울 여러 개가 마우스를 따라오면서 서로 끈적하게 붙었다 떨어지게 해 줘.", HIDE + `.gb{position:absolute;inset:0;filter:url(#gooey);pointer-events:none}.gb i{border-radius:50%;background:var(--a)}`, `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="gooey"><feGaussianBlur in="SourceGraphic" stdDeviation="9"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter></svg><div class="gb" aria-hidden="true">${[58, 50, 43, 36, 29, 22].map(s => `<i class="pt" style="width:${s}px;height:${s}px"></i>`).join("")}</div>`, (root, move) => {
    const l = [...root.querySelectorAll(".gb i")], p = l.map(() => ({ x: 0, y: 0 }));
    move(root, (m, dt) => l.forEach((e, i) => { const q = p[i], to = i ? p[i - 1] : m; if (m.fresh) { q.x = m.x; q.y = m.y; } const k = m.ease(.26 - i * .022, dt); q.x += (to.x - q.x) * k; q.y += (to.y - q.y) * k; e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-50%)`; }));
  }),
  c("cross", "십자선", "지도, 설계, 게임", "마우스 자리에서 만나는 가로줄과 세로줄을 화면 끝까지 긋고 옆에 좌표를 보여 줘.", HIDE + `.lx,.ly{background:var(--a)}.lx{width:100%;height:1px}.ly{width:1px;height:100%}.xy{font:600 13px/1 ui-monospace,monospace;padding:7px 9px;border-radius:6px;background:var(--a);color:#14120f}`, `<i class="pt lx" aria-hidden="true"></i><i class="pt ly" aria-hidden="true"></i><b class="pt xy" aria-hidden="true"></b>`, (root, move) => {
    const [h, v, t] = [".lx", ".ly", ".xy"].map(s => root.querySelector(s));
    move(root, m => { for (const e of [h, v, t]) e.style.opacity = m.on ? 1 : 0; h.style.transform = `translateY(${m.y}px)`; v.style.transform = `translateX(${m.x}px)`; t.textContent = `${Math.round(m.x)}, ${Math.round(m.y)}`; t.style.transform = `translate(${m.x > m.w - 110 ? m.x - t.offsetWidth - 12 : m.x + 12}px,${m.y > m.h - 50 ? m.y - 38 : m.y + 12}px)`; });
  }),
  c("arrow", "가는 쪽을 보는 화살", "여행, 게임", "종이비행기가 마우스를 따라오면서 움직이는 방향으로 머리를 돌리게 해 줘.", HIDE + `.ar{width:58px;height:58px}`, `<svg class="pt ar" viewBox="0 0 60 60" aria-hidden="true"><path d="M56 30L6 8l10 22L6 52z" fill="var(--a)"/><path d="M56 30H16L6 52z" fill="#14120f55"/></svg>`, (root, move) => {
    const e = root.querySelector(".ar"); let x = 0, y = 0, a = 0;
    move(root, (m, dt) => { if (m.fresh) { x = m.x; y = m.y; } const k = m.ease(.14, dt), dx = m.x - x, dy = m.y - y; x += dx * k; y += dy * k; if (Math.hypot(dx, dy) > 3) { let d = Math.atan2(dy, dx) - a; d = Math.atan2(Math.sin(d), Math.cos(d)); a += d * m.ease(.2, dt); } e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${a}rad)`; });
  }),
  c("name", "이름표 달린 커서", "함께 쓰는 문서", "커서 옆에 이름표를 달고, 함께 보는 다른 사람의 커서도 다른 색으로 움직이게 해 줘.", HIDE + `.nm{display:flex;align-items:flex-start}.nm svg{width:24px;height:26px;flex:none}.nm b{margin:18px 0 0 -4px;padding:5px 12px;border-radius:4px 14px 14px 14px;font-size:15px;line-height:1.4;color:#14120f;white-space:nowrap}`, ["a", "b"].map((k, i) => `<div class="pt nm" aria-hidden="true"><svg viewBox="0 0 24 26"><path d="M2 2l19 8.5-8 2.5-3.5 8.5z" fill="var(--${k})"/></svg><b style="background:var(--${k})">${["나", "하늘"][i]}</b></div>`).join(""), (root, move) => {
    const [me, you] = root.querySelectorAll(".nm");
    move(root, (m, dt, t) => { me.style.opacity = m.on ? 1 : 0; me.style.transform = `translate(${m.x}px,${m.y}px)`; you.style.opacity = 1; you.style.transform = `translate(${m.w * (.42 + .3 * Math.sin(t * .7) + .05 * Math.sin(t * 2.3))}px,${m.h * (.42 + .28 * Math.cos(t * .9))}px)`; });
  }),
  c("hint", "할 일을 알려 주는 커서", "작품 목록, 영상", "그림 위에 올리면 커서가 커지면서 ‘보기’, ‘재생’처럼 할 수 있는 일을 글자로 보여 줘.", HIDE + `.hg{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14% 8%}.hg div{border-radius:14px;overflow:hidden}.hg svg{width:100%;height:100%;display:block}.ht{width:86px;height:86px;border-radius:50%;background:var(--a);color:#14120f;display:grid;place-items:center;font-weight:800;font-size:17px}.ht span{transition:opacity .15s}`, `<div class="hg"><div data-t="보기">${IMG(0)}</div><div data-t="재생">${IMG(3)}</div></div><div class="pt ht" aria-hidden="true"><span></span></div>`, (root, move) => {
    const e = root.querySelector(".ht"), s = e.firstElementChild; let x = 0, y = 0, z = .16;
    move(root, (m, dt) => { if (m.fresh) { x = m.x; y = m.y; } const o = m.over("[data-t]"), k = m.ease(.2, dt); x += (m.x - x) * k; y += (m.y - y) * k; z += ((o ? 1 : .16) - z) * k; if (o) s.textContent = o.dataset.t; s.style.opacity = o ? 1 : 0; e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${z})`; });
  }),
  c("orbit", "빙글빙글 도는 글자", "행사, 전시", "커서 둘레를 짧은 글이 동그랗게 감싸고 천천히 돌게 해 줘.", HIDE + `.ob{width:0;height:0}.ob span{position:absolute;left:0;top:0;font-weight:800;font-size:17px;line-height:1;transform-origin:0 0}.ob::before{content:"";position:absolute;width:12px;height:12px;margin:-6px;border-radius:50%;background:var(--a)}`, `<div class="pt ob" data-t="천천히 둘러보세요 · 봄 전시 · " aria-hidden="true"></div>`, (root, move) => {
    const e = root.querySelector(".ob"), l = [...e.dataset.t]; let x = 0, y = 0;
    e.innerHTML = l.map((ch, i) => `<span style="transform:rotate(${i / l.length * 360}deg) translate(-50%,-62px)">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
    move(root, (m, dt, t) => { if (m.fresh) { x = m.x; y = m.y; } const k = m.ease(.18, dt); x += (m.x - x) * k; y += (m.y - y) * k; e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${x}px,${y}px) rotate(${t * 45}deg)`; });
  }),
  c("snap", "단추에 달라붙는 테두리", "메뉴, 기기 화면", "커서 고리가 단추에 가까이 가면 단추 모양으로 변해 착 달라붙게 해 줘.", HIDE + ROW + `.sn{border:2.5px solid var(--a);box-sizing:border-box}`, `<div class="ro"><button>처음</button><button>이야기 보기</button><button>문의</button></div><i class="pt sn" aria-hidden="true"></i>`, (root, move) => {
    const e = root.querySelector(".sn"), q = { x: 0, y: 0, w: 30, h: 30 };
    move(root, (m, dt) => { const o = m.over("button"), r = o ? m.rect(o) : { x: m.x, y: m.y, w: 18, h: 18 }, k = m.ease(.22, dt); if (m.fresh) { q.x = m.x; q.y = m.y; } if (o) { r.x += (m.x - r.x) * .1; r.y += (m.y - r.y) * .1; } for (const n of ["x", "y", "w", "h"]) q[n] += (r[n] + (n === "w" || n === "h" ? 12 : 0) - q[n]) * k; e.style.opacity = m.on ? 1 : 0; e.style.width = q.w + "px"; e.style.height = q.h + "px"; e.style.borderRadius = "99px"; e.style.transform = `translate(${q.x - q.w / 2}px,${q.y - q.h / 2}px)`; });
  }),
  c("target", "모서리로 겨누기", "게임, 도구 화면", "네 모서리 꺾쇠가 커서 둘레를 돌다가 단추 위에서는 단추 네 귀퉁이를 딱 잡게 해 줘.", HIDE + ROW + `.ro button{border-radius:4px}.tg{width:0;height:0}.tg i{position:absolute;width:14px;height:14px;border:3px solid var(--a);border-right:0;border-bottom:0;margin:-1px}.tg::before{content:"";position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--a)}`, `<div class="ro"><button>시작하기</button><button>설정</button><button>나가기</button></div><div class="pt tg" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`, (root, move) => {
    const e = root.querySelector(".tg"), l = e.querySelectorAll("i"), q = { x: 0, y: 0, w: 40, h: 40, a: 0 };
    move(root, (m, dt) => { const o = m.over("button"), r = o ? m.rect(o) : { x: m.x, y: m.y, w: 26, h: 26 }, k = m.ease(o ? .24 : .34, dt); if (m.fresh) { q.x = m.x; q.y = m.y; } for (const n of ["x", "y"]) q[n] += (r[n] - q[n]) * k; for (const n of ["w", "h"]) q[n] += (r[n] + 14 - q[n]) * k; q.a = o ? q.a + (Math.round(q.a / 360) * 360 - q.a) * k : q.a + dt * 120; e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${q.x}px,${q.y}px) rotate(${q.a}deg)`; [[-1, -1, 0], [1, -1, 90], [1, 1, 180], [-1, 1, 270]].forEach(([a, b, d], i) => { l[i].style.transform = `translate(${a * q.w / 2 - (a > 0 ? 14 : 0)}px,${b * q.h / 2 - (b > 0 ? 14 : 0)}px) rotate(${d}deg)`; }); });
  }),
  c("clock", "시계 커서", "재미, 옛날 감성", "숫자가 커서 둘레에 시계처럼 둘러서 따라오고 바늘이 지금 시각을 가리키게 해 줘.", HIDE, CV, (root, move) => {
    const p = Array.from({ length: 13 }, () => ({ x: 0, y: 0 }));
    move(root, (m, dt) => {
      const g = m.g, d = new Date(), R = 58; if (!m.on) return;
      p.forEach((q, i) => { if (m.fresh) { q.x = m.x; q.y = m.y; } const k = m.ease(.3 - i * .016, dt); q.x += (m.x - q.x) * k; q.y += (m.y - q.y) * k; });
      g.font = "800 17px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = m.ink;
      for (let i = 1; i <= 12; i++) g.fillText(i, p[i].x + Math.sin(i * Math.PI / 6) * R, p[i].y - Math.cos(i * Math.PI / 6) * R);
      const s = d.getSeconds() + d.getMilliseconds() / 1000, n = d.getMinutes() + s / 60, h = d.getHours() % 12 + n / 60; g.lineCap = "round";
      for (const [v, len, w, col] of [[h / 12, 24, 5, m.ink], [n / 60, 36, 3.5, m.ink], [s / 60, 42, 2, m.a]]) { g.beginPath(); g.moveTo(p[0].x, p[0].y); g.lineTo(p[0].x + Math.sin(v * Math.PI * 2) * len, p[0].y - Math.cos(v * Math.PI * 2) * len); g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
    });
  })
] },
{ n: "자취 남기기", d: "지나간 길에 흔적이 남았다가 사라집니다.", ...PAL.ink, items: [
  c("comet", "빛 꼬리", "첫 화면, 밤 분위기", "마우스가 지나간 길에 끝으로 갈수록 가늘어지는 빛 꼬리가 남았다가 사라지게 해 줘.", "", CV, (root, move) => {
    const p = [];
    move(root, (m, dt, t) => {
      const g = m.g; if (m.fresh) p.length = 0; if (m.on) p.push({ x: m.x, y: m.y, t }); while (p.length && t - p[0].t > .45) p.shift();
      g.lineCap = "round"; g.strokeStyle = m.a; g.shadowColor = m.a; g.shadowBlur = 16;
      for (let i = 1; i < p.length; i++) { const k = 1 - (t - p[i].t) / .45; g.lineWidth = 14 * k; g.beginPath(); g.moveTo(p[i - 1].x, p[i - 1].y); g.lineTo(p[i].x, p[i].y); g.stroke(); }
      g.globalAlpha = 1; g.shadowBlur = 0;
    });
  }),
  c("rainbow", "무지개 띠", "어린이, 축제", "마우스가 지나간 길에 무지개 띠가 펄럭이며 따라오게 해 줘.", "", CV, (root, move) => {
    const C = ["#ff4b2b", "#ff9f1c", "#ffd84d", "#17b890", "#3fa9f5", "#8ea2ff"], N = 34, p = [];
    move(root, (m, dt) => {
      const g = m.g; if (m.fresh) { p.length = 0; for (let i = 0; i < N; i++) p.push({ x: m.x, y: m.y }); } if (!p.length || !m.on) return;
      p[0].x = m.x; p[0].y = m.y; for (let i = 1; i < N; i++) { const k = m.ease(.42, dt); p[i].x += (p[i - 1].x - p[i].x) * k; p[i].y += (p[i - 1].y - p[i].y) * k; }
      g.lineWidth = 6; g.lineJoin = g.lineCap = "round";
      C.forEach((col, j) => { g.strokeStyle = col; g.beginPath(); p.forEach((q, i) => { const n = p[Math.min(i + 1, N - 1)], a = p[Math.max(i - 1, 0)], dx = n.x - a.x, dy = n.y - a.y, l = Math.hypot(dx, dy) || 1, o = (j - 2.5) * 5.5 * Math.min(1, l / 6); g[i ? "lineTo" : "moveTo"](q.x - dy / l * o, q.y + dx / l * o); }); g.stroke(); });
    });
  }),
  c("strings", "실 가닥", "음악, 예술", "가는 실 여러 가닥이 저마다 다른 탄력으로 출렁이며 마우스를 따라오게 해 줘.", "", CV, (root, move) => {
    const S = Array.from({ length: 9 }, (_, i) => ({ k: 60 + i * 14, d: 7 + i * .5, p: Array.from({ length: 26 }, () => ({ x: 0, y: 0 })), vx: 0, vy: 0 }));
    move(root, (m, dt) => {
      const g = m.g; g.lineWidth = 1.8; g.lineJoin = g.lineCap = "round";
      S.forEach((s, j) => { const h = s.p[0]; if (m.fresh) { s.p.forEach(q => { q.x = m.x; q.y = m.y; }); s.vx = s.vy = 0; }
        s.vx += ((m.x - h.x) * s.k - s.vx * s.d) * dt; s.vy += ((m.y - h.y) * s.k - s.vy * s.d) * dt; h.x += s.vx * dt; h.y += s.vy * dt;
        for (let i = 1; i < s.p.length; i++) { const k = m.ease(.45, dt); s.p[i].x += (s.p[i - 1].x - s.p[i].x) * k; s.p[i].y += (s.p[i - 1].y - s.p[i].y) * k; }
        if (!m.on) return; g.strokeStyle = [m.a, m.b, m.ink][j % 3]; g.beginPath(); s.p.forEach((q, i) => g[i ? "lineTo" : "moveTo"](q.x, q.y)); g.stroke(); });
    });
  }),
  c("echo", "겹겹이 남는 화살표", "옛날 컴퓨터 감성", "마우스 화살표의 잔상이 줄줄이 따라오며 뒤로 갈수록 흐려지게 해 줘.", HIDE + `.ec{width:30px;height:34px}`, Array.from({ length: 9 }, (_, i) => `<svg class="pt ec" style="z-index:${9 - i}" viewBox="0 0 24 27" aria-hidden="true"><path d="M3 2v20l5.5-5 3.5 8 4-1.8-3.5-7.7H20z" fill="${i ? "var(--a)" : "var(--ink)"}" stroke="#14120f" stroke-width="1.5"/></svg>`).join(""), (root, move) => {
    const l = [...root.querySelectorAll(".ec")], p = l.map(() => ({ x: 0, y: 0 }));
    move(root, (m, dt) => l.forEach((e, i) => { const q = p[i], to = i ? p[i - 1] : m, k = i ? m.ease(.32, dt) : 1; if (m.fresh) { q.x = m.x; q.y = m.y; } q.x += (to.x - q.x) * k; q.y += (to.y - q.y) * k; e.style.opacity = m.on ? 1 - i / 9.5 : 0; e.style.transform = `translate(${q.x - 3}px,${q.y - 2}px)`; }));
  }),
  c("pixel", "네모 칸 자취", "게임, 기술", "마우스가 지나간 자리의 네모 칸에 색이 켜졌다가 서서히 꺼지게 해 줘.", "", CV, (root, move) => {
    const on = new Map(), Z = 28;
    move(root, (m, dt) => {
      const g = m.g, n = Math.ceil(Math.hypot(m.dx, m.dy) / 10) || 1;
      if (m.on) for (let i = 0; i < n; i++) on.set(Math.floor((m.x - m.dx * i / n) / Z) + "," + Math.floor((m.y - m.dy * i / n) / Z), 1);
      for (const [k, v] of on) { const [x, y] = k.split(",").map(Number); if (v <= 0) { on.delete(k); continue; } g.globalAlpha = v; g.fillStyle = (x + y) % 3 ? m.a : m.b; g.fillRect(x * Z + 1, y * Z + 1, Z - 2, Z - 2); on.set(k, v - dt / .9); }
      g.globalAlpha = 1;
    });
  }),
  c("ink", "번지는 물감", "예술, 전시", "마우스가 지나간 자리에 물감이 번지듯 넓게 퍼졌다가 옅어지게 해 줘.", `.ms canvas{filter:blur(7px) saturate(1.3)}`, CV, (root, move) => {
    const p = []; let far = 0, n = 0;
    move(root, (m, dt) => {
      const g = m.g; far += Math.hypot(m.dx, m.dy); if (m.on && far > 13) { far = 0; n++; p.push({ x: m.x + (Math.random() - .5) * 12, y: m.y + (Math.random() - .5) * 12, t: 0, r: 26 + Math.random() * 34, c: [m.a, m.b, "#ffd84d"][Math.floor(n / 16) % 3] }); }
      for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt / 1.6; if (q.t >= 1) { p.splice(i, 1); continue; } g.globalAlpha = (1 - q.t) * .75; g.fillStyle = q.c; g.beginPath(); g.arc(q.x, q.y, 8 + q.r * (1 - Math.pow(1 - q.t, 3)), 0, 7); g.fill(); } g.globalAlpha = 1;
    });
  }),
  c("brush", "붓글씨 선", "서예, 손글씨", "천천히 움직이면 굵고 빠르게 움직이면 가는 붓 자국이 남았다가 사라지게 해 줘.", "", CV, (root, move) => {
    const p = []; let w = 10;
    move(root, (m, dt, t) => {
      const g = m.g; if (m.fresh) p.length = 0; const v = Math.hypot(m.dx, m.dy) / dt; w += (Math.max(3, 24 - v / 45) - w) * m.ease(.14, dt); if (m.on && v > 4) p.push({ x: m.x, y: m.y, w, t }); while (p.length && t - p[0].t > 1.6) p.shift();
      g.strokeStyle = m.ink; g.lineCap = "round";
      for (let i = 1; i < p.length; i++) { const a = 1 - (t - p[i].t) / 1.6; g.globalAlpha = Math.min(1, a * 2.2); g.lineWidth = p[i].w; g.beginPath(); g.moveTo(p[i - 1].x, p[i - 1].y); g.lineTo(p[i].x, p[i].y); g.stroke(); } g.globalAlpha = 1;
    });
  }),
  c("photo", "사진 흩뿌리기", "사진가, 작품 소개", "마우스를 움직이면 지나간 길을 따라 사진이 한 장씩 톡톡 나타났다가 사라지게 해 줘.", `.ph{width:clamp(92px,36cqw,210px);aspect-ratio:4/3;border-radius:10px;overflow:hidden;box-shadow:0 10px 26px #0006}.ph svg{width:100%;height:100%;display:block}`, [0, 1, 2, 3, 0, 1, 2, 3].map(i => `<div class="pt ph" aria-hidden="true">${IMG(i)}</div>`).join(""), (root, move) => {
    const l = [...root.querySelectorAll(".ph")].map(e => ({ e, t: 9, x: 0, y: 0, a: 0 })); let n = 0, far = 99, z = 1;
    move(root, (m, dt) => { far += Math.hypot(m.dx, m.dy); if (m.on && far > 62) { far = 0; const q = l[n++ % l.length]; q.t = 0; q.x = m.x; q.y = m.y; q.a = (Math.random() - .5) * 22; q.e.style.zIndex = ++z; } for (const q of l) { q.t += dt; const a = Math.min(q.t / .22, 1), o = Math.max(0, Math.min(1, (1.05 - q.t) / .3)); q.e.style.opacity = q.t > 1.05 ? 0 : o; q.e.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-50%) rotate(${q.a}deg) scale(${(.5 + .5 * (1 - Math.pow(1 - a, 3))) * (.85 + .15 * o)})`; } });
  }),
  c("text", "졸졸 따라오는 글자", "인사말, 개인 사이트", "짧은 문장이 한 글자씩 줄지어 마우스를 따라오며 출렁이게 해 줘.", `.tc{font-weight:800;font-size:26px;line-height:1}`, `<div data-t="만나서 반가워요" class="tw" aria-hidden="true"></div>`, (root, move) => {
    const w = root.querySelector(".tw"); w.innerHTML = [...w.dataset.t].map(ch => `<span class="pt tc">${ch}</span>`).join(""); const l = [...w.children], p = l.map(() => ({ x: 0, y: 0 }));
    move(root, (m, dt, t) => l.forEach((e, i) => { const q = p[i], to = i ? p[i - 1] : m; const sx = Math.max(8, Math.min(m.x + 18, m.w - l.length * 22 - 8)); if (m.fresh) { q.x = sx + i * 22; q.y = m.y; } const k = m.ease(i ? .3 : .4, dt); q.x += ((i ? to.x + 22 : sx) - q.x) * k; q.y += (to.y - q.y) * k; e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${q.x}px,${q.y - 12 + Math.sin(t * 5 - i * .6) * 3}px)`; }));
  }),
  c("snake", "점 기차", "놀이, 첫 화면", "크기가 점점 작아지는 점들이 한 줄로 이어져 마우스를 따라오게 해 줘.", HIDE + `.sk{border-radius:50%}`, Array.from({ length: 14 }, (_, i) => `<i class="pt sk" style="width:${34 - i * 2}px;height:${34 - i * 2}px;background:color-mix(in srgb,var(--a) ${100 - i * 7}%,var(--b))" aria-hidden="true"></i>`).join(""), (root, move) => {
    const l = [...root.querySelectorAll(".sk")], p = l.map(() => ({ x: 0, y: 0 }));
    move(root, (m, dt) => l.forEach((e, i) => { const q = p[i], to = i ? p[i - 1] : m, k = m.ease(i ? .36 : .6, dt); if (m.fresh) { q.x = m.x; q.y = m.y; } q.x += (to.x - q.x) * k; q.y += (to.y - q.y) * k; e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-50%)`; }));
  }),
  c("foot", "발자국", "여행, 반려동물", "마우스가 지나간 길에 왼발 오른발 발자국이 번갈아 찍혔다가 사라지게 해 줘.", "", CV, (root, move) => {
    const p = []; let x = 0, y = 0, side = 1;
    move(root, (m, dt) => {
      const g = m.g; if (m.fresh) { x = m.x; y = m.y; } const dx = m.x - x, dy = m.y - y; if (m.on && Math.hypot(dx, dy) > 32) { const a = Math.atan2(dy, dx); side = -side; p.push({ x: m.x - Math.sin(a) * 11 * side, y: m.y + Math.cos(a) * 11 * side, a, t: 0 }); x = m.x; y = m.y; }
      g.fillStyle = m.a; for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt; if (q.t > 2.4) { p.splice(i, 1); continue; } g.save(); g.globalAlpha = Math.min(1, (2.4 - q.t) / 1.2); g.translate(q.x, q.y); g.rotate(q.a); g.beginPath(); g.ellipse(0, 0, 8, 7, 0, 0, 7); g.fill(); for (const [a, b] of [[10, -7], [13, 0], [10, 7]]) { g.beginPath(); g.arc(a, b, 3.2, 0, 7); g.fill(); } g.restore(); }
    });
  }),
  c("water", "물 위의 파문", "휴식, 자연", "마우스가 지나가는 자리마다 물결 고리가 퍼지며 옅어지게 해 줘.", "", CV, (root, move) => {
    const p = []; let far = 99;
    move(root, (m, dt) => {
      const g = m.g; far += Math.hypot(m.dx, m.dy); if (m.on && far > 46) { far = 0; p.push({ x: m.x, y: m.y, t: 0 }); }
      g.strokeStyle = m.b; for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt / 1.5; if (q.t >= 1) { p.splice(i, 1); continue; } for (const o of [0, .16]) { const k = q.t - o; if (k <= 0) continue; g.globalAlpha = (1 - q.t) * (o ? .5 : 1); g.lineWidth = 2.6 * (1 - q.t) + .4; g.beginPath(); g.ellipse(q.x, q.y, 92 * (1 - Math.pow(1 - k, 2)), 56 * (1 - Math.pow(1 - k, 2)), 0, 0, 7); g.stroke(); } } g.globalAlpha = 1;
    });
  }),
  c("balloon", "끈에 매달린 풍선", "축제, 어린이", "커서가 끈을 쥐고 있고 끝에 달린 풍선이 둥실 떠서 흔들리며 따라오게 해 줘.", "", CV, (root, move) => {
    const N = 9, L = 6, p = [];
    move(root, (m, dt, t) => {
      const g = m.g; if (m.fresh) { p.length = 0; for (let i = 0; i < N; i++) p.push({ x: m.x, y: m.y - i * L, ox: m.x, oy: m.y - i * L }); } if (!p.length || !m.on) return;
      for (let i = 1; i < N; i++) { const q = p[i], vx = (q.x - q.ox) * .9, vy = (q.y - q.oy) * .9; q.ox = q.x; q.oy = q.y; q.x += vx + (i === N - 1 ? Math.sin(t * 1.4) * .03 : 0); q.y += vy - (i === N - 1 ? 2600 : 200) * dt * dt; }
      for (let r = 0; r < 12; r++) { p[0].x = m.x; p[0].y = m.y; for (let i = 1; i < N; i++) { const a = p[i - 1], b = p[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - L) / d / (i === 1 ? 1 : 2); b.x -= dx * f; b.y -= dy * f; if (i > 1) { a.x += dx * f; a.y += dy * f; } } }
      const e = p[N - 1], a = p[N - 3], an = Math.atan2(e.y - a.y, e.x - a.x); g.strokeStyle = m.ink; g.lineWidth = 1.6; g.beginPath(); p.forEach((q, i) => g[i ? "lineTo" : "moveTo"](q.x, q.y)); g.stroke();
      g.save(); g.translate(e.x, e.y); g.rotate(an + Math.PI / 2); g.fillStyle = m.a; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-44, -22, -34, -74, 0, -74); g.bezierCurveTo(34, -74, 44, -22, 0, 0); g.fill(); g.beginPath(); g.moveTo(0, -2); g.lineTo(-6, 7); g.lineTo(6, 7); g.fill(); g.fillStyle = "#ffffff80"; g.beginPath(); g.ellipse(-12, -52, 5, 11, .5, 0, 7); g.fill(); g.restore();
    });
  })
] },
{ n: "조각 흩날리기", d: "움직이거나 누를 때 작은 조각이 나옵니다.", ...PAL.ink, items: [
  c("dust", "반짝이 가루", "마법, 생일", "마우스가 지나간 자리에서 별 모양 가루가 반짝이며 아래로 떨어지게 해 줘.", "", CV, (root, move) => {
    const p = [];
    move(root, (m, dt) => {
      const g = m.g, n = m.on ? Math.min(3, Math.round(Math.hypot(m.dx, m.dy) / 5)) : 0; for (let i = 0; i < n && p.length < 160; i++) p.push({ x: m.x - m.dx * Math.random(), y: m.y - m.dy * Math.random(), vx: (Math.random() - .5) * 50, vy: Math.random() * -30, t: 0, s: 4 + Math.random() * 8, c: [m.a, m.b, "#ffd84d", m.ink][Math.floor(Math.random() * 4)], o: Math.random() * 6 });
      for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt; if (q.t > 1.2) { p.splice(i, 1); continue; } q.vy += 150 * dt; q.x += q.vx * dt; q.y += q.vy * dt; const s = q.s * (1 - q.t / 1.2) * (.6 + .4 * Math.sin(q.t * 18 + q.o)); g.fillStyle = q.c; g.beginPath(); g.moveTo(q.x, q.y - s); g.quadraticCurveTo(q.x, q.y, q.x + s, q.y); g.quadraticCurveTo(q.x, q.y, q.x, q.y + s); g.quadraticCurveTo(q.x, q.y, q.x - s, q.y); g.quadraticCurveTo(q.x, q.y, q.x, q.y - s); g.fill(); }
    });
  }),
  c("spark", "튀는 불티", "게임, 작업장", "마우스를 빠르게 움직이면 뒤쪽으로 불티가 튀어 나가게 해 줘.", "", CV, (root, move) => {
    const p = [];
    move(root, (m, dt) => {
      const g = m.g, v = Math.hypot(m.dx, m.dy), a = Math.atan2(-m.dy, -m.dx); if (m.on) for (let i = 0; i < Math.min(5, v / 3) && p.length < 200; i++) { const d = a + (Math.random() - .5) * 1.5, s = 120 + Math.random() * 260; p.push({ x: m.x, y: m.y, vx: Math.cos(d) * s, vy: Math.sin(d) * s, t: 0, l: .3 + Math.random() * .4 }); }
      g.lineCap = "round"; for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt; if (q.t > q.l) { p.splice(i, 1); continue; } q.vy += 420 * dt; q.x += q.vx * dt; q.y += q.vy * dt; const k = 1 - q.t / q.l; g.strokeStyle = k > .55 ? "#fff1b8" : m.a; g.globalAlpha = k; g.lineWidth = 2.6; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x - q.vx * .035, q.y - q.vy * .035); g.stroke(); } g.globalAlpha = 1;
    });
  }),
  c("soap", "비눗방울", "어린이, 세탁", "마우스가 지나간 자리에서 비눗방울이 하늘하늘 떠오르다가 톡 터지게 해 줘.", "", CV, (root, move) => {
    const p = []; let far = 0;
    move(root, (m, dt) => {
      const g = m.g; far += Math.hypot(m.dx, m.dy); if (m.on && far > 22 && p.length < 60) { far = 0; p.push({ x: m.x, y: m.y, r: 6 + Math.random() * 16, t: 0, l: 1.2 + Math.random() * 1.1, o: Math.random() * 6 }); }
      for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt; if (q.t > q.l + .16) { p.splice(i, 1); continue; } q.y -= (34 + q.r) * dt; const x = q.x + Math.sin(q.t * 3 + q.o) * 9, e = q.t - q.l, r = q.r * Math.min(1, q.t / .25); g.strokeStyle = m.ink; if (e > 0) { g.globalAlpha = 1 - e / .16; g.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, s = r + e * 60; g.beginPath(); g.moveTo(x + Math.cos(a) * s, q.y + Math.sin(a) * s); g.lineTo(x + Math.cos(a) * (s + 5), q.y + Math.sin(a) * (s + 5)); g.stroke(); } g.globalAlpha = 1; continue; } g.lineWidth = 1.6; g.globalAlpha = .85; g.beginPath(); g.arc(x, q.y, r, 0, 7); g.stroke(); g.globalAlpha = .16; g.fillStyle = m.b; g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(x, q.y, r * .65, 3.5, 4.5); g.stroke(); }
    });
  }),
  c("smoke", "피어오르는 연기", "카페, 찻집", "마우스를 따라 옅은 연기가 피어올라 위로 흩어지게 해 줘.", "", CV, (root, move) => {
    const p = []; let w = 0;
    move(root, (m, dt) => {
      const g = m.g; w += dt; if (m.on && w > .03) { w = 0; for (let i = 0; i < 2; i++) p.push({ x: m.x - m.dx * i / 2 + (Math.random() - .5) * 8, y: m.y - m.dy * i / 2, vx: (Math.random() - .5) * 26 + m.dx, t: 0 }); }
      for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt / 1.7; if (q.t >= 1) { p.splice(i, 1); continue; } q.y -= 62 * dt; q.x += q.vx * dt * (1 - q.t); const r = 10 + q.t * 52, f = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r); f.addColorStop(0, m.ink); f.addColorStop(1, "transparent"); g.globalAlpha = .17 * (1 - q.t); g.fillStyle = f; g.beginPath(); g.arc(q.x, q.y, r, 0, 7); g.fill(); } g.globalAlpha = 1;
    });
  }),
  c("click", "누르면 튀는 선", "어디서나", "누르는 자리에서 짧은 선 열 개가 사방으로 톡 튀었다 사라지게 해 줘.", "", CV, (root, move) => {
    const p = [];
    move(root, (m, dt) => {
      const g = m.g; if (m.down) p.push({ x: m.x, y: m.y, t: 0 }); g.lineCap = "round"; g.lineWidth = 4; g.strokeStyle = m.a;
      for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt / .5; if (q.t >= 1) { p.splice(i, 1); continue; } const e = 1 - Math.pow(1 - q.t, 3), r = 12 + 46 * e, l = 20 * (1 - q.t); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; g.beginPath(); g.moveTo(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r); g.lineTo(q.x + Math.cos(a) * (r + l), q.y + Math.sin(a) * (r + l)); g.stroke(); } }
    });
  }),
  c("note", "음표 날리기", "음악, 공연", "마우스를 움직이면 음표가 좌우로 흔들리며 위로 날아가게 해 줘.", "", CV, (root, move) => {
    const p = []; let far = 0;
    move(root, (m, dt) => {
      const g = m.g; far += Math.hypot(m.dx, m.dy); if (m.on && far > 36) { far = 0; p.push({ x: m.x, y: m.y, t: 0, c: "♪♫♬"[Math.floor(Math.random() * 3)], s: 24 + Math.random() * 16, k: [m.a, m.b, m.ink][Math.floor(Math.random() * 3)], o: Math.random() * 6 }); }
      g.textAlign = "center"; for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; q.t += dt / 1.7; if (q.t >= 1) { p.splice(i, 1); continue; } const w = Math.sin(q.t * 7 + q.o); g.save(); g.globalAlpha = Math.min(1, (1 - q.t) * 2); g.translate(q.x + w * 13, q.y - q.t * 115); g.rotate(w * .25); g.fillStyle = q.k; g.font = `700 ${q.s}px sans-serif`; g.fillText(q.c, 0, 0); g.restore(); }
    });
  })
] },
{ n: "화면이 반응하기", d: "커서는 그대로 두고 화면 속 그림과 글자가 반응합니다.", ...PAL.ink, items: [
  c("eyes", "따라보는 눈", "404, 어린이", "커다란 두 눈이 마우스가 있는 쪽을 쳐다보고 가끔 깜빡이게 해 줘.", `.ey{position:absolute;inset:0;display:flex;gap:4cqw;align-items:center;justify-content:center}.ey div{width:min(30cqw,42cqh);aspect-ratio:1/1.15;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #14120f;display:grid;place-items:center;animation:bk 4.2s infinite}.ey i{width:42%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 68% 30%,#fff 0 13%,#14120f 14%)}@keyframes bk{0%,94%,100%{transform:none}97%{transform:scaleY(.06)}}`, `<div class="ey" role="img" aria-label="마우스를 바라보는 두 눈"><div><i></i></div><div><i></i></div></div>`, (root, move) => {
    const l = [...root.querySelectorAll(".ey div")].map(e => ({ e, i: e.firstElementChild, x: 0, y: 0 }));
    move(root, (m, dt) => l.forEach(q => { const r = m.rect(q.e), dx = m.on ? m.x - r.x : 0, dy = m.on ? m.y - r.y : 0, d = Math.hypot(dx, dy) || 1, f = Math.min(d, r.w * .25), k = m.ease(.2, dt); q.x += (dx / d * f - q.x) * k; q.y += (dy / d * f - q.y) * k; q.i.style.transform = `translate(${q.x}px,${q.y}px)`; }));
  }),
  c("lens", "돋보기", "작은 글, 지도", "마우스 자리에 둥근 돋보기를 두고 그 아래 글이 크게 보이게 해 줘.", HIDE + `.ms .tx{position:absolute;inset:0;margin:0;display:grid;place-content:center;padding:8%;font-size:clamp(13px,4.6cqw,26px);line-height:1.8;text-align:center;font-weight:500}.ln{width:132px;height:132px;border-radius:50%;overflow:hidden;background:var(--bg);box-shadow:0 0 0 4px var(--a),0 12px 30px #0007}.ln div{position:absolute;left:0;top:0;transform-origin:0 0}`, `<p class="tx">섬의 아침은 일찍 시작됩니다. 배가 들어오면 골목마다 문이 열리고 갓 구운 빵 냄새가 언덕까지 올라옵니다.</p><div class="pt ln" aria-hidden="true"><div></div></div>`, (root, move) => {
    const e = root.querySelector(".ln"), d = e.firstElementChild, Z = 2; d.append(root.querySelector(".tx").cloneNode(true)); let s = 0;
    move(root, (m, dt) => { s += ((m.on ? 1 : 0) - s) * m.ease(.2, dt); d.style.width = m.w + "px"; d.style.height = m.h + "px"; d.style.transform = `translate(${66 - m.x * Z}px,${66 - m.y * Z}px) scale(${Z})`; e.style.opacity = s > .02 ? 1 : 0; e.style.transform = `translate(${m.x - 66}px,${m.y - 66}px) scale(${s})`; });
  }),
  c("xray", "겹친 그림 비춰 보기", "전후 비교, 낮과 밤", "그림 위에서 마우스를 움직이면 동그란 창 안에만 다른 그림이 보이게 해 줘.", `.ms>svg{position:absolute;inset:0;width:100%;height:100%}.ms>svg+svg{clip-path:circle(var(--r,0px) at var(--x,50%) var(--y,50%))}`, IMG(0) + IMG(3), (root, move) => {
    const e = root.querySelectorAll(".ms>svg")[1]; let x = 0, y = 0, r = 0;
    move(root, (m, dt) => { if (m.fresh) { x = m.x; y = m.y; } const k = m.ease(.18, dt); x += (m.x - x) * k; y += (m.y - y) * k; r += ((m.on ? Math.min(m.w, m.h) * .3 : 0) - r) * k; e.style.setProperty("--x", x + "px"); e.style.setProperty("--y", y + "px"); e.style.setProperty("--r", r + "px"); });
  }),
  c("scratch", "문질러 벗기기", "쿠폰, 깜짝 공개", "덮인 면을 마우스로 문지르면 벗겨지며 아래 그림이 보이고 시간이 지나면 다시 덮이게 해 줘.", `.ms>svg{position:absolute;inset:0;width:100%;height:100%}`, IMG(1) + CV, (root, move) => {
    const p = [];
    move(root, (m, dt, t) => { const g = m.g; if (m.fresh) p.push(null); if (m.on && (m.dx || m.dy || m.fresh)) p.push({ x: m.x, y: m.y, t }); while (p.length && (!p[0] || t - p[0].t > 3)) p.shift(); g.fillStyle = m.bg; g.fillRect(0, 0, m.w, m.h); g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; if (!a || !b) continue; g.lineWidth = 70 * Math.min(1, (3 - (t - b.t)) / .8); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x + .1, b.y); g.stroke(); } g.globalCompositeOperation = "source-over"; });
  }),
  c("push", "비켜서는 글자", "큰 제목", "마우스가 가까이 오면 글자가 한 자씩 밀려났다가 멀어지면 제자리로 돌아오게 해 줘.", `.ms .tt{display:block;inset:50% 0 auto;transform:translateY(-50%);padding:0 4%}.tt span{display:inline-block;will-change:transform}`, `<p class="tt" data-t="가까이 오면 비켜요" aria-label="가까이 오면 비켜요"></p>`, (root, move) => {
    const e = root.querySelector(".tt"); e.innerHTML = e.dataset.t.split(" ").map(w => `<b style="white-space:nowrap" aria-hidden="true">${[...w].map(c => `<span>${c}</span>`).join("")}</b>`).join(" ");
    const l = [...e.querySelectorAll("span")].map(s => ({ s, x: 0, y: 0, vx: 0, vy: 0 }));
    move(root, (m, dt) => { for (const q of l) { const r = m.rect(q.s), hx = r.x - q.x, hy = r.y - q.y, dx = hx - m.x, dy = hy - m.y, d = Math.hypot(dx, dy) || 1, f = m.on && d < 120 ? (1 - d / 120) * 62 : 0; q.vx += ((dx / d * f - q.x) * 170 - q.vx * 15) * dt; q.vy += ((dy / d * f - q.y) * 170 - q.vy * 15) * dt; q.nx = q.x + q.vx * dt; q.ny = q.y + q.vy * dt; } for (const q of l) { q.x = q.nx; q.y = q.ny; q.s.style.transform = `translate(${q.x}px,${q.y}px) rotate(${q.x * .4}deg)`; } });
  }),
  c("weight", "굵어지는 글자", "제목, 글꼴 소개", "마우스와 가까운 글자일수록 굵어지고 멀어지면 다시 가늘어지게 해 줘.", `.ms .tt{display:block;inset:50% 0 auto;transform:translateY(-50%);font-family:"Pretendard Variable",sans-serif;font-weight:200;padding:0 4%}.tt span{display:inline-block}`, `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css"><p class="tt" data-t="봄이 오는 소리" aria-label="봄이 오는 소리"></p>`, (root, move) => {
    const e = root.querySelector(".tt"); e.innerHTML = e.dataset.t.split(" ").map(w => `<i style="font-style:normal;white-space:nowrap" aria-hidden="true">${[...w].map(c => `<span>${c}</span>`).join("")}</i>`).join(" ");
    const l = [...e.querySelectorAll("span")].map(s => ({ s, w: 200 }));
    move(root, (m, dt) => { const r = l.map(q => m.rect(q.s)); l.forEach((q, i) => { const d = Math.hypot(r[i].x - m.x, r[i].y - m.y), to = m.on ? 200 + 700 * Math.max(0, 1 - d / 150) : 200; q.w += (to - q.w) * m.ease(.16, dt); q.s.style.fontWeight = Math.round(q.w); }); });
  }),
  c("shade", "빛을 피하는 그림자", "제목, 연극", "마우스를 전등처럼 쓰고 글자 그림자가 그 반대쪽으로 길게 뻗게 해 줘.", `.lp{width:26px;height:26px;border-radius:50%;background:#ffe9a8;box-shadow:0 0 34px 12px #ffd84d88}`, TT("달빛<br>극장") + `<i class="pt lp" aria-hidden="true"></i>`, (root, move) => {
    const t = root.querySelector(".tt"), e = root.querySelector(".lp"); let x = 0, y = 0;
    move(root, (m, dt) => { const k = m.ease(.16, dt); x += ((m.on ? (m.w / 2 - m.x) / 9 : 0) - x) * k; y += ((m.on ? (m.h / 2 - m.y) / 9 : 0) - y) * k; t.style.textShadow = Array.from({ length: 14 }, (_, i) => `${x * (i + 1) / 14}px ${y * (i + 1) / 14}px 0 color-mix(in srgb,${m.a} ${62 - i * 4}%,${m.bg})`).join(); e.style.opacity = m.on ? 1 : 0; e.style.transform = `translate(${m.x}px,${m.y}px) translate(-50%,-50%)`; });
  }),
  c("needle", "나침반 바늘 밭", "첫 화면, 기술", "고르게 놓인 짧은 바늘들이 모두 마우스 쪽을 가리키고 가까운 것은 길고 진해지게 해 줘.", "", CV, (root, move) => {
    let x = 0, y = 0;
    move(root, (m, dt, t) => { const g = m.g, Z = 30, tx = m.on ? m.x : m.w * (.5 + .4 * Math.cos(t * .5)), ty = m.on ? m.y : m.h * (.5 + .4 * Math.sin(t * .5)), k = m.ease(.14, dt); x += (tx - x) * k; y += (ty - y) * k; g.lineCap = "round"; g.lineWidth = 2.4; for (let i = Z / 2; i < m.w + Z; i += Z) for (let j = Z / 2; j < m.h + Z; j += Z) { const a = Math.atan2(y - j, x - i), n = Math.max(0, 1 - Math.hypot(x - i, y - j) / 170), l = 5 + 8 * n; g.globalAlpha = .28 + .72 * n; g.strokeStyle = n > .12 ? m.a : m.ink; g.beginPath(); g.moveTo(i - Math.cos(a) * l, j - Math.sin(a) * l); g.lineTo(i + Math.cos(a) * l, j + Math.sin(a) * l); g.stroke(); } g.globalAlpha = 1; });
  }),
  c("bend", "휘어지는 줄", "음악, 기술", "가로줄이 나란히 있다가 마우스가 지나가면 그 자리만 튕긴 줄처럼 휘게 해 줘.", "", CV, (root, move) => {
    let x = 0, y = 0, s = 0;
    move(root, (m, dt) => { const g = m.g; if (m.fresh) { x = m.x; y = m.y; } const k = m.ease(.16, dt); x += (m.x - x) * k; y += (m.y - y) * k; s += ((m.on ? 1 : 0) - s) * m.ease(.1, dt); g.lineWidth = 1.8; for (let j = 8; j < m.h; j += 17) { const d = j - y, near = Math.exp(-d * d / 5200); g.strokeStyle = near > .3 && s > .3 ? m.a : m.ink; g.globalAlpha = .35 + .65 * near * s; g.beginPath(); for (let i = 0; i <= m.w + 8; i += 8) { const e = i - x; g[i ? "lineTo" : "moveTo"](i, j + Math.sign(d || 1) * 34 * s * near * Math.exp(-e * e / 5200)); } g.stroke(); } g.globalAlpha = 1; });
  }),
  c("peek", "목록에 사진 띄우기", "작품 목록, 메뉴판", "목록의 글에 마우스를 올리면 그 사진이 커서 옆에 나타나 따라다니게 해 줘.", `.pl{position:absolute;inset:0;margin:0;padding:0 9%;list-style:none;display:grid;align-content:center}.pl li{font-weight:800;font-size:clamp(20px,8cqw,44px);line-height:1.2;padding:.35em 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 25%,transparent);transition:opacity .25s}.pk{width:clamp(120px,40cqw,250px);aspect-ratio:4/3;border-radius:12px;overflow:hidden}.pk svg{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .2s}.pk svg.on{opacity:1}`, `<ul class="pl"><li>바닷가 마을</li><li>작은 공방</li><li>화분과 창가</li><li>한밤의 배</li></ul><div class="pt pk" aria-hidden="true">${[0, 1, 2, 3].map(IMG).join("")}</div>`, (root, move) => {
    const l = [...root.querySelectorAll("li")], e = root.querySelector(".pk"), g = [...e.children]; let x = 0, y = 0, s = 0, r = 0;
    move(root, (m, dt) => { if (m.fresh) { x = m.x; y = m.y; } const o = m.over("li"), n = l.indexOf(o), k = m.ease(.14, dt), px = x; x += (m.x - x) * k; y += (m.y - y) * k; r += (Math.max(-12, Math.min(12, (x - px) * 1.6)) - r) * k; s += ((o ? 1 : 0) - s) * m.ease(.18, dt); l.forEach((q, i) => { q.style.opacity = !o || i === n ? 1 : .35; }); if (o) g.forEach((q, i) => q.classList.toggle("on", i === n)); e.style.opacity = s; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${r}deg) scale(${.6 + .4 * s})`; });
  }),
  c("duck", "따라오는 오리", "어린이, 개인 사이트", "작은 오리가 마우스를 향해 뒤뚱뒤뚱 걸어오고 가까이 오면 멈춰 서게 해 줘.", `.dk{width:78px;height:78px}.dk g{transform-box:fill-box;transform-origin:50% 100%}`, `<svg class="pt dk" viewBox="0 0 80 80" aria-hidden="true"><path class="f1" d="M34 64v9h9" fill="none" stroke="#ff8a2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="f2" d="M46 64v9h9" fill="none" stroke="#ff8a2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g><path d="M8 40Q18 46 28 41Q44 34 60 44Q62 66 40 67Q12 67 8 40z" fill="#ffd84d"/><path d="M24 48Q36 42 46 50Q40 60 28 57z" fill="#f2b72e"/><circle cx="54" cy="27" r="15" fill="#ffd84d"/><path d="M66 25L79 30L66 34z" fill="#ff8a2b"/><circle cx="58" cy="24" r="2.8" fill="#14120f"/></g></svg>`, (root, move) => {
    const e = root.querySelector(".dk"), b = e.querySelector("g"), f = [e.querySelector(".f1"), e.querySelector(".f2")]; let x = null, y = 0, dir = 1, go = 0, w = 0;
    move(root, (m, dt) => { if (x === null) { x = m.w / 2; y = m.h * .6; } const dx = m.x - x, dy = m.y - y, d = Math.hypot(dx, dy), v = m.on && d > 52 ? Math.min(230, d * 2.2) : 0; if (v) { x += dx / d * v * dt; y += dy / d * v * dt; if (Math.abs(dx) > 8) dir = Math.sign(dx); } go += ((v ? 1 : 0) - go) * m.ease(.2, dt); w += dt * (6 + v / 16); e.style.opacity = 1; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scaleX(${dir})`; b.style.transform = `rotate(${Math.sin(w) * 7 * go}deg) translateY(${-Math.abs(Math.sin(w)) * 3 * go}px)`; f.forEach((q, i) => { q.style.transform = `translateY(${-Math.max(0, Math.sin(w + i * Math.PI)) * 6 * go}px)`; }); });
  }),
  c("glow", "은은하게 비치는 빛", "어두운 첫 화면", "글 뒤에서 크고 부드러운 빛이 마우스를 천천히 따라오게 해 줘.", `.gl{width:min(95cqw,95cqh);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--a),transparent 66%);z-index:0!important}.ms .tt{z-index:1}`, `<i class="pt gl" aria-hidden="true"></i>` + TT("새벽<br>라디오"), (root, move) => {
    const e = root.querySelector(".gl"); let x = null, y = 0, o = 0;
    move(root, (m, dt) => { if (x === null) { x = m.w / 2; y = m.h / 2; } const k = m.ease(.055, dt); x += ((m.on ? m.x : m.w / 2) - x) * k; y += ((m.on ? m.y : m.h / 2) - y) * k; o += ((m.on ? .85 : .4) - o) * k; e.style.opacity = o; e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; });
  })
] }
] });
}
