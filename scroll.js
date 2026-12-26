/* 스크롤 효과 */
{
const show = root => {
  const io = new IntersectionObserver(list => list.forEach(e => {
    // 한 번만 나타나게 하려면 toggle 대신 add를 쓰고 unobserve 하세요
    e.target.classList.toggle("on", e.isIntersecting);
  }), { threshold: .2 });
  root.querySelectorAll(".rv").forEach(el => io.observe(el));
};
const IMC = ".im{width:100%;display:block;border-radius:14px;aspect-ratio:16/10}";
const rows = `<h2>천천히 내려 보세요</h2>\n` + [0, 1, 2, 3].map(i => `<figure class="rv">${IMG(i)}<figcaption>${["섬의 아침", "우리 골목", "창가 화분", "달밤의 배"][i]}</figcaption></figure>`).join("\n");
const rowC = `h2{font-size:1.7em;line-height:1.3;margin:0;padding:1.2em 1em 2.5em}figure{margin:0 auto 2.2em;width:min(84%,420px)}figcaption{padding-top:.5em;font-weight:700}${IMC}`;
const rv = (id, n, u, p, off, on = "opacity:1;transform:none", tr = ".7s cubic-bezier(.2,.8,.2,1)") => ({ id, n, u, p, h: rows, c: `${rowC}.rv{${off};transition:all ${tr}}.rv.on{${on}}`, j: show });

Catalog.add("scroll", { group: "스크롤 효과", wrap: "fx-view", hint: "이 안에서 스크롤해 보세요",
fams: [
{ n: "나타나기", d: "화면에 들어올 때 한 번 움직입니다. 가장 많이 쓰고 실패가 적습니다.", ...PAL.white, items: [
  rv("up", "아래에서 올라오기", "어디에나 무난함", "스크롤해서 보일 때 아래에서 살짝 올라오며 나타나게 해 줘.", "opacity:0;transform:translateY(60px)"),
  { ...rv("side", "양옆에서 들어오기", "글과 사진 번갈아", "항목이 왼쪽과 오른쪽에서 번갈아 들어오게 해 줘.", "opacity:0;transform:translateX(-30%)"), c: `${rowC}html{overflow-x:clip}.rv{opacity:0;transform:translateX(-24%);transition:all .7s cubic-bezier(.2,.8,.2,1)}.rv:nth-of-type(even){transform:translateX(24%)}.rv.on{opacity:1;transform:none}` },
  rv("zoom", "커지며 나타나기", "사진, 카드", "작은 크기에서 제 크기로 커지며 나타나게 해 줘.", "opacity:0;transform:scale(.75)"),
  rv("focus", "흐림에서 또렷하게", "큰 사진", "흐릿하다가 또렷해지며 나타나게 해 줘.", "opacity:0;filter:blur(16px)", "opacity:1;filter:none"),
  rv("stand", "누웠다 일어서기", "카드", "뒤로 누워 있던 카드가 앞으로 일어서며 나타나게 해 줘.", "opacity:0;transform:perspective(900px) rotateX(-55deg);transform-origin:50% 100%", "opacity:1;transform:perspective(900px)"),
  rv("curtain", "커튼 열리기", "사진", "가림막이 걷히듯 사진이 위에서 아래로 드러나게 해 줘.", "clip-path:inset(0 0 100% 0 round 14px)", "clip-path:inset(0 0 0 0 round 14px)", "1s cubic-bezier(.7,0,.2,1)"),
  { id: "stagger", n: "차례로 나타나기", u: "목록, 아이콘 모음", p: "목록이 화면에 들어오면 항목이 0.08초 간격으로 차례로 나타나게 해 줘.",
    h: `<h2>천천히 내려 보세요</h2>\n<ul class="rv">\n${["읽을 책 고르기", "자료 모으기", "첫 문장 쓰기", "소리 내어 읽기", "친구에게 보여 주기", "다시 고치기"].map((t, i) => `  <li style="--i:${i}">${t}</li>`).join("\n")}\n</ul>\n<div style="height:60%"></div>`,
    c: `h2{font-size:1.7em;line-height:1.3;margin:0;padding:1.2em 1em 5em}ul{list-style:none;margin:0 auto;padding:0;width:min(84%,420px)}li{padding:.9em 1.1em;margin-bottom:.6em;border-radius:12px;background:color-mix(in srgb,var(--ink) 8%,transparent);font-weight:700;opacity:0;transform:translateY(34px);transition:all .55s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i)*.08s)}.on li{opacity:1;transform:none}`, j: show },
  { id: "lines", n: "글줄이 올라오기", u: "큰 제목", p: "제목이 한 줄씩 가려진 자리에서 위로 올라오게 해 줘.",
    h: `<div style="height:45%"></div>\n<h2 class="rv"><span><i>섬에서 보낸</i></span><span><i>첫 번째</i></span><span><i>겨울 이야기</i></span></h2>\n<div style="height:70%"></div>`,
    c: `h2{margin:0;padding:0 .7em;font-size:clamp(1.8em,9vw,4em);line-height:1.2;font-weight:900}span{display:block;overflow:hidden}i{display:block;font-style:normal;transform:translateY(110%);transition:transform .8s cubic-bezier(.2,.8,.2,1)}span:nth-child(2) i{transition-delay:.12s}span:nth-child(3) i{transition-delay:.24s}.on i{transform:none}`, j: show }
]},
{ n: "스크롤을 따라 움직이기", d: "내린 만큼 움직이고, 올리면 되돌아갑니다.", ...PAL.sky, items: [
  { id: "bar", n: "읽은 만큼 차는 막대", u: "긴 글, 블로그", p: "글을 읽은 만큼 화면 맨 위에 진행 막대가 차오르게 해 줘.",
    h: `<div class="read"><b></b></div>\n<article>\n  <h2>천천히 읽는 저녁</h2>\n${Array.from({ length: 7 }, () => "  <p>하루에 한 쪽이면 됩니다. 소리 내어 읽다 보면 문장이 조금씩 제 속도를 찾아갑니다. 서두르지 않아도 괜찮습니다.</p>").join("\n")}\n</article>`,
    c: `.read{position:sticky;top:0;height:6px;z-index:2;background:color-mix(in srgb,var(--ink) 12%,transparent)}.read b{display:block;height:100%;background:var(--a);transform:scaleX(0);transform-origin:0 50%}article{padding:1.2em;max-width:36em;margin:auto}h2{font-size:1.7em;margin:0 0 .6em}p{margin:0 0 1.2em;line-height:1.8}`,
    j: root => {
      const bar = root.querySelector(".read b"), view = bar.closest(".fx-view") || document.documentElement;
      const draw = () => { bar.style.transform = `scaleX(${view.scrollTop / Math.max(1, view.scrollHeight - view.clientHeight)})`; };
      root.addEventListener("scroll", draw, { capture: true, passive: true });
      draw();
    } },
  { id: "parallax", n: "겹겹이 다른 속도", u: "첫 화면", p: "첫 화면의 산과 해가 서로 다른 속도로 움직이는 패럴랙스를 넣어 줘.",
    h: `<header class="para">\n  <svg data-speed=".55" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice"><circle cx="280" cy="110" r="46" fill="#ffd84d"/></svg>\n  <svg data-speed=".35" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice"><path d="M0 200L90 110L170 190L260 90L400 210V300H0z" fill="#5a70ff"/></svg>\n  <h2 data-speed=".45">먼 산부터</h2>\n  <svg data-speed="0" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice"><path d="M0 250Q110 180 220 240T400 225V300H0z" fill="#14206b"/></svg>\n</header>\n<section>아래로 내리면 해, 산, 언덕이 다른 빠르기로 움직입니다.</section>`,
    c: `.para{position:relative;height:var(--vh,100vh);overflow:hidden;background:#a9dcff}.para>*{position:absolute;inset:0;width:100%;height:100%;margin:0;will-change:transform}h2{display:grid;place-items:center;font-size:clamp(2em,9vw,4.5em);font-weight:900;color:#fff}section{height:var(--vh,100vh);background:#14206b;color:#fff;padding:2em;font-size:1.2em}`,
    j: root => {
      const box = root.querySelector(".para"), view = box.closest(".fx-view");
      root.addEventListener("scroll", () => {
        const y = view ? view.scrollTop : scrollY;
        for (const el of box.children) el.style.transform = `translateY(${y * el.dataset.speed}px)`;
      }, { capture: true, passive: true });
    } },
  { id: "grow", n: "화면 가득 커지는 사진", u: "대표 사진, 영상", p: "내릴수록 작은 사진이 화면을 가득 채울 때까지 커지게 해 줘.",
    h: `<h2>조금만 내려 보세요</h2>\n<div class="grow"><div>${IMG(0)}</div></div>\n<p>다 커지면 다음 내용으로 이어집니다.</p>`,
    c: `h2{font-size:1.7em;margin:0;padding:1.4em 1em}.grow{height:calc(var(--vh,100vh)*2)}.grow>div{position:sticky;top:0;height:var(--vh,100vh);display:grid;place-items:center;overflow:hidden}.im{width:calc(50% + 50%*var(--p,0));height:calc(45% + 55%*var(--p,0));border-radius:calc(24px*(1 - var(--p,0)))}p{padding:2em 1.2em 5em;margin:0;font-weight:700}`,
    j: root => {
      const box = root.querySelector(".grow"), view = box.closest(".fx-view");
      const draw = () => {
        const r = box.getBoundingClientRect(), top = view ? view.getBoundingClientRect().top : 0, h = view ? view.clientHeight : innerHeight;
        box.style.setProperty("--p", Math.min(1, Math.max(0, (top - r.top) / (r.height - h))));
      };
      root.addEventListener("scroll", draw, { capture: true, passive: true });
      draw();
    } },
  { id: "horizon", n: "내리면 옆으로", u: "연표, 작품 모음", p: "아래로 스크롤하면 카드들이 옆으로 지나가는 구간을 만들어 줘.",
    h: `<h2>아래로 내리면 옆으로 갑니다</h2>\n<div class="hz"><div><ol>\n${[0, 1, 2, 3].map(i => `  <li>${IMG(i)}<b>${["봄", "여름", "가을", "겨울"][i]}</b></li>`).join("\n")}\n</ol></div></div>\n<p>다시 아래로 이어집니다.</p>`,
    c: `h2{font-size:1.6em;margin:0;padding:1.4em 1em;line-height:1.3}.hz{height:calc(var(--vh,100vh)*3)}.hz>div{position:sticky;top:0;height:var(--vh,100vh);overflow:hidden;display:flex;align-items:center}ol{display:flex;gap:18px;margin:0;padding:0 20px;list-style:none;width:max-content;will-change:transform}li{width:min(66vw,360px);width:clamp(150px,calc(var(--vh,100vh)*.62),420px)}b{display:block;font-size:1.3em;padding-top:.4em}p{padding:2em 1.2em 5em;margin:0}${IMC}`,
    j: root => {
      const box = root.querySelector(".hz"), row = box.querySelector("ol"), view = box.closest(".fx-view");
      const draw = () => {
        const r = box.getBoundingClientRect(), top = view ? view.getBoundingClientRect().top : 0, h = view ? view.clientHeight : innerHeight;
        const p = Math.min(1, Math.max(0, (top - r.top) / (r.height - h)));
        row.style.transform = `translateX(${-p * Math.max(0, row.scrollWidth - row.parentNode.clientWidth)}px)`;
      };
      root.addEventListener("scroll", draw, { capture: true, passive: true });
      draw();
    } },
  { id: "words", n: "글자가 차례로 진해지기", u: "소개 문장", p: "내릴수록 문장의 낱말이 앞에서부터 하나씩 진해지게 해 줘.",
    h: `<div style="height:40%"></div>\n<p class="words">좋은 글은 천천히 읽힙니다. 한 낱말씩 눈에 들어오면 그 문장은 오래 남습니다. 서두르지 말고 내려 보세요.</p>\n<div style="height:85%"></div>`,
    c: `.words{margin:0;padding:0 1em;font-size:clamp(1.4em,6vw,2.6em);font-weight:900;line-height:1.45}.words span{opacity:.18;transition:opacity .25s}.words .on{opacity:1}`,
    j: root => {
      const p = root.querySelector(".words"), view = p.closest(".fx-view");
      p.innerHTML = p.textContent.split(" ").map(w => `<span>${w}</span>`).join(" ");
      const words = [...p.children];
      const draw = () => {
        const r = p.getBoundingClientRect(), top = view ? view.getBoundingClientRect().top : 0, h = view ? view.clientHeight : innerHeight;
        const done = (top + h * .85 - r.top) / (r.height + h * .3);
        words.forEach((w, i) => w.classList.toggle("on", i / words.length < done));
      };
      root.addEventListener("scroll", draw, { capture: true, passive: true });
      draw();
    } },
  { id: "line", n: "선이 그려지기", u: "과정, 연혁", p: "내릴수록 세로 선이 이어지며 그려지고, 선이 닿은 단계에 불이 켜지게 해 줘.",
    h: `<h2>걸어온 길</h2>\n<ol class="way"><i></i>\n${["처음 모인 날", "첫 번째 전시", "작업실 이사", "백 번째 수업", "그리고 오늘"].map(t => `  <li><b>${t}</b><br>이날의 이야기를 여기에 적습니다.</li>`).join("\n")}\n</ol>\n<div style="height:45%"></div>`,
    c: `h2{font-size:1.7em;margin:0;padding:1.3em 1em .6em}.way{position:relative;list-style:none;margin:0 1.2em;padding:0 0 0 2.6em}.way::before,.way i{content:"";position:absolute;left:.7em;top:.4em;bottom:0;width:4px;border-radius:4px;background:color-mix(in srgb,var(--ink) 16%,transparent)}.way i{background:var(--a);transform:scaleY(var(--p,0));transform-origin:50% 0}li{padding-bottom:3em;position:relative}li::before{content:"";position:absolute;left:-2.35em;top:.3em;width:1.1em;height:1.1em;border-radius:50%;background:var(--bg);border:4px solid color-mix(in srgb,var(--ink) 30%,transparent);transition:.3s}li.on::before{background:var(--a);border-color:var(--a)}b{font-size:1.2em}`,
    j: root => {
      const way = root.querySelector(".way"), view = way.closest(".fx-view");
      const draw = () => {
        const r = way.getBoundingClientRect(), top = view ? view.getBoundingClientRect().top : 0, h = view ? view.clientHeight : innerHeight;
        const y = top + h * .6;
        way.style.setProperty("--p", Math.min(1, Math.max(0, (y - r.top) / r.height)));
        way.querySelectorAll("li").forEach(li => li.classList.toggle("on", li.getBoundingClientRect().top < y));
      };
      root.addEventListener("scroll", draw, { capture: true, passive: true });
      draw();
    } },
  { id: "spin", n: "돌면서 지나가기", u: "꾸밈 그림", p: "꾸밈 그림이 스크롤한 만큼 빙글 돌게 해 줘.",
    h: `<div class="sp"><svg viewBox="-60 -60 120 120"><g fill="#ff4b2b">${Array.from({ length: 12 }, (_, i) => `<rect x="-7" y="-58" width="14" height="46" rx="7" transform="rotate(${i * 30})"/>`).join("")}</g><circle r="20" fill="#1f3bff"/></svg></div>\n<p>그림이 스크롤한 만큼 돕니다.</p>\n<div style="height:130%"></div>`,
    c: `.sp{position:sticky;top:12%;width:min(56%,260px);margin:1em auto}.sp svg{width:100%;display:block}p{text-align:center;font-weight:700;padding:1em}`,
    j: root => {
      const s = root.querySelector(".sp svg"), view = s.closest(".fx-view");
      root.addEventListener("scroll", () => { s.style.transform = `rotate(${(view ? view.scrollTop : scrollY) * .5}deg)`; }, { capture: true, passive: true });
    } },
  { id: "halftone", n: "망점에서 사진으로", u: "대표 사진, 인물", p: "사진이 처음에는 흰 망점으로만 보이다가 스크롤할수록 점이 커지고 색이 돌아오며 원래 사진으로 바뀌게 해 줘.",
    h: `<h2>천천히 내려 보세요</h2>\n<div class="ht">\n  <figure>${IMG(3)}<canvas aria-hidden="true"></canvas></figure>\n</div>`,
    c: `h2{font-size:1.7em;line-height:1.3;margin:0;padding:1.2em 1em 1em}.ht{height:240%}.ht figure{position:sticky;top:10%;margin:0 auto;width:min(84%,420px);aspect-ratio:400/260;border-radius:14px;overflow:hidden;background:#0b0b0b}.ht .im{width:100%;height:100%;display:block}.ht canvas{position:absolute;inset:0;width:100%;height:100%}`,
    j: root => {
      const box = root.querySelector(".ht"), f = box.querySelector("figure"), svg = f.querySelector("svg"), c = f.querySelector("canvas"), x = c.getContext("2d"), view = f.closest(".fx-view"), img = new Image();
      let px = null, W, H;
      const draw = () => {
        if (!px) return;
        const r = box.getBoundingClientRect(), v = view ? view.getBoundingClientRect() : { top: 0, height: innerHeight }, p = Math.min(1, Math.max(0, (v.top - r.top + v.height * .25) / (r.height - v.height * .5)));
        x.fillStyle = "#0b0b0b"; x.fillRect(0, 0, W, H); c.style.opacity = 1 - Math.max(0, (p - .65) / .35);
        for (let j = 0; j < px.h; j++) for (let i = 0; i < px.w; i++) {
          const o = (j * px.w + i) * 4, R = px.d[o], G = px.d[o + 1], B = px.d[o + 2], l = (R * .3 + G * .59 + B * .11) / 255;
          x.fillStyle = `rgb(${255 + (R - 255) * p},${255 + (G - 255) * p},${255 + (B - 255) * p})`;
          x.beginPath(); x.arc((i + .5) * px.k, (j + .5) * px.k, px.k * .5 * (.12 + .88 * Math.sqrt(l)) * (1 + p * .7), 0, 7); x.fill();
        }
      };
      const size = () => {
        if (!f.clientWidth || !f.clientHeight) return;
        const d = Math.min(2, devicePixelRatio), k = 8 * d, s = document.createElement("canvas"), y = s.getContext("2d");
        W = c.width = f.clientWidth * d; H = c.height = f.clientHeight * d; s.width = Math.ceil(W / k); s.height = Math.ceil(H / k);
        y.drawImage(img, 0, 0, s.width, s.height); px = { w: s.width, h: s.height, k, d: y.getImageData(0, 0, s.width, s.height).data }; draw();
      };
      img.onload = () => new ResizeObserver(size).observe(f);
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.outerHTML.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260"'));
      root.addEventListener("scroll", draw, { capture: true, passive: true });
    } },
  { id: "tint", n: "배경색이 바뀌기", u: "이야기 흐름 나누기", p: "섹션이 바뀔 때마다 화면 전체 배경색이 부드럽게 바뀌게 해 줘.",
    h: `<div class="tint">\n${[["#a9dcff", "아침", 0], ["#ffd84d", "한낮", 1], ["#ffc2d9", "저녁", 2], ["#141a4a", "밤", 3]].map(([c, t, i]) => `  <section data-bg="${c}"${i === 3 ? ' data-ink="#fff"' : ""}><h2>${t}</h2><p>이 시간의 이야기를 적습니다.</p></section>`).join("\n")}\n</div>`,
    c: `.tint{transition:background .6s,color .6s}section{min-height:calc(var(--vh,100vh)*.9);display:grid;align-content:center;padding:0 1.4em}h2{margin:0;font-size:clamp(2.4em,12vw,5em);line-height:1.2;font-weight:900}p{margin:0}`,
    j: root => {
      const box = root.querySelector(".tint");
      const io = new IntersectionObserver(l => l.forEach(e => {
        if (!e.isIntersecting) return;
        box.style.background = e.target.dataset.bg;
        box.style.color = e.target.dataset.ink || "#14120f";
      }), { rootMargin: "-45% 0px -45% 0px", root: box.closest(".fx-view") });
      box.querySelectorAll("section").forEach(s => io.observe(s));
    } },
  { id: "count", n: "보일 때 숫자 세기", u: "성과, 통계", p: "숫자가 화면에 들어오면 0부터 올라가게 해 줘.",
    h: `<h2>천천히 내려 보세요</h2>\n<dl>\n  <div><dt>함께한 사람</dt><dd data-to="1284">1,284</dd></div>\n  <div><dt>열린 수업</dt><dd data-to="96">96</dd></div>\n  <div><dt>빌려 간 책</dt><dd data-to="5720">5,720</dd></div>\n</dl>\n<div style="height:50%"></div>`,
    c: `h2{font-size:1.7em;line-height:1.3;margin:0;padding:1.2em 1em 4em}dl{margin:0;padding:0 1.2em;display:grid;gap:2.2em}dt{font-weight:700}dd{margin:0;font-size:clamp(3em,14vw,5.5em);font-weight:900;line-height:1;font-variant-numeric:tabular-nums;color:var(--a)}`,
    j: root => {
      const io = new IntersectionObserver(l => l.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, to = +el.dataset.to, t0 = performance.now();
        const tick = now => {
          const p = Math.min(1, (now - t0) / 1200);
          el.textContent = Math.round(to * (1 - (1 - p) ** 4)).toLocaleString();
          if (p < 1 && el.isConnected) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }), { threshold: .6 });
      root.querySelectorAll("[data-to]").forEach(el => io.observe(el));
    } }
]},
{ n: "붙잡아 두기", d: "일부를 화면에 고정하고 나머지를 움직입니다.", ...PAL.sun, items: [
  { id: "stack", n: "카드 쌓이기", u: "장점, 단계 소개", p: "카드가 위에 붙은 채 다음 카드가 그 위로 겹쳐 쌓이게 해 줘.",
    h: `<h2>카드가 쌓입니다</h2>\n<div class="stk">\n${[["하나", "#ff4b2b", "#14120f"], ["둘", "#1f3bff", "#fff"], ["셋", "#ffc2d9", "#14120f"], ["넷", "#14120f", "#fff"]].map(([t, b, c], i) => `  <article style="--i:${i};background:${b};color:${c}"><h3>${t}</h3><p>다음 카드가 이 위로 올라옵니다.</p></article>`).join("\n")}\n</div>\n<div style="height:40%"></div>`,
    c: `h2{font-size:1.7em;margin:0;padding:1.2em 1em}.stk{padding:0 1em}.stk article{position:sticky;top:calc(14px + var(--i)*14px);min-height:calc(var(--vh,100vh)*.62);border-radius:20px;padding:1.4em;margin-bottom:1.4em;box-shadow:0 -6px 24px #0003}h3{margin:0;font-size:2.4em;line-height:1.2}p{margin:.4em 0 0}` },
  { id: "pin", n: "그림 고정, 글만 바뀌기", u: "제품 설명, 이야기", p: "왼쪽 그림은 고정하고 오른쪽 글이 지나갈 때마다 그림이 바뀌게 해 줘.",
    h: `<div class="pin">\n  <div class="see">${[0, 1, 2].map(i => `<div${i ? "" : ' class="on"'}>${IMG(i)}</div>`).join("")}</div>\n  <div class="say">\n${["바다에서 시작해", "골목을 지나", "창가에 닿습니다"].map((t, i) => `    <section data-i="${i}"><h3>${t}</h3><p>이 장면의 설명을 적습니다.</p></section>`).join("\n")}\n  </div>\n</div>`,
    c: `.pin{display:grid;grid-template-columns:1fr 1fr;gap:1.2em;padding:0 1.2em}.see{position:sticky;top:calc(var(--vh,100vh)*.14);height:calc(var(--vh,100vh)*.72)}.see div{position:absolute;inset:0;opacity:0;transform:scale(.94);transition:.5s}.see .on{opacity:1;transform:none}.im{width:100%;height:100%;border-radius:16px;display:block}section{min-height:var(--vh,100vh);display:grid;align-content:center}h3{font-size:1.5em;line-height:1.3;margin:0}p{margin:.4em 0 0}`,
    j: root => {
      const pics = root.querySelectorAll(".see div");
      const io = new IntersectionObserver(l => l.forEach(e => {
        if (e.isIntersecting) pics.forEach((p, i) => p.classList.toggle("on", i === +e.target.dataset.i));
      }), { rootMargin: "-45% 0px -45% 0px", root: root.querySelector(".pin").closest(".fx-view") });
      root.querySelectorAll(".say section").forEach(s => io.observe(s));
    } },
  { id: "shrink", n: "줄어드는 머리말", u: "사이트 상단", p: "맨 위에서는 큰 머리말이었다가 내리면 얇게 줄어 붙어 있게 해 줘.",
    h: `<header class="hd"><b>우리 동네</b><span>소개　소식　문의</span></header>\n${Array.from({ length: 6 }, (_, i) => `<p>${i + 1}. 아래로 내리면 머리말이 얇아집니다. 다시 맨 위로 올라가면 커집니다.</p>`).join("\n")}`,
    c: `.hd{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:1.6em 1.2em;background:var(--ink);color:var(--bg);transition:padding .3s}.hd b{font-size:1.9em;transition:font-size .3s}.hd.slim{padding:.6em 1.2em;box-shadow:0 6px 20px #0003}.hd.slim b{font-size:1.15em}p{padding:1.4em 1.2em;margin:0;min-height:5.5em}`,
    j: root => {
      const hd = root.querySelector(".hd"), view = hd.closest(".fx-view");
      root.addEventListener("scroll", () => { const y = view ? view.scrollTop : scrollY; hd.classList.toggle("slim", hd.classList.contains("slim") ? y > 4 : y > 40); }, { capture: true, passive: true });
    } },
  { id: "hide", n: "내리면 숨는 메뉴", u: "휴대폰 화면", p: "내릴 때는 메뉴가 위로 숨고, 조금이라도 올리면 다시 나오게 해 줘.",
    h: `<header class="nv"><b>우리 동네</b><span>메뉴</span></header>\n${Array.from({ length: 8 }, (_, i) => `<p>${i + 1}. 내리면 메뉴가 숨어 글이 넓게 보입니다. 살짝 올리면 다시 나옵니다.</p>`).join("\n")}`,
    c: `.nv{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;padding:1em 1.2em;background:var(--a);color:var(--ink);font-weight:700;transition:transform .3s}.nv.off{transform:translateY(-105%)}p{padding:1.2em;margin:0;min-height:5em}`,
    j: root => {
      const nv = root.querySelector(".nv"), view = nv.closest(".fx-view");
      let last = 0;
      root.addEventListener("scroll", () => {
        const y = view ? view.scrollTop : scrollY;
        if (Math.abs(y - last) < 6) return;
        nv.classList.toggle("off", y > last && y > 60);
        last = y;
      }, { capture: true, passive: true });
    } },
  { id: "spy", n: "따라오는 목차", u: "긴 문서", p: "왼쪽 목차가 따라오며 지금 읽는 부분을 표시하게 해 줘.",
    h: `<div class="spy">\n  <nav>${["시작", "준비", "만들기", "마무리"].map((t, i) => `<a${i ? "" : ' class="on"'} href="#s${i}">${t}</a>`).join("")}</nav>\n  <div>\n${["시작", "준비", "만들기", "마무리"].map((t, i) => `    <section id="s${i}"><h3>${t}</h3><p>이 부분을 읽으면 왼쪽 목차에 표시가 옮겨 옵니다. 이 부분을 읽으면 왼쪽 목차에 표시가 옮겨 옵니다.</p></section>`).join("\n")}\n  </div>\n</div>`,
    c: `.spy{display:grid;grid-template-columns:6em 1fr;gap:1.2em;padding:1.2em}nav{position:sticky;top:1.2em;align-self:start;display:grid;border-left:3px solid color-mix(in srgb,var(--ink) 20%,transparent)}a{padding:.5em .8em;margin-left:-3px;border-left:3px solid transparent;color:inherit;text-decoration:none;opacity:.6}a.on{opacity:1;font-weight:700;border-color:var(--a)}section{min-height:calc(var(--vh,100vh)*.75)}h3{margin:0 0 .4em;font-size:1.5em}p{margin:0}`,
    j: root => {
      const links = root.querySelectorAll("nav a");
      const io = new IntersectionObserver(l => l.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
      }), { rootMargin: "-20% 0px -70% 0px", root: links[0].closest(".fx-view") });
      root.querySelectorAll("section[id]").forEach(s => io.observe(s));
      links.forEach(a => a.addEventListener("click", e => { e.preventDefault(); root.querySelector(a.hash).scrollIntoView({ behavior: "smooth", block: "start" }); }));
    } },
  { id: "under", n: "아래 숨은 마무리", u: "푸터", p: "마지막 내용이 위로 걷히면서 아래에 깔려 있던 푸터가 드러나게 해 줘.",
    h: `<main class="top"><h2>끝까지 내려 보세요</h2><p>이 종이가 위로 올라가면 아래에 있던 화면이 나타납니다.</p></main>\n<footer class="und"><h2>고맙습니다</h2><p>문의 hello@example.com</p></footer>`,
    c: `.top{position:relative;z-index:1;min-height:calc(var(--vh,100vh)*1.5);background:var(--bg);padding:1.4em;border-radius:0 0 28px 28px;box-shadow:0 14px 30px #0005}.und{position:sticky;bottom:0;height:calc(var(--vh,100vh)*.8);background:var(--ink);color:var(--bg);display:grid;place-content:center;text-align:center}h2{font-size:2em;margin:0;line-height:1.3}p{margin:.5em 0 0}` },
  { id: "snap", n: "한 장씩 딱 붙기", u: "발표, 화보", p: "스크롤하면 한 화면씩 딱 맞게 멈추게 해 줘.",
    h: `<div class="snap">\n${[["#1f3bff", "#fff", "한 장"], ["#ff4b2b", "#14120f", "두 장"], ["#14120f", "#ffd84d", "세 장"]].map(([b, c, t]) => `  <section style="background:${b};color:${c}">${t}</section>`).join("\n")}\n</div>`,
    c: `.snap{height:var(--vh,100vh);overflow-y:auto;scroll-snap-type:y mandatory}.snap section{height:100%;scroll-snap-align:start;display:grid;place-items:center;font-size:clamp(2.4em,12vw,5em);font-weight:900}`,
    t: `<div class="sn"><section style="background:#1f3bff;color:#fff">한 장</section><section style="background:#ff4b2b">두 장</section><section style="background:#14120f;color:#ffd84d">세 장</section></div><style>.sn{height:100%;overflow:hidden}.sn section{height:100%;display:grid;place-items:center;font-size:2.4em;font-weight:900;animation:sn 6s infinite cubic-bezier(.7,0,.2,1)}@keyframes sn{0%,25%{transform:none}33%,58%{transform:translateY(-100%)}66%,92%{transform:translateY(-200%)}}</style>` },
  { id: "top", n: "맨 위로 단추", u: "긴 페이지", p: "조금 내려가면 나타나고 읽은 만큼 테두리가 차는 ‘맨 위로’ 단추를 만들어 줘.",
    h: `${Array.from({ length: 8 }, (_, i) => `<p>${i + 1}. 아래로 내리면 오른쪽 아래에 단추가 나타납니다.</p>`).join("\n")}\n<button class="up" aria-label="맨 위로"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="r" cx="22" cy="22" r="19" pathLength="1"/><path d="M15 25l7-7 7 7"/></svg></button>`,
    c: `p{padding:1.2em;margin:0;min-height:5em}.up{position:sticky;bottom:16px;display:block;margin:0 16px 0 auto;width:56px;height:56px;padding:0;border:0;border-radius:50%;background:var(--bg);color:var(--ink);cursor:pointer;opacity:0;transform:translateY(20px);transition:.3s;visibility:hidden;box-shadow:0 6px 18px #0003}.up.on{opacity:1;transform:none;visibility:visible}.up svg{width:100%;display:block;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round}.up circle{opacity:.18}.up .r{opacity:1;stroke:var(--a);stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--p,0));transform:rotate(-90deg);transform-origin:center}`,
    j: root => {
      const up = root.querySelector(".up"), view = up.closest(".fx-view") || document.documentElement;
      root.addEventListener("scroll", () => {
        up.classList.toggle("on", view.scrollTop > 120);
        up.style.setProperty("--p", view.scrollTop / Math.max(1, view.scrollHeight - view.clientHeight));
      }, { capture: true, passive: true });
      up.addEventListener("click", () => view.scrollTo({ top: 0, behavior: "smooth" }));
    } }
]}],
tips: [["한 화면에 한 가지만", "여러 효과가 한꺼번에 움직이면 글이 읽히지 않습니다. 나타나기 한 종류를 정해 전체에 똑같이 쓰세요."], ["중요한 글은 숨기지 않기", "코드가 늦게 실행되면 빈 화면으로 보일 수 있습니다. 첫 화면 제목에는 나타나기를 쓰지 않는 편이 안전합니다."], ["스크롤을 빼앗지 않기", "고정 구간이 길면 멈춘 것처럼 느껴집니다. 두세 화면 길이를 넘기지 마세요."], ["휴대폰에서 직접 밀어 보기", "마우스에서는 부드러워도 손가락으로는 어색할 수 있습니다."]]
});
}
