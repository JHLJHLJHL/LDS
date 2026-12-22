/* 버튼·입력칸 반응 */
{
const B = `.bt{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.5em;min-height:3.2em;padding:0 1.7em;border:0;border-radius:99px;background:var(--a);color:#14120f;font-family:inherit;font-weight:700;font-size:1em;line-height:1.2;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.bt:focus-visible{outline:3px solid var(--ink);outline-offset:3px}`;
const b = (id, n, u, p, css, h = `<button class="bt">시작하기</button>`, j) => ({ id, n, u, p, h, c: B + css, j });
const I = `.fd{display:grid;gap:.4em;width:min(100%,300px);font-weight:700}.fd input,.fd textarea{font:inherit;font-weight:500;font-size:max(16px,1em);color:inherit;background:none;border:2px solid color-mix(in srgb,var(--ink) 35%,transparent);border-radius:12px;padding:.7em .9em;width:100%;outline:0}.fd input:focus,.fd textarea:focus{border-color:var(--a)}`;
const i = (id, n, u, p, css, h, j) => ({ id, n, u, p, h, c: I + css, j });
const OK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L20 7"/></svg>`;
const SV = `svg{width:1.3em;height:1.3em;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}`;

Catalog.add("buttons", { group: "버튼·입력칸", zoom: .95, size: 15, hint: "직접 누르고 적어 보세요",
fams: [
{ n: "누르고 싶은 단추", d: "마우스를 올리거나 누를 때 반응합니다. 휴대폰에서는 눌러 보세요.", ...PAL.white, items: [
  b("lift", "살짝 떠오르기", "기본 단추", "마우스를 올리면 단추가 살짝 떠오르고 그림자가 생기게 해 줘.", `.bt{transition:transform .2s,box-shadow .2s}.bt:hover{transform:translateY(-4px);box-shadow:0 12px 22px #0003}.bt:active{transform:none;box-shadow:none}`),
  b("press", "꾹 눌리는 입체", "게임, 어린이", "두께가 있는 단추를 만들고 누르면 아래로 쑥 들어가게 해 줘.", `.bt{border-radius:16px;box-shadow:0 8px 0 color-mix(in srgb,var(--a) 62%,#000);transition:.09s}.bt:hover{filter:brightness(1.05)}.bt:active{transform:translateY(7px);box-shadow:0 1px 0 color-mix(in srgb,var(--a) 62%,#000)}`),
  b("neo", "네모 그림자 눌리기", "개성 있는 화면", "굵은 검정 테두리와 딱딱한 그림자가 있고 누르면 그림자 쪽으로 붙게 해 줘.", `.bt{border-radius:0;border:3px solid #14120f;box-shadow:6px 6px 0 #14120f;transition:.12s}.bt:hover{transform:translate(3px,3px);box-shadow:3px 3px 0 #14120f}.bt:active{transform:translate(6px,6px);box-shadow:none}`),
  b("sweep", "색이 밀려 들어오기", "테두리 단추", "마우스를 올리면 왼쪽에서 색이 밀려 들어와 단추를 채우게 해 줘.", `.bt{background:linear-gradient(var(--a) 0 0) no-repeat 0/0 100%;color:inherit;box-shadow:inset 0 0 0 2.5px var(--ink);transition:background-size .35s,color .35s}.bt:hover,.bt:active{background-size:100% 100%;color:#14120f}`),
  b("bloom", "가운데서 번지기", "보조 단추", "가운데에서 동그랗게 색이 번지며 단추가 채워지게 해 줘.", `.bt{overflow:hidden;isolation:isolate;background:none;color:inherit;box-shadow:inset 0 0 0 2.5px var(--ink)}.bt::before{content:"";position:absolute;z-index:-1;width:110%;aspect-ratio:1;border-radius:50%;background:var(--a);transform:scale(0);transition:transform .45s}.bt:hover::before,.bt:active::before{transform:none}.bt:hover{color:#14120f}`),
  b("shine", "빛 지나가기", "특가, 신청", "마우스를 올리면 단추 위로 빛이 한 번 스쳐 지나가게 해 줘.", `.bt{overflow:hidden}.bt::after{content:"";position:absolute;inset:-20% auto -20% -40%;width:30%;background:#fffb;filter:blur(6px);transform:skewX(-20deg)}.bt:hover::after,.bt:active::after{left:120%;transition:left .65s}`),
  b("ring", "테두리에 빛 돌기", "눈에 띄는 한 곳", "단추 테두리를 따라 빛이 계속 돌게 해 줘.", `@property --r{syntax:"<angle>";inherits:false;initial-value:0deg}.bt{background:linear-gradient(var(--ink) 0 0) padding-box,conic-gradient(from var(--r),var(--a),transparent 30%,transparent 60%,var(--b),var(--a)) border-box;border:3px solid transparent;color:var(--bg);animation:rg 2.6s linear infinite}@keyframes rg{to{--r:360deg}}`),
  b("draw", "테두리 그려지기", "조용한 화면", "마우스를 올리면 테두리 선이 한 바퀴 그려지게 해 줘.", `.bt{background:none;color:inherit;border-radius:0;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 25%,transparent)}.bt::before,.bt::after{content:"";position:absolute;inset:0;border:3px solid var(--a);transition:clip-path .45s}.bt::before{clip-path:inset(0 100% 97% 0);border-right:0;border-bottom:0}.bt::after{clip-path:inset(97% 0 0 100%);border-left:0;border-top:0}.bt:hover::before,.bt:hover::after{clip-path:inset(0)}`),
  b("roll", "글자가 굴러 바뀌기", "메뉴, 신청", "마우스를 올리면 글자가 위로 올라가고 아래에서 같은 글자가 따라 올라오게 해 줘.", `.bt span{display:block;overflow:hidden;height:1.2em}.bt i{display:block;font-style:normal;transition:transform .35s cubic-bezier(.6,0,.2,1)}.bt i::after{content:attr(data-t);display:block}.bt:hover i,.bt:active i{transform:translateY(-50%)}`, `<button class="bt"><span><i data-t="지금 바로">시작하기</i></span></button>`),
  b("arrow", "화살표 나오기", "다음으로, 더 보기", "마우스를 올리면 글자가 옆으로 비키며 화살표가 나타나게 해 줘.", `.bt svg{width:0;height:1.2em;opacity:0;transform:translateX(-10px);transition:.28s;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.bt:hover svg,.bt:active svg{width:1.2em;opacity:1;transform:none}`, `<button class="bt">자세히 보기<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>`),
  b("under", "밑줄 긋는 링크", "글 속 링크, 메뉴", "링크에 마우스를 올리면 밑줄이 왼쪽에서 그어지고, 떼면 오른쪽으로 사라지게 해 줘.", `.lk{color:inherit;font-weight:700;font-size:1.3em;text-decoration:none;padding:.3em 0;background:linear-gradient(var(--a) 0 0) no-repeat 100% 92%/0 .14em;transition:background-size .35s}.lk:hover,.lk:active,.lk:focus-visible{background-size:100% .14em;background-position:0 92%}`, `<a class="lk" href="#">우리 동네 소식 보기</a>`),
  b("flow", "색이 흐르기", "첫 화면 대표 단추", "단추 바탕에서 두 색이 천천히 흐르게 해 줘.", `.bt{color:#fff;background:linear-gradient(90deg,var(--b),#b4123f,var(--b)) 0/200% 100%;animation:fl 3.2s linear infinite}@keyframes fl{to{background-position:200% 0}}`),
  b("jelly", "말랑하게 튕기기", "좋아요, 놀이", "누르면 젤리처럼 찌그러졌다 돌아오게 해 줘.", `.bt.go{animation:jl .6s}@keyframes jl{0%,100%{transform:none}20%{transform:scale(1.14,.82)}40%{transform:scale(.9,1.12)}60%{transform:scale(1.06,.94)}80%{transform:scale(.98,1.03)}}`, undefined, root => {
    root.querySelectorAll(".bt").forEach(b => {
      b.addEventListener("click", () => { b.classList.remove("go"); void b.offsetWidth; b.classList.add("go"); });
    });
  }),
  b("ripple", "물결 퍼지기", "앱 느낌", "누른 자리에서 동그란 물결이 퍼지게 해 줘.", `.bt{overflow:hidden}.bt i{position:absolute;border-radius:50%;background:#fff9;transform:translate(-50%,-50%);pointer-events:none;animation:rp .65s ease-out forwards}@keyframes rp{from{width:0;height:0}to{width:420px;height:420px;opacity:0}}`, undefined, root => {
    root.querySelectorAll(".bt").forEach(b => b.addEventListener("pointerdown", e => {
      const r = b.getBoundingClientRect(), i = document.createElement("i");
      i.style.left = e.clientX - r.left + "px";
      i.style.top = e.clientY - r.top + "px";
      b.append(i);
      setTimeout(() => i.remove(), 700);
    }));
  }),
  b("magnet", "자석처럼 끌려오기", "PC 첫 화면", "마우스가 가까이 오면 단추가 자석처럼 살짝 끌려오게 해 줘.", `.mg{padding:2.2em}.bt{transition:transform .25s cubic-bezier(.2,.8,.2,1.4)}`, `<div class="mg"><button class="bt">가까이 와 보세요</button></div>`, root => {
    root.querySelectorAll(".mg").forEach(z => {
      const b = z.querySelector(".bt");
      z.addEventListener("pointermove", e => {
        const r = z.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .32}px, ${(e.clientY - r.top - r.height / 2) * .32}px)`;
      });
      z.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }),
  b("spot", "빛이 따라오기", "어두운 화면", "단추 안에서 마우스를 따라 밝은 빛이 움직이게 해 줘.", `.bt{background:radial-gradient(90px circle at var(--x,50%) var(--y,50%),var(--a),transparent) var(--ink);color:var(--bg);transition:color .2s}`, undefined, root => {
    root.querySelectorAll(".bt").forEach(b => b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--x", e.clientX - r.left + "px");
      b.style.setProperty("--y", e.clientY - r.top + "px");
    }));
  }),
  b("burst", "조각이 튀기", "신청 완료, 축하", "누르면 단추 둘레로 작은 조각이 튀어 나가게 해 줘.", `.bt i{position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:2px;pointer-events:none}`, `<button class="bt">눌러 보세요</button>`, root => {
    root.querySelectorAll(".bt").forEach(b => b.addEventListener("click", () => {
      for (let n = 0; n < 16; n++) {
        const i = document.createElement("i"), a = n / 16 * 2 * Math.PI, d = 70 + Math.random() * 50;
        i.style.background = ["#ff4b2b", "#1f3bff", "#ffd84d", "#ff8fab"][n % 4];
        b.append(i);
        i.animate([{ transform: "translate(-50%,-50%)" }, { transform: `translate(${Math.cos(a) * d * 1.3}px,${Math.sin(a) * d}px) rotate(${Math.random() * 500}deg) scale(0)` }], { duration: 750, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => i.remove();
      }
    }));
  }),
  b("bell", "아이콘 흔들기", "알림 단추", "마우스를 올리거나 누르면 종 아이콘이 딸랑 흔들리게 해 줘.", `.bt svg{width:1.5em;height:1.5em;fill:currentColor;transform-origin:50% 8%}.bt:hover svg,.bt:active svg,.bt:focus svg{animation:bl .8s}@keyframes bl{0%,100%{transform:none}15%{transform:rotate(18deg)}35%{transform:rotate(-15deg)}55%{transform:rotate(10deg)}75%{transform:rotate(-6deg)}}`, `<button class="bt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7v5l2 3H3l2-3V9a7 7 0 0 1 7-7zM9 19h6a3 3 0 0 1-6 0z"/></svg>알림 받기</button>`)
]},
{ n: "일의 진행을 알려 주는 단추", d: "누른 다음 무슨 일이 일어나는지 단추 스스로 말해 줍니다.", ...PAL.sun, items: [
  b("load", "처리 중에서 완료로", "저장, 제출", "누르면 단추 안에서 동그라미가 돌다가 끝나면 체크로 바뀌게 해 줘. 처리하는 동안 다시 눌리지 않게 해 줘.", `${SV}.bt{min-width:9.5em;transition:background .3s}.bt b{display:none}.bt[data-s=busy] .t,.bt[data-s=done] .t{display:none}.bt[data-s=busy] .sp,.bt[data-s=done] .ok{display:inline-flex;gap:.5em;align-items:center}.sp::before{content:"";width:1.2em;height:1.2em;border-radius:50%;border:3px solid #14120f44;border-top-color:#14120f;animation:sp .8s linear infinite}@keyframes sp{to{transform:rotate(1turn)}}.ok path{stroke-dasharray:30;animation:ck .4s}@keyframes ck{from{stroke-dashoffset:30}}`, `<button class="bt" data-s=""><span class="t">저장하기</span><b class="sp">저장하는 중</b><b class="ok">${OK}저장했습니다</b></button>`, root => {
    root.querySelectorAll(".bt").forEach(b => b.addEventListener("click", async () => {
      if (b.dataset.s) return;
      b.dataset.s = "busy";
      b.setAttribute("aria-busy", "true");
      await new Promise(r => setTimeout(r, 1600)); // 여기에 실제 저장 코드를 넣으세요
      b.removeAttribute("aria-busy");
      b.dataset.s = "done";
      setTimeout(() => { b.dataset.s = ""; }, 1800);
    }));
  }),
  b("fill", "차오르는 내려받기", "파일 받기", "누르면 단추 안이 왼쪽부터 차오르며 퍼센트를 보여 주게 해 줘.", `.bt{min-width:11em;background:linear-gradient(var(--a) 0 0) no-repeat 0/var(--v,100%) 100%,color-mix(in srgb,var(--ink) 18%,var(--bg));font-variant-numeric:tabular-nums}`, `<button class="bt">내려받기</button>`, root => {
    root.querySelectorAll(".bt").forEach(b => {
      const name = b.textContent;
      let v = -1;
      b.addEventListener("click", () => {
        if (v >= 0) return;
        v = 0;
        const t = setInterval(() => {
          v = Math.min(100, v + 4 + Math.random() * 9); // 실제 진행률로 바꾸세요
          b.style.setProperty("--v", v + "%");
          b.textContent = v < 100 ? Math.round(v) + "%" : "다 받았습니다";
          if (v === 100) { clearInterval(t); setTimeout(() => { v = -1; b.textContent = name; }, 1600); }
        }, 130);
      });
    });
  }),
  b("hold", "길게 눌러 확인", "삭제, 되돌릴 수 없는 일", "실수로 누르지 않게 1초 동안 길게 눌러야 실행되고, 누르는 동안 색이 차오르게 해 줘.", `.bt{overflow:hidden;isolation:isolate;background:none;color:inherit;box-shadow:inset 0 0 0 2.5px var(--ink);touch-action:none;user-select:none;-webkit-user-select:none}.bt::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--a);transform:scaleX(0);transform-origin:0 50%;transition:transform .2s}.bt.on::before{transform:none;transition:transform 1s linear}@media (prefers-reduced-motion:reduce){.bt.on::before{transform:scaleX(0)}}.bt.done::before{transform:none}`, `<button class="bt">길게 눌러 삭제</button>`, root => {
    root.querySelectorAll(".bt").forEach(b => {
      const name = b.textContent, form = b.closest("form");
      let t, done = false;
      /* 양식 안의 제출 단추라면 짧게 누르기와 입력칸의 Enter로는 제출되지 않게 막습니다 */
      if (form && b.type === "submit") {
        b.type = "button";
        form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("input")) e.preventDefault(); });
      }
      const stop = () => { clearTimeout(t); b.classList.remove("on"); };
      const run = () => {
        stop();
        if (form && !form.reportValidity()) return;
        done = true; b.classList.add("done"); b.textContent = "삭제했습니다";
        if (form) form.requestSubmit();
        setTimeout(() => { done = false; b.classList.remove("done"); b.textContent = name; }, 1500);
      };
      const start = () => { if (done) return; stop(); b.classList.add("on"); t = setTimeout(run, 1000); };
      const key = e => e.key === "Enter" || e.key === " ";
      b.addEventListener("pointerdown", e => { if (!e.button) start(); });
      b.addEventListener("keydown", e => { if (!key(e)) return; e.preventDefault(); if (!e.repeat) start(); });
      b.addEventListener("keyup", e => { if (key(e)) { e.preventDefault(); stop(); } });
      for (const n of ["pointerup", "pointerleave", "pointercancel", "blur"]) b.addEventListener(n, stop);
      /* 화면낭독기처럼 누름 없이 클릭만 보내면(detail 0) 확인 창으로 묻습니다 */
      b.addEventListener("click", e => { e.preventDefault(); if (!e.detail && !done && confirm("실행할까요?")) run(); });
      b.addEventListener("contextmenu", e => e.preventDefault());
    });
  }),
  b("slide", "밀어서 확인", "결제, 출발", "손잡이를 끝까지 밀어야 실행되는 단추를 만들어 줘.", `.sl{position:relative;width:min(100%,270px);height:58px;border-radius:99px;background:color-mix(in srgb,var(--ink) 14%,transparent);display:grid;place-items:center;font-weight:700;user-select:none;-webkit-user-select:none}.sl span{padding-left:2.4em}.sl button{position:absolute;left:5px;top:5px;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:var(--a);color:#14120f;touch-action:none;cursor:grab;display:grid;place-items:center;transform:translateX(var(--x,0))}.sl.back button{transition:transform .3s}.sl.done{background:var(--b);color:#fff}${SV}`, `<div class="sl"><span>밀어서 신청하기</span><button aria-label="밀어서 신청하기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>`, root => {
    root.querySelectorAll(".sl").forEach(s => {
      const k = s.querySelector("button"), t = s.querySelector("span"), name = t.textContent;
      let x0 = null, x = 0;
      const end = () => s.clientWidth - 58;
      const set = v => { x = v; s.style.setProperty("--x", v + "px"); };
      const finish = () => { s.classList.add("back", "done"); set(end()); t.textContent = "신청했습니다"; setTimeout(() => { s.classList.remove("done"); t.textContent = name; set(0); }, 1800); };
      k.addEventListener("pointerdown", e => { x0 = e.clientX - x; k.setPointerCapture(e.pointerId); s.classList.remove("back"); });
      k.addEventListener("pointermove", e => { if (x0 !== null) set(Math.max(0, Math.min(end(), e.clientX - x0))); });
      k.addEventListener("pointerup", () => { if (x0 === null) return; x0 = null; s.classList.add("back"); x > end() * .9 ? finish() : set(0); });
      k.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(); } }); // 키보드로는 바로 실행
    });
  }),
  b("copy", "복사했습니다", "주소, 계좌, 코드", "누르면 글이 복사되고 단추 글자가 ‘복사했습니다’로 잠깐 바뀌게 해 줘.", `${SV}.bt{min-width:10em}.bt.on{background:var(--b);color:#fff}`, `<button class="bt" data-copy="https://example.com">주소 복사</button>`, root => {
    root.querySelectorAll("[data-copy]").forEach(b => {
      const name = b.textContent;
      b.addEventListener("click", async () => {
        let ok = true;
        try { await navigator.clipboard.writeText(b.dataset.copy); } catch { ok = false; }
        b.classList.toggle("on", ok);
        b.textContent = ok ? "복사했습니다" : "복사하지 못했습니다";
        setTimeout(() => { b.classList.remove("on"); b.textContent = name; }, 1600);
      });
    });
  }),
  b("like", "좋아요 하트", "글, 사진", "누르면 하트가 통 튀며 채워지고 숫자가 하나 올라가게 해 줘.", `.hk{display:inline-flex;align-items:center;gap:.5em;border:0;background:none;color:inherit;font-family:inherit;font-weight:700;font-size:1.3em;line-height:1;padding:.6em;cursor:pointer;font-variant-numeric:tabular-nums}.hk svg{width:2.2em;height:2.2em;fill:none;stroke:currentColor;stroke-width:2;transition:fill .2s,stroke .2s}.hk[aria-pressed=true] svg{fill:var(--a);stroke:var(--a);animation:hk .5s}@keyframes hk{0%{transform:scale(.5)}45%{transform:scale(1.35)}70%{transform:scale(.9)}}`, `<button class="hk" aria-pressed="false" aria-label="좋아요"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S3 15 3 8.6A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.6C21 15 12 21 12 21z"/></svg><span>128</span></button>`, root => {
    root.querySelectorAll(".hk").forEach(b => b.addEventListener("click", () => {
      const on = b.getAttribute("aria-pressed") !== "true", n = b.querySelector("span");
      b.setAttribute("aria-pressed", on);
      n.textContent = +n.textContent + (on ? 1 : -1);
    }));
  }),
  b("follow", "구독 바뀌기", "구독, 관심 표시", "누르면 ‘구독’에서 체크 표시가 있는 ‘구독 중’으로 부드럽게 바뀌게 해 줘.", `${SV}.bt{transition:.25s}.bt svg{width:0;opacity:0;transition:.25s}.bt[aria-pressed=true]{background:none;color:inherit;box-shadow:inset 0 0 0 2.5px var(--ink)}.bt[aria-pressed=true] svg{width:1.2em;opacity:1}`, `<button class="bt" aria-pressed="false">${OK}<span>구독</span></button>`, root => {
    root.querySelectorAll(".bt").forEach(b => b.addEventListener("click", () => {
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on);
      b.querySelector("span").textContent = on ? "구독 중" : "구독";
    }));
  }),
  b("fab", "펼쳐지는 더하기 단추", "휴대폰 화면 구석", "더하기 단추를 누르면 위로 작은 단추 세 개가 펼쳐지고 더하기가 ×로 돌게 해 줘.", `.fb{position:relative;display:grid;justify-items:center;padding-top:9.5em}.fb>button{width:3.8em;height:3.8em;border:0;border-radius:50%;background:var(--a);color:#14120f;cursor:pointer;display:grid;place-items:center;transition:transform .3s}.fb>button[aria-expanded=true]{transform:rotate(135deg)}.fb div{position:absolute;bottom:4.4em;display:grid;gap:.5em;justify-items:center}.fb div button{border:0;border-radius:99px;min-height:2.6em;padding:0 1.1em;font-family:inherit;font-weight:700;font-size:.95em;background:var(--ink);color:var(--bg);cursor:pointer;transition:.28s;transition-delay:calc(var(--i)*.05s);transform:translateY(24px) scale(.6);opacity:0;visibility:hidden}.fb button[aria-expanded=true]+div button{transform:none;opacity:1;visibility:visible}${SV}.fb svg{width:1.8em;height:1.8em}`, `<div class="fb"><button aria-expanded="false" aria-label="더하기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button><div><button style="--i:2">사진</button><button style="--i:1">글</button><button style="--i:0">일정</button></div></div>`, root => {
    root.querySelectorAll(".fb > button").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true")));
  })
]},
{ n: "켜고 고르기", d: "스위치, 체크, 별점처럼 고르는 순간의 움직임입니다.", ...PAL.sky, items: [
  b("switch", "스위치", "설정", "켜면 손잡이가 미끄러지며 색이 바뀌는 스위치를 만들어 줘.", `.sw{display:inline-flex;align-items:center;gap:.8em;font-weight:700;cursor:pointer}.sw input{appearance:none;width:64px;height:36px;margin:0;border-radius:99px;background:color-mix(in srgb,var(--ink) 35%,transparent);position:relative;cursor:pointer;transition:.25s}.sw input::before{content:"";position:absolute;left:4px;top:4px;width:28px;height:28px;border-radius:99px;background:#fff;transition:.25s cubic-bezier(.4,0,.2,1.3)}.sw input:active::before{width:36px}.sw input:checked{background:var(--a)}.sw input:checked::before{left:calc(100% - 32px)}.sw input:focus-visible{outline:3px solid var(--ink);outline-offset:3px}`, `<label class="sw"><input type="checkbox" role="switch" checked>알림 받기</label>`),
  b("night", "낮과 밤 스위치", "다크 모드", "해가 달로 바뀌고 별이 나타나는 낮밤 스위치를 만들어 줘.", `.nt{appearance:none;width:108px;height:52px;margin:0;border-radius:99px;background:radial-gradient(circle at 74% 70%,#fff 0 11px,transparent 12px),radial-gradient(circle at 86% 76%,#fff 0 14px,transparent 15px),#5aa9ff;position:relative;cursor:pointer;transition:background .4s}.nt::before{content:"";position:absolute;left:6px;top:6px;width:40px;height:40px;border-radius:50%;background:#ffd84d;transition:.4s cubic-bezier(.5,0,.2,1.2)}.nt:checked{background:radial-gradient(circle at 20% 30%,#fff 0 2px,transparent 3px),radial-gradient(circle at 36% 62%,#fff 0 2px,transparent 3px),radial-gradient(circle at 48% 26%,#fff 0 1.5px,transparent 2.5px),#141a4a}.nt:checked::before{left:62px;background:transparent;box-shadow:inset -11px -5px 0 0 #fff4c9}.nt:focus-visible{outline:3px solid var(--ink);outline-offset:3px}`, `<input class="nt" type="checkbox" role="switch" aria-label="어두운 화면">`),
  b("check", "체크 그려지기", "동의, 고르기", "체크를 누르면 네모가 채워지며 체크 선이 그려지게 해 줘.", `.ck{display:inline-flex;align-items:center;gap:.7em;font-weight:700;cursor:pointer;font-size:1.1em}.ck input{position:absolute;opacity:0}.ck svg{width:1.9em;height:1.9em;border-radius:.5em;border:2.5px solid var(--ink);fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;transition:.2s}.ck path{stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .3s .08s}.ck input:checked+svg{background:var(--a);border-color:var(--a)}.ck input:checked+svg path{stroke-dashoffset:0}.ck input:focus-visible+svg{outline:3px solid var(--ink);outline-offset:3px}`, `<label class="ck"><input type="checkbox"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L19 7"/></svg>약속을 지키겠습니다</label>`),
  b("todo", "할 일 지우기", "할 일 목록", "할 일을 체크하면 글자 위로 줄이 그어지며 흐려지게 해 줘.", `.td{display:grid;gap:.4em;font-weight:700}.td label{display:flex;gap:.7em;align-items:center;cursor:pointer;min-height:2.6em}.td input{width:1.35em;height:1.35em;accent-color:var(--a);margin:0}.td span{background:linear-gradient(currentColor 0 0) no-repeat 0 55%/0 2px;transition:.35s}.td :checked+span{background-size:100% 2px;opacity:.5}`, `<div class="td"><label><input type="checkbox" checked><span>화분에 물 주기</span></label><label><input type="checkbox"><span>책 반납하기</span></label><label><input type="checkbox"><span>편지 쓰기</span></label></div>`),
  b("seg", "미끄러지는 고르기", "보기 바꾸기", "고른 칸으로 배경이 미끄러져 옮겨 가는 선택 단추를 만들어 줘.", `.sg{display:inline-grid;grid-template-columns:repeat(3,1fr);position:relative;background:color-mix(in srgb,var(--ink) 14%,transparent);border-radius:99px;padding:5px;font-weight:700}.sg::before{content:"";position:absolute;inset:5px auto 5px 5px;width:calc((100% - 10px)/3);border-radius:99px;background:var(--bg);transition:transform .3s cubic-bezier(.4,0,.2,1.1);box-shadow:0 2px 8px #0003}.sg:has(:nth-child(2) :checked)::before{transform:translateX(100%)}.sg:has(:nth-child(3) :checked)::before{transform:translateX(200%)}.sg label{position:relative;padding:.7em 1.1em;text-align:center;cursor:pointer;white-space:nowrap}.sg input{position:absolute;opacity:0}.sg label:has(:focus-visible){outline:3px solid var(--ink);border-radius:99px}`, `<div class="sg" role="radiogroup" aria-label="기간"><label><input type="radio" name="g" checked>하루</label><label><input type="radio" name="g">한 주</label><label><input type="radio" name="g">한 달</label></div>`),
  b("star", "별점 주기", "후기", "별에 마우스를 올리면 거기까지 채워지고, 누르면 통 튀며 정해지게 해 줘.", `.st{border:0;margin:0;padding:0;display:inline-flex;flex-direction:row-reverse}.st input{position:absolute;opacity:0}.st label{font-size:0;padding:4px;cursor:pointer}.st svg{width:42px;height:42px;fill:color-mix(in srgb,var(--ink) 22%,transparent);transition:fill .15s}.st :checked~label svg,.st label:hover svg,.st label:hover~label svg{fill:var(--b)}.st :checked+label svg{animation:st .4s}.st :focus-visible+label{outline:3px solid var(--ink);border-radius:8px}@keyframes st{40%{transform:scale(1.4) rotate(12deg)}}`, `<fieldset class="st" aria-label="별점">${[5, 4, 3, 2, 1].map(n => `<input type="radio" name="s" id="s${n}" value="${n}"${n === 3 ? " checked" : ""}><label for="s${n}">${n}점<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg></label>`).join("")}</fieldset>`),
  b("num", "수량 더하고 빼기", "주문, 인원", "더하기와 빼기를 누르면 숫자가 위아래로 굴러 바뀌는 수량 단추를 만들어 줘.", `.nb{display:inline-flex;align-items:center;gap:.4em;background:color-mix(in srgb,var(--ink) 12%,transparent);border-radius:99px;padding:5px}.nb button{width:46px;height:46px;border:0;border-radius:50%;background:var(--bg);color:var(--ink);font-family:inherit;font-weight:900;font-size:1.4em;line-height:1;cursor:pointer}.nb button:disabled{opacity:.35}.nb output{min-width:2em;text-align:center;font-weight:900;font-size:1.4em;font-variant-numeric:tabular-nums}`, `<div class="nb"><button aria-label="하나 빼기">−</button><output>1</output><button aria-label="하나 더하기">+</button></div>`, root => {
    root.querySelectorAll(".nb").forEach(w => {
      const [minus, plus] = w.querySelectorAll("button"), out = w.querySelector("output");
      const step = d => {
        const n = Math.max(0, +out.textContent + d);
        out.textContent = n;
        minus.disabled = n === 0;
        out.animate([{ transform: `translateY(${d * 14}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], 180);
      };
      minus.addEventListener("click", () => step(-1));
      plus.addEventListener("click", () => step(1));
    });
  }),
  b("chip", "칩 고르기", "관심 분야", "칩을 누르면 체크가 나타나며 넓어지고 색이 채워지게 해 줘.", `.cp{display:flex;flex-wrap:wrap;gap:.5em;justify-content:center}.cp label{cursor:pointer}.cp input{position:absolute;opacity:0}.cp span{display:inline-flex;align-items:center;min-height:2.7em;padding:0 1.1em;border-radius:99px;box-shadow:inset 0 0 0 2px var(--ink);font-weight:700;transition:.2s}.cp span::before{content:"✓";width:0;overflow:hidden;transition:.2s}.cp :checked+span{background:var(--a);color:#fff;box-shadow:none}.cp :checked+span::before{width:1.2em}.cp :focus-visible+span{outline:3px solid var(--ink);outline-offset:2px}`, `<div class="cp">${["책", "음악", "산책", "요리", "그림"].map((t, n) => `<label><input type="checkbox"${n === 0 || n === 2 ? " checked" : ""}><span>${t}</span></label>`).join("")}</div>`),
  b("range", "값이 따라다니는 막대", "예산, 크기", "막대를 움직이면 손잡이 위에 지금 값이 말풍선으로 따라다니게 해 줘.", `.rg{position:relative;width:min(100%,290px);padding-top:3em}.rg input{appearance:none;width:100%;height:10px;border-radius:9px;margin:0;background:linear-gradient(var(--a) 0 0) no-repeat 0/var(--v,50%) 100%,color-mix(in srgb,var(--ink) 18%,transparent);cursor:pointer}.rg input::-webkit-slider-thumb{appearance:none;width:30px;height:30px;border-radius:50%;background:var(--bg);border:6px solid var(--a)}.rg input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--bg);border:6px solid var(--a)}.rg output{position:absolute;top:0;left:calc(15px + (100% - 30px)*var(--p,.5));transform:translateX(-50%);background:var(--ink);color:var(--bg);font-weight:700;border-radius:9px;padding:.25em .7em;white-space:nowrap}`, `<div class="rg"><output>5만 원</output><input type="range" min="0" max="10" value="5" aria-label="예산"></div>`, root => {
    root.querySelectorAll(".rg").forEach(w => {
      const i = w.querySelector("input"), o = w.querySelector("output");
      const draw = () => {
        const p = (i.value - i.min) / (i.max - i.min);
        w.style.setProperty("--p", p);
        i.style.setProperty("--v", p * 100 + "%");
        o.textContent = i.value + "만 원";
      };
      i.addEventListener("input", draw);
      draw();
    });
  })
]},
{ n: "입력칸", d: "무엇을 어떻게 적어야 하는지 움직임으로 알려 줍니다.", ...PAL.pink, items: [
  i("float", "이름표 올라가기", "가입, 신청 양식", "칸을 누르면 안에 있던 이름표가 작아지며 위로 올라가게 해 줘.", `.fl{position:relative;width:min(100%,300px)}.fl input{font:inherit;font-size:max(16px,1em);width:100%;border:2px solid var(--ink);border-radius:12px;background:none;color:inherit;padding:1.5em .9em .5em;outline:0}.fl input:focus{border-color:var(--a)}.fl label{position:absolute;left:1em;top:1.1em;font-weight:700;transform-origin:0 0;transition:transform .2s;pointer-events:none}.fl input:focus+label,.fl input:not(:placeholder-shown)+label{transform:translateY(-.72em) scale(.78)}`, `<div class="fl"><input id="nm" placeholder=" " autocomplete="off"><label for="nm">이름</label></div>`),
  i("line", "밑줄 번지기", "간결한 양식", "칸을 누르면 아래 선의 색이 가운데에서 양쪽으로 번지게 해 줘.", `.ul input{border:0;border-radius:0;padding:.5em .1em;background:linear-gradient(var(--a) 0 0) no-repeat 50% 100%/0 3px,linear-gradient(var(--ink) 0 0) no-repeat 0 100%/100% 2px;transition:background-size .3s}.ul input:focus{background-size:100% 3px,100% 2px}`, `<label class="fd ul">어디로 보낼까요?<input placeholder="받을 곳"></label>`),
  i("shake", "틀리면 흔들리기", "오류 알림", "잘못 적고 제출하면 칸이 좌우로 흔들리고 아래에 고치는 방법이 나오게 해 줘.", `.fd small{font-weight:700;color:#a3160b;min-height:1.5em}.fd.bad input{border-color:#c4210f;animation:sk .4s}@keyframes sk{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}.fd button{font:inherit;font-weight:700;border:0;border-radius:99px;min-height:3em;background:var(--ink);color:var(--bg);cursor:pointer}`, `<form class="fd" novalidate><label for="em">이메일</label><input id="em" type="email" value="abc@" aria-describedby="er"><small id="er" aria-live="polite"></small><button>보내기</button></form>`, root => {
    root.querySelectorAll("form.fd").forEach(f => {
      const i = f.querySelector("input"), m = f.querySelector("small");
      f.addEventListener("submit", e => {
        e.preventDefault();
        const ok = /^\S+@\S+\.\S+$/.test(i.value);
        f.classList.remove("bad"); void f.offsetWidth; f.classList.toggle("bad", !ok);
        i.setAttribute("aria-invalid", !ok);
        m.textContent = ok ? "보냈습니다" : "@ 뒤에 주소를 끝까지 적어 주세요";
        if (!ok) i.focus();
      });
    });
  }),
  i("valid", "맞으면 체크 뜨기", "바로 확인", "올바르게 적는 순간 칸 오른쪽에 체크가 톡 나타나게 해 줘.", `.vd{position:relative}.vd svg{position:absolute;right:12px;bottom:11px;width:24px;height:24px;border-radius:50%;background:#1c6335;fill:none;stroke:#fff;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;padding:3px;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.8,.5,1)}.vd input:valid{border-color:#1c6335}.vd input:valid+svg{transform:none}`, `<label class="fd vd">별명 (두 글자 이상)<input required minlength="2" pattern=".{2,}">${OK}</label>`),
  i("pass", "비밀번호 보기와 세기", "가입", "비밀번호를 적으면 안전한 정도를 막대로 보여 주고, 눌러서 글자를 볼 수 있게 해 줘.", `.pw div{position:relative}.pw button{position:absolute;right:4px;top:50%;transform:translateY(-50%);border:0;background:none;color:inherit;font-family:inherit;font-weight:700;font-size:.9em;min-height:44px;padding:0 .8em;cursor:pointer}.pw input{padding-right:4.5em}.pw i{display:block;height:8px;border-radius:9px;background:linear-gradient(var(--c,#c4210f) 0 0) no-repeat 0/var(--v,0%) 100%,color-mix(in srgb,var(--ink) 15%,transparent);transition:background-size .3s}`, `<div class="fd pw"><label for="pw">비밀번호</label><div><input id="pw" type="password" autocomplete="new-password"><button type="button">보기</button></div><i></i><span aria-live="polite">8자 이상 적어 주세요</span></div>`, root => {
    root.querySelectorAll(".pw").forEach(w => {
      const i = w.querySelector("input"), b = w.querySelector("button"), bar = w.querySelector("i"), t = w.querySelector("span");
      b.addEventListener("click", () => { const see = i.type === "password"; i.type = see ? "text" : "password"; b.textContent = see ? "숨기기" : "보기"; });
      i.addEventListener("input", () => {
        const v = i.value, n = v.length < 8 ? (v ? 1 : 0) : 1 + [/[a-zA-Z가-힣]/, /\d/, /[^\w가-힣]/].filter(r => r.test(v)).length - (v.length < 12 && 1) + 1;
        const s = Math.min(4, n);
        bar.style.setProperty("--v", s * 25 + "%");
        bar.style.setProperty("--c", ["", "#c4210f", "#b35c00", "#1f3bff", "#1c6335"][s]);
        t.textContent = ["8자 이상 적어 주세요", "아직 짧습니다", "보통입니다", "좋습니다", "아주 안전합니다"][s];
      });
    });
  }),
  i("find", "늘어나는 검색칸", "상단 메뉴", "돋보기를 누르면 검색칸이 옆으로 늘어나게 해 줘.", `.sc{display:flex;align-items:center;background:var(--ink);color:var(--bg);border-radius:99px;width:54px;height:54px;overflow:hidden;transition:width .35s cubic-bezier(.4,0,.2,1)}.sc:focus-within{width:min(100%,290px)}.sc label{flex:0 0 54px;height:54px;display:grid;place-items:center;cursor:pointer}.sc input{flex:1;min-width:0;border:0;background:none;color:inherit;font:inherit;font-size:16px;outline:0;padding:0 1em 0 0}.sc input::placeholder{color:inherit;opacity:.7}${SV}`, `<div class="sc"><label for="sc" aria-label="검색"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/></svg></label><input id="sc" type="search" placeholder="무엇을 찾으세요?"></div>`),
  i("limit", "남은 글자 수", "소개, 후기", "적은 글자 수를 동그란 고리로 보여 주고 거의 차면 색이 바뀌게 해 줘.", `.lm{position:relative}.lm textarea{height:6.5em;resize:none}.lm svg{width:30px;height:30px;transform:rotate(-90deg);fill:none;stroke-width:4}.lm circle{stroke:color-mix(in srgb,var(--ink) 18%,transparent)}.lm .r{stroke:var(--c,var(--b));stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--p,0));transition:.2s}.lm p{margin:0;display:flex;gap:.5em;align-items:center;justify-content:flex-end}`, `<div class="fd lm"><label for="tx">한 줄 소개</label><textarea id="tx" maxlength="60">조용한 바닷가 마을에 삽니다.</textarea><p><span aria-live="polite"></span><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12"/><circle class="r" cx="15" cy="15" r="12" pathLength="1"/></svg></p></div>`, root => {
    root.querySelectorAll(".lm").forEach(w => {
      const t = w.querySelector("textarea"), s = w.querySelector("span"), r = w.querySelector(".r");
      const draw = () => {
        const left = t.maxLength - t.value.length;
        s.textContent = left + "자 남음";
        r.style.setProperty("--p", t.value.length / t.maxLength);
        r.style.setProperty("--c", left <= 10 ? "#c4210f" : "");
      };
      t.addEventListener("input", draw);
      draw();
    });
  }),
  i("grow", "글 따라 커지는 칸", "댓글, 대화", "글을 적는 만큼 칸의 높이가 저절로 늘어나게 해 줘.", `.gw textarea{resize:none;overflow:hidden;min-height:3em;max-height:12em;field-sizing:content}`, `<label class="fd gw">댓글<textarea rows="1" placeholder="줄을 바꿔 길게 적어 보세요"></textarea></label>`, root => {
    root.querySelectorAll(".gw textarea").forEach(t => {
      const fit = () => { t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight + 4, 190) + "px"; };
      t.addEventListener("input", fit);
      fit();
    });
  }),
  i("code", "인증번호 칸", "문자 확인", "인증번호 여섯 칸을 만들고 한 글자 적으면 다음 칸으로 넘어가게, 붙여 넣으면 한 번에 채워지게 해 줘.", `.ot{border:0;margin:0;padding:0;min-width:0;display:flex;gap:7px;width:min(100%,300px)}.ot input{flex:1 1 0;min-width:0;max-width:44px;height:54px;text-align:center;font-family:inherit;font-weight:900;font-size:22px;line-height:1;border:2px solid var(--ink);border-radius:11px;background:none;color:inherit;padding:0;outline:0;transition:.15s}.ot input:focus{border-color:var(--a);transform:translateY(-4px)}.ot input:not(:placeholder-shown){background:var(--ink);color:var(--bg)}`, `<fieldset class="ot" aria-label="인증번호 여섯 자리">${[1, 2, 3, 4, 5, 6].map(n => `<input inputmode="numeric" maxlength="1" placeholder=" " aria-label="${n}번째"${n === 1 ? ' autocomplete="one-time-code"' : ""}>`).join("")}</fieldset>`, root => {
    root.querySelectorAll(".ot").forEach(f => {
      const all = [...f.querySelectorAll("input")];
      all.forEach((i, n) => {
        i.addEventListener("input", () => { i.value = i.value.replace(/\D/g, ""); if (i.value && all[n + 1]) all[n + 1].focus(); });
        i.addEventListener("keydown", e => { if (e.key === "Backspace" && !i.value && all[n - 1]) all[n - 1].focus(); });
        i.addEventListener("paste", e => {
          e.preventDefault();
          const d = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, all.length - n);
          [...d].forEach((c, k) => { all[n + k].value = c; });
          all[Math.min(n + d.length, all.length - 1)].focus();
        });
      });
    });
  }),
  i("tags", "꼬리표 적기", "주제어, 받는 사람", "낱말을 적고 엔터를 치면 꼬리표로 바뀌고, ×로 지울 수 있게 해 줘.", `.tg{display:flex;flex-wrap:wrap;gap:6px;width:min(100%,300px);border:2px solid var(--ink);border-radius:14px;padding:8px;cursor:text}.tg span{display:inline-flex;align-items:center;background:var(--ink);color:var(--bg);border-radius:99px;padding-left:.8em;font-weight:700;animation:tg .25s}.tg button{border:0;background:none;color:inherit;font:inherit;width:34px;height:34px;cursor:pointer}.tg input{flex:1;min-width:6em;border:0;background:none;color:inherit;font:inherit;font-size:16px;outline:0;padding:4px}@keyframes tg{from{transform:scale(.5);opacity:0}}`, `<div class="tg"><input aria-label="꼬리표" placeholder="적고 엔터"></div>`, root => {
    root.querySelectorAll(".tg").forEach(w => {
      const i = w.querySelector("input");
      const add = t => {
        const s = document.createElement("span"), x = document.createElement("button");
        s.textContent = t; x.type = "button"; x.textContent = "×"; x.setAttribute("aria-label", t + " 지우기");
        x.addEventListener("click", () => s.remove());
        s.append(x); i.before(s);
      };
      ["바다", "산책"].forEach(add);
      i.addEventListener("keydown", e => {
        if (e.isComposing) return; // 한글을 조합하는 중에는 기다립니다
        if (e.key === "Enter" && i.value.trim()) { e.preventDefault(); add(i.value.trim()); i.value = ""; }
        if (e.key === "Backspace" && !i.value) i.previousElementSibling?.remove();
      });
      w.addEventListener("click", e => { if (e.target === w) i.focus(); });
    });
  }),
  i("drop", "파일 끌어다 놓기", "사진, 문서 올리기", "파일을 끌어 오면 칸이 커지며 색이 바뀌고, 놓으면 파일 이름이 나오게 해 줘.", `.dz{display:grid;place-items:center;gap:.4em;text-align:center;width:min(100%,300px);min-height:9em;padding:1em;border:3px dashed var(--ink);border-radius:18px;font-weight:700;cursor:pointer;transition:.2s}.dz input{position:absolute;opacity:0;width:1px;height:1px}.dz.over{border-color:var(--a);background:color-mix(in srgb,var(--a) 22%,transparent);transform:scale(1.04)}.dz:has(:focus-visible){outline:3px solid var(--ink);outline-offset:3px}.dz svg{width:2.4em;height:2.4em;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.dz.over svg{animation:dz .6s infinite alternate}@keyframes dz{to{transform:translateY(-6px)}}`, `<label class="dz"><input type="file" multiple><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/></svg><span>여기에 놓거나 눌러서 고르세요</span></label>`, root => {
    root.querySelectorAll(".dz").forEach(z => {
      const i = z.querySelector("input"), t = z.querySelector("span");
      const show = files => { if (files.length) t.textContent = files.length > 1 ? `${files[0].name} 외 ${files.length - 1}개` : files[0].name; };
      i.addEventListener("change", () => show(i.files));
      for (const n of ["dragenter", "dragover"]) z.addEventListener(n, e => { e.preventDefault(); z.classList.add("over"); });
      for (const n of ["dragleave", "drop"]) z.addEventListener(n, e => { e.preventDefault(); z.classList.remove("over"); });
      z.addEventListener("drop", e => show(e.dataTransfer.files));
    });
  })
]}],
tips: [["0.1~0.3초면 충분합니다", "단추 반응이 느리면 눌리지 않은 것처럼 느껴집니다. 화려한 움직임은 한 화면에 한 곳만 두세요."], ["마우스가 없어도 알아보게", "휴대폰에는 마우스를 올리는 동작이 없습니다. 올려야만 보이는 글이나 단추는 만들지 마세요."], ["손가락 크기는 44px", "단추와 체크 칸은 가로세로 44px 이상이면 잘 눌립니다."], ["색만 바꾸지 않기", "오류나 완료는 색과 함께 글자나 기호로도 알려 주세요."]]
});
}
