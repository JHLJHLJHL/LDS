/* 카드 효과 */
{
const C = `.cd{position:relative;width:min(100%,230px);border-radius:18px;background:#fff;color:#14120f;overflow:hidden;box-shadow:0 2px 10px #0002}.cd .im{width:100%;height:auto;aspect-ratio:16/11;display:block}.cd div.tx{padding:.9em 1.1em 1.1em}.cd h3{margin:0;font-size:1.25em;line-height:1.35}.cd p{margin:.25em 0 0;font-size:.95em;line-height:1.5}`;
const body = n => `${IMG(n)}<div class="tx"><h3>${["섬의 아침", "우리 골목", "창가 화분", "달밤의 배"][n]}</h3><p>${["배로 세 시간", "문 여는 시간 열 시", "물은 한 주에 한 번", "바람이 잔잔한 날"][n]}</p></div>`;
const c = (id, n, u, p, css, h, j) => ({ id, n, u, p, h: h || `<article class="cd">${body(0)}</article>`, c: C + css, j });
const follow = root => {
  root.querySelectorAll(".cd").forEach(c => c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--x", (e.clientX - r.left) / r.width * 100 + "%");
    c.style.setProperty("--y", (e.clientY - r.top) / r.height * 100 + "%");
  }));
};
const tilt = root => {
  root.querySelectorAll(".cd").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--x", x * 100 + "%");
      c.style.setProperty("--y", y * 100 + "%");
      c.style.transform = `perspective(700px) rotateY(${(x - .5) * 24}deg) rotateX(${(.5 - y) * 24}deg) scale(1.03)`;
    });
    c.addEventListener("pointerleave", () => { c.style.transform = ""; });
  });
};

Catalog.add("cards", { group: "카드 효과", zoom: .8, hint: "마우스를 올리거나 눌러 보세요",
fams: [
{ n: "살짝 반응하기", d: "목록에 여러 장 있어도 어지럽지 않습니다.", ...PAL.sky, items: [
  c("lift", "떠오르기", "어디에나", "카드에 마우스를 올리면 6px 떠오르고 그림자가 넓어지게 해 줘.", `.cd{transition:transform .25s,box-shadow .25s}.cd:hover,.cd:active{transform:translateY(-6px);box-shadow:0 18px 34px #0003}`),
  c("zoom", "사진만 커지기", "상품, 글 목록", "카드는 그대로 두고 안의 사진만 천천히 커지게 해 줘.", `.cd .ph{overflow:hidden}.cd .im{transition:transform .6s cubic-bezier(.2,.7,.2,1)}.cd:hover .im,.cd:active .im{transform:scale(1.12)}`, `<article class="cd"><div class="ph">${IMG(2)}</div><div class="tx"><h3>창가 화분</h3><p>물은 한 주에 한 번</p></div></article>`),
  c("gray", "흑백에서 색으로", "사람, 작품 소개", "평소에는 흑백이다가 마우스를 올리면 색이 돌아오게 해 줘.", `.cd .im{filter:grayscale(1);transition:filter .4s}.cd:hover .im,.cd:active .im{filter:none}`, `<article class="cd">${body(1)}</article>`),
  c("dim", "나머지는 흐려지기", "사람 소개, 메뉴", "한 장에 마우스를 올리면 다른 카드들이 흐려져 그 장만 돋보이게 해 줘.", `.gp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:min(100%,440px)}.gp .cd{width:auto;transition:.3s}.gp h3{font-size:1em;padding:.5em .6em}.gp:hover .cd:not(:hover){opacity:.4;transform:scale(.95)}`, `<div class="gp">${[0, 1, 2].map(i => `<article class="cd">${IMG(i)}<h3>${["바다", "골목", "화분"][i]}</h3></article>`).join("")}</div>`),
  c("bar", "아래 선 자라기", "업무, 안내", "마우스를 올리면 카드 아래 선이 왼쪽에서 자라게 해 줘.", `.cd::after{content:"";position:absolute;left:0;bottom:0;height:7px;width:100%;background:var(--a);transform:scaleX(0);transform-origin:0 50%;transition:transform .35s}.cd:hover::after,.cd:active::after{transform:none}`),
  c("sweep", "빛 스치기", "초대, 쿠폰", "마우스를 올리면 카드 위로 빛줄기가 한 번 지나가게 해 줘.", `.cd::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,#fffc 50%,transparent 60%) 160% 0/250% 100% no-repeat}.cd:hover::after,.cd:active::after{background-position:-60% 0;transition:background-position .8s}`, `<article class="cd">${body(3)}</article>`)
]},
{ n: "마우스를 따라 반응하기", d: "손끝을 따라 기울거나 빛이 움직입니다.", ...PAL.ink, items: [
  c("tilt", "기울어지기", "대표 카드 한두 장", "마우스 위치에 따라 카드가 입체로 기울어지게 해 줘.", `.cd{transition:transform .18s ease-out}`, undefined, tilt),
  c("glare", "기울며 반짝이기", "상품, 수집 카드", "카드가 기울어질 때 표면에 빛이 비쳐 움직이게 해 줘.", `.cd{transition:transform .18s ease-out}.cd::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--x,30%) var(--y,20%),#fffb,transparent 55%);opacity:0;transition:opacity .25s}.cd:hover::after{opacity:1}`, `<article class="cd">${body(3)}</article>`, tilt),
  c("holo", "무지개 카드", "배지, 수집 카드", "보는 각도에 따라 무지개빛이 도는 홀로그램 카드를 만들어 줘.", `.cd{transition:transform .18s ease-out}.cd::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,#ff4b2b 0 8%,#ffd84d 12%,#7fd195 20%,#5aa9ff 28%,#ff8fab 36%,#ff4b2b 40%) var(--x,40%) var(--y,30%)/300% 300%;mix-blend-mode:color-dodge;opacity:.38;transition:opacity .25s}.cd:hover::after{opacity:.65}`, `<article class="cd">${body(1)}</article>`, tilt),
  c("spot", "빛이 따라오기", "어두운 화면", "어두운 카드 위에서 마우스를 따라 은은한 빛이 움직이게 해 줘.", `.cd{background:#26231e;color:#fff;box-shadow:none;padding:1.5em;min-height:11em;display:grid;align-content:end}.cd::before{content:"";position:absolute;inset:0;background:radial-gradient(150px circle at var(--x,70%) var(--y,10%),color-mix(in srgb,var(--a) 45%,transparent),transparent)}.cd>*{position:relative}`, `<article class="cd"><h3>조용한 열람실</h3><p>밤 열 시까지 엽니다</p></article>`, follow),
  c("edge", "테두리만 밝아지기", "기능 소개 여러 칸", "마우스가 가까운 쪽 테두리만 밝게 빛나게 해 줘.", `.cd{background:radial-gradient(180px circle at var(--x,80%) var(--y,0%),var(--a),#4a453c 70%);padding:2.5px;box-shadow:none;color:#fff}.cd>div{background:#1d1b17;border-radius:16px;padding:1.5em;min-height:11em;display:grid;align-content:end}`, `<article class="cd"><div><h3>함께 쓰는 달력</h3><p>일정을 나눠 봅니다</p></div></article>`, follow),
  c("beam", "테두리에 빛 돌기", "추천 요금제, 새 소식", "카드 테두리를 따라 빛줄기가 계속 돌게 해 줘.", `@property --r{syntax:"<angle>";inherits:false;initial-value:0deg}.cd{background:linear-gradient(#1d1b17 0 0) padding-box,conic-gradient(from var(--r),transparent 60%,var(--a) 85%,#fff 92%,transparent) border-box;border:3px solid transparent;color:#fff;padding:1.5em;min-height:12em;display:grid;align-content:end;box-shadow:inset 0 0 0 1px #4a453c;animation:bm 3.2s linear infinite}@keyframes bm{to{--r:360deg}}`, `<article class="cd"><h3>가장 많이 고른 모임권</h3><p>다섯 명까지 함께</p></article>`),
  c("bowl", "휘어진 무한 판", "작품 모음, 포트폴리오", "작품 카드를 오목하게 휘어진 판 위에 바둑판처럼 깔고, 끌면 사방으로 끝없이 이어지며 둘러보게 해 줘.", `.ig{position:relative;width:min(100%,440px);height:300px;overflow:hidden;border-radius:16px;background:#121212 linear-gradient(#ffffff10 1px,transparent 0) 0 0/100% 26px;perspective:420px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}.ig.dn{cursor:grabbing}.ig .pl{position:absolute;inset:0;transform-style:preserve-3d}.ig .tl{position:absolute;left:50%;top:50%;width:118px;margin:-40px 0 0 -59px;border-radius:8px;overflow:hidden;background:#242424;color:#fff;font-size:11px;font-weight:700;backface-visibility:hidden}.ig .im{display:block;width:100%;aspect-ratio:16/10;height:auto;pointer-events:none}.ig .tl b{display:block;padding:3px 7px}.ig .xy{position:absolute;left:10px;bottom:8px;font:600 11px/1 ui-monospace,monospace;color:#fff9;font-style:normal}`,
    `<div class="ig" role="region" aria-label="작품 모음, 끌어서 둘러보기">\n  <div class="pl">\n${Array.from({ length: 16 }, (_, i) => `    <div class="tl">${IMG(i)}<b>작품 ${String(i + 1).padStart(2, "0")}</b></div>`).join("\n")}\n  </div>\n  <i class="xy" aria-hidden="true"></i>\n</div>`, root => {
    root.querySelectorAll(".ig").forEach(g => {
      const tl = [...g.querySelectorAll(".tl")], xy = g.querySelector(".xy"), C = 4, SX = 136, SY = 100, W = C * SX, H = Math.ceil(tl.length / C) * SY;
      let ox = 0, oy = 0, vx = .45, vy = .25, drag = null, t = 0;
      const wrap = (v, m) => ((v % m) + m * 1.5) % m - m / 2;
      const put = () => {
        tl.forEach((e, i) => {
          const x = wrap(i % C * SX + ox, W), y = wrap((i / C | 0) * SY + oy, H), z = -(x * x + y * y) / 520;
          e.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${x * .11}deg) rotateX(${-y * .11}deg)`;
        });
        xy.textContent = `X ${Math.round(-ox)} · Y ${Math.round(oy)}`;
      };
      g.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY }; g.classList.add("dn"); g.setPointerCapture(e.pointerId); });
      g.addEventListener("pointermove", e => { if (!drag) return; vx = e.clientX - drag.x; vy = e.clientY - drag.y; ox += vx; oy += vy; drag = { x: e.clientX, y: e.clientY }; t = performance.now(); put(); });
      const up = () => { drag = null; g.classList.remove("dn"); };
      g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
      put();
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      (function loop() {
        if (!g.isConnected) return;
        if (!drag) {
          const idle = performance.now() - t > 1800;
          vx = idle ? vx + (.45 - vx) * .02 : vx * .94; vy = idle ? vy + (.25 - vy) * .02 : vy * .94;
          ox += vx; oy += vy; put();
        }
        requestAnimationFrame(loop);
      })();
    });
  })
]},
{ n: "숨은 내용 보여 주기", d: "좁은 자리에 두 가지 내용을 담습니다.", ...PAL.sun, items: [
  c("flip", "뒤집어 뒷면 보기", "낱말 카드, 사람 소개", "누르면 카드가 뒤집혀 뒷면의 설명이 보이게 해 줘.", `.fp{display:block;border:0;padding:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer;width:min(100%,230px);perspective:900px}.fp>span{display:grid;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.4,0,.2,1)}.fp[aria-pressed=true]>span{transform:rotateY(180deg)}.fp .cd{grid-area:1/1;width:auto;backface-visibility:hidden;-webkit-backface-visibility:hidden}.fp .bk{transform:rotateY(180deg);background:var(--b);color:#fff;display:grid;place-content:center;text-align:center;padding:1em}`, `<button class="fp" aria-pressed="false"><span><span class="cd">${body(0)}</span><span class="cd bk"><h3>바다 건너 세 시간</h3><p>배는 하루에 한 번 뜹니다. 날씨에 따라 달라집니다.</p></span></span></button>`, root => {
    root.querySelectorAll(".fp").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true")));
  }),
  c("up", "설명 올라오기", "사진 모음", "사진만 보이다가 마우스를 올리면 아래에서 설명이 올라오게 해 줘.", `.cd .im{aspect-ratio:4/5}.cd .tx{position:absolute;inset:auto 0 0;background:#14120fe6;color:#fff;transform:translateY(calc(100% - 3.6em));transition:transform .4s cubic-bezier(.2,.8,.2,1)}.cd p{opacity:0;transition:opacity .3s}.cd:hover .tx,.cd:active .tx,.cd:focus .tx{transform:none}.cd:hover p,.cd:active p,.cd:focus p{opacity:1}`, `<article class="cd" tabindex="0">${IMG(2)}<div class="tx"><h3>창가 화분</h3><p>흙이 마르면 물을 듬뿍 주고, 햇빛이 드는 쪽으로 가끔 돌려 줍니다.</p></div></article>`),
  c("door", "문 열리기", "초대장, 공개", "마우스를 올리면 사진이 양쪽 문처럼 열리며 안쪽 글이 보이게 해 줘.", `.cd{height:270px;background:var(--b);color:#fff;display:grid;place-content:center;text-align:center;perspective:900px}.cd i{position:absolute;inset:0 50% 0 0;overflow:hidden;transform-origin:0 50%;transition:transform .7s cubic-bezier(.6,0,.2,1)}.cd i+i{inset:0 0 0 50%;transform-origin:100% 50%}.cd i .im{position:absolute;inset:0 auto 0 0;width:200%;height:100%;aspect-ratio:auto}.cd i+i .im{left:-100%}.cd:hover i,.cd:active i,.cd:focus i{transform:rotateY(-105deg)}.cd:hover i+i,.cd:active i+i,.cd:focus i+i{transform:rotateY(105deg)}`, `<article class="cd" tabindex="0"><h3>초대합니다</h3><p>토요일 세 시</p><i>${IMG(1)}</i><i>${IMG(1)}</i></article>`),
  c("peel", "모서리 접히기", "새 소식, 쿠폰", "마우스를 올리면 오른쪽 위 모서리가 종이처럼 접히게 해 줘.", `.cd{--k:0px;transition:--k .35s;clip-path:polygon(0 0,calc(100% - var(--k)) 0,100% var(--k),100% 100%,0 100%)}@property --k{syntax:"<length>";inherits:true;initial-value:0px}.cd::after{content:"";position:absolute;right:0;top:0;width:var(--k);height:var(--k);background:linear-gradient(45deg,#e9e4db 50%,transparent 50%);filter:drop-shadow(-3px 3px 4px #0005)}.cd:hover,.cd:active{--k:74px}`, `<article class="cd">${body(0)}</article>`),
  c("fan", "펼쳐지는 묶음", "사진첩, 자료 묶음", "겹쳐 있던 카드 세 장이 마우스를 올리면 부채처럼 펼쳐지게 해 줘.", `.fn{position:relative;width:170px;height:230px}.fn .cd{position:absolute;inset:0;width:auto;transform-origin:50% 120%;transition:transform .45s cubic-bezier(.2,.9,.3,1.2)}.fn .cd:nth-child(1){transform:rotate(-4deg)}.fn .cd:nth-child(2){transform:rotate(3deg)}.fn:hover .cd:nth-child(1),.fn:active .cd:nth-child(1),.fn:focus .cd:nth-child(1){transform:rotate(-17deg) translateX(-34px)}.fn:hover .cd:nth-child(2),.fn:active .cd:nth-child(2),.fn:focus .cd:nth-child(2){transform:rotate(17deg) translateX(34px)}.fn .im{height:74%;aspect-ratio:auto}.fn h3{padding:.6em .8em}`, `<div class="fn" tabindex="0">${[2, 1, 0].map(i => `<article class="cd">${IMG(i)}<h3>${["바다", "골목", "화분"][i]}</h3></article>`).join("")}</div>`),
  c("open", "눌러서 펼치기", "자세한 설명", "카드를 누르면 그 자리에서 아래로 늘어나며 자세한 글이 나오게 해 줘.", `.cd summary{list-style:none;cursor:pointer}.cd summary::-webkit-details-marker{display:none}.cd .mo{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s}.cd .mo>p{overflow:hidden;margin:0;padding:0 1.1em}.cd.on .mo{grid-template-rows:1fr}.cd button{font:inherit;font-weight:700;color:inherit;border:0;background:none;padding:.6em 1.1em 1em;cursor:pointer}`, `<article class="cd">${body(3)}<div class="mo"><p>저녁 여덟 시에 나갔다가 열 시쯤 돌아옵니다. 겉옷을 챙겨 오세요.</p></div><button aria-expanded="false">자세히</button></article>`, root => {
    root.querySelectorAll(".cd button").forEach(b => b.addEventListener("click", () => {
      const on = b.parentNode.classList.toggle("on");
      b.setAttribute("aria-expanded", on);
      b.textContent = on ? "접기" : "자세히";
    }));
  }),
  c("compare", "전후 비교", "보정, 공사 전후", "가운데 손잡이를 좌우로 움직여 전과 후 사진을 비교하게 해 줘.", `.cp{position:relative;width:min(100%,330px);aspect-ratio:16/11;border-radius:18px;overflow:hidden;--p:50%}.cp .im{position:absolute;inset:0;width:100%;height:100%}.cp .im:first-child{filter:grayscale(1) brightness(.85)}.cp .im:nth-child(2){clip-path:inset(0 0 0 var(--p))}.cp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}.cp i{position:absolute;top:0;bottom:0;left:var(--p);width:4px;margin-left:-2px;background:#fff;pointer-events:none}.cp i::after{content:"‹ ›";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;background:#fff;color:#14120f;display:grid;place-items:center;font-weight:900;font-style:normal;font-size:18px}.cp:has(:focus-visible){outline:3px solid var(--ink);outline-offset:3px}`, `<div class="cp">${IMG(0)}${IMG(0)}<input type="range" value="50" aria-label="전후 비교"><i></i></div>`, root => {
    root.querySelectorAll(".cp input").forEach(i => i.addEventListener("input", () => i.parentNode.style.setProperty("--p", i.value + "%")));
  })
]}],
tips: [["같은 목록에는 같은 효과", "카드마다 다르게 움직이면 산만합니다. 한 종류를 정해 모든 카드에 쓰세요."], ["휴대폰에서도 내용이 보이게", "마우스를 올려야만 나오는 글은 휴대폰에서 놓치기 쉽습니다. 꼭 필요한 내용은 처음부터 보이게 하세요."], ["카드 전체를 누를 수 있게", "움직이는 카드는 누를 수 있다고 느껴집니다. 눌러도 아무 일이 없다면 움직이지 않는 편이 낫습니다."]]
});
}
