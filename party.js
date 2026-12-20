/* 축하·알림 */
{
const B = `.bt{border:0;border-radius:99px;min-height:3.2em;padding:0 1.6em;background:var(--ink);color:var(--bg);font-family:inherit;font-weight:700;font-size:1em;cursor:pointer}.bt:focus-visible{outline:3px solid var(--a);outline-offset:3px}`;
const ST = `.pt{position:relative;display:grid;place-items:center;gap:1em;min-height:210px;width:100%;text-align:center;overflow:hidden}`;
const p = (id, n, u, pr, css, h, j) => ({ id, n, u, p: pr, h, c: B + ST + css, j });
const CK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L20 7"/></svg>`;
/* 작은 칸에서는 2.6초마다 저절로 눌러 보여 줍니다 */
const btn = (id, n, u, pr, css, label, j, extra = "") => p(id, n, u, pr, css, `<div class="pt">${extra}<button class="bt" data-go>${label}</button></div>`, j);

Catalog.add("party", { group: "축하·알림", zoom: .9, hint: "단추를 눌러 보세요", auto: true,
fams: [
{ n: "축하하기", d: "신청 완료, 목표 달성처럼 기쁜 순간에 씁니다.", ...PAL.white, items: [
  btn("pop", "색종이 터지기", "신청 완료, 합격", "단추를 누르면 그 자리에서 색종이가 위로 터졌다가 떨어지게 해 줘.", `.pt canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}`, "축하하기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
      const box = b.parentNode, c = document.createElement("canvas"), x = c.getContext("2d"), r = box.getBoundingClientRect(), q = b.getBoundingClientRect();
      const s = box.clientWidth / r.width; // 확대·축소된 화면에서도 자리를 맞춥니다
      c.width = box.clientWidth; c.height = box.clientHeight; box.append(c);
      const bits = Array.from({ length: 90 }, (_, i) => ({ x: (q.left + q.width / 2 - r.left) * s, y: (q.top - r.top) * s, a: (Math.random() - .5) * 11, b: -Math.random() * 11 - 3, r: Math.random() * 6, v: (Math.random() - .5) * .4, w: 5 + Math.random() * 6, c: ["#ff4b2b", "#1f3bff", "#ffd84d", "#ff8fab", "#12b886"][i % 5] }));
      const t0 = performance.now();
      (function go(now) {
        x.clearRect(0, 0, c.width, c.height);
        for (const o of bits) {
          o.b += .32; o.a *= .985; o.x += o.a; o.y += o.b; o.r += o.v;
          x.save(); x.translate(o.x, o.y); x.rotate(o.r); x.scale(1, Math.cos(o.r * 2)); x.fillStyle = o.c; x.fillRect(-o.w / 2, -o.w / 3, o.w, o.w / 1.5); x.restore();
        }
        if (now - t0 < 2400 && c.isConnected) requestAnimationFrame(go); else c.remove();
      })(t0);
    }));
  }),
  btn("rain", "색종이 내리기", "행사 첫 화면", "화면 위에서 색종이가 살랑살랑 내려오게 해 줘.", `.pt i{position:absolute;top:-16px;width:9px;height:14px;pointer-events:none}`, "축하합니다", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
      const box = b.parentNode;
      for (let n = 0; n < 44; n++) {
        const i = document.createElement("i"), x = (Math.random() - .5) * 90;
        i.style.cssText = `left:${Math.random() * 100}%;background:${["#ff4b2b", "#1f3bff", "#ffd84d", "#ff8fab", "#12b886"][n % 5]}`;
        box.append(i);
        i.animate([{ transform: "none" }, { transform: `translate(${x}px,${box.clientHeight * .5}px) rotate(260deg) rotateY(400deg)` }, { transform: `translate(${-x * .4}px,${box.clientHeight + 40}px) rotate(560deg) rotateY(900deg)` }], { duration: 2000 + Math.random() * 1400, delay: Math.random() * 700, fill: "backwards" }).onfinish = () => i.remove();
      }
    }));
  }),
  btn("fire", "불꽃놀이", "새해, 기념일", "누르면 밤하늘에 불꽃 세 발이 차례로 터지게 해 줘.", `.pt{background:#0b1026;color:#fff;border-radius:16px}.pt .bt{background:#ffd84d;color:#14120f}.pt i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;pointer-events:none}`, "불꽃 쏘기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
      const box = b.parentNode;
      [[24, 34], [74, 26], [50, 60]].forEach(([x, y], k) => setTimeout(() => {
        for (let n = 0; n < 34; n++) {
          const i = document.createElement("i"), a = n / 34 * 2 * Math.PI, d = (n % 2 ? 46 : 78) + Math.random() * 10;
          i.style.cssText = `left:${x}%;top:${y}%;background:${["#ffd84d", "#ff8fab", "#8fd0ff"][k]}`;
          box.append(i);
          i.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`, opacity: 1, offset: .55 }, { transform: `translate(${Math.cos(a) * d * 1.1}px,${Math.sin(a) * d + 34}px) scale(.2)`, opacity: 0 }], { duration: 1300, easing: "cubic-bezier(.1,.7,.3,1)" }).onfinish = () => i.remove();
        }
      }, k * 320));
    }));
  }),
  btn("heart", "하트 떠오르기", "좋아요, 응원", "누를 때마다 하트가 좌우로 흔들리며 위로 떠오르게 해 줘.", `.pt{align-content:end;padding-bottom:1em}.pt svg{position:absolute;bottom:3.6em;left:50%;margin-left:-16px;width:32px;height:32px;pointer-events:none}`, "응원하기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
      for (let n = 0; n < 7; n++) setTimeout(() => {
        const t = document.createElement("template"), x = (Math.random() - .5) * 120;
        t.innerHTML = `<svg viewBox="0 0 24 24"><path fill="${["#ff4b2b", "#ff8fab", "#b4123f"][n % 3]}" d="M12 21S3 15 3 8.6A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.6C21 15 12 21 12 21z"/></svg>`;
        const s = t.content.firstChild;
        b.parentNode.append(s);
        s.animate([{ transform: "scale(.3)", opacity: 0 }, { transform: `translate(${x * .6}px,-50px) scale(1.1)`, opacity: 1, offset: .3 }, { transform: `translate(${-x * .3}px,-110px)`, opacity: 1, offset: .65 }, { transform: `translate(${x}px,-180px) scale(.7)`, opacity: 0 }], { duration: 1900 }).onfinish = () => s.remove();
      }, n * 110);
    }));
  }),
  btn("check", "완료 표시 그려지기", "결제, 제출 완료", "동그라미가 그려지고 이어서 체크가 그려지는 완료 표시를 만들어 줘.", `.ok{width:104px;height:104px;fill:none;stroke:#1c6335;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.ok *{stroke-dasharray:1;stroke-dashoffset:1}.on .ok circle{animation:dr .6s ease-out forwards}.on .ok path{animation:dr .35s .5s ease-out forwards}.on .ok{animation:bp .4s .75s}@keyframes dr{to{stroke-dashoffset:0}}@keyframes bp{50%{transform:scale(1.12)}}@media (prefers-reduced-motion:reduce){.ok *{stroke-dashoffset:0}}`, "제출하기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => { const x = b.parentNode; x.classList.remove("on"); void x.offsetWidth; x.classList.add("on"); }));
  }, `<svg class="ok" viewBox="0 0 80 80" role="img" aria-label="완료"><circle cx="40" cy="40" r="35" pathLength="1"/><path d="M24 42l11 11 22-24" pathLength="1"/></svg>`),
  btn("stamp", "도장 쾅 찍기", "칭찬, 확인", "‘참 잘했어요’ 도장이 크게 내려와 쾅 찍히고 종이가 살짝 흔들리게 해 줘.", `.sp{width:170px;height:118px;background:#fff;color:#14120f;border-radius:10px;box-shadow:0 4px 16px #0003;display:grid;place-items:center;position:relative}.sp::before{content:"";position:absolute;inset:18px 18px auto;height:44px;background:repeating-linear-gradient(#ddd 0 6px,transparent 6px 16px)}.sp b{width:92px;height:92px;border:5px double #d0021b;border-radius:50%;color:#d0021b;display:grid;place-items:center;font-size:17px;line-height:1.25;transform:rotate(-14deg)}.on .sp b{animation:st .45s cubic-bezier(.5,0,.9,.6)}.on .sp{animation:qk .3s .42s}@keyframes st{from{transform:rotate(10deg) scale(3);opacity:0}}@keyframes qk{25%{transform:translateY(5px) rotate(1deg)}60%{transform:translateY(-2px) rotate(-1deg)}}`, "도장 찍기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => { const x = b.parentNode; x.classList.remove("on"); void x.offsetWidth; x.classList.add("on"); }));
  }, `<div class="sp"><b>참 잘<br>했어요</b></div>`),
  btn("medal", "메달 받기", "배지, 등급", "메달이 줄에 매달려 흔들리며 내려오고 빛이 스치게 해 줘.", `.md{width:110px;height:140px;transform-origin:50% 0;overflow:visible}.md .sh{animation:sh 2.6s infinite}@keyframes sh{0%,55%{transform:translateX(-90px)}85%,100%{transform:translateX(90px)}}.on .md{animation:mg 1.6s ease-out}@keyframes mg{0%{transform:translateY(-160px) rotate(0)}25%{transform:none}40%{transform:rotate(16deg)}58%{transform:rotate(-11deg)}76%{transform:rotate(6deg)}90%{transform:rotate(-2deg)}}`, "메달 받기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => { const x = b.parentNode; x.classList.remove("on"); void x.offsetWidth; x.classList.add("on"); }));
  }, `<svg class="md" viewBox="0 0 110 140" role="img" aria-label="메달"><path d="M30 0H52L66 62H48zM80 0H58L44 62H62z" fill="#1f3bff"/><clipPath id="mc"><circle cx="55" cy="96" r="40"/></clipPath><circle cx="55" cy="96" r="40" fill="#ffd84d"/><circle cx="55" cy="96" r="31" fill="none" stroke="#b8860b" stroke-width="3"/><path d="M55 74l6.8 13.8 15.2 2.2-11 10.7 2.6 15.200L55 108.700l-13.6 7.2 2.6-15.2-11-10.7 15.2-2.200z" fill="#b8860b"/><g clip-path="url(#mc)"><path class="sh" d="M40 50H58L70 145H52z" fill="#fff" opacity=".65"/></g></svg>`),
  btn("goal", "목표 채우기", "모금, 독서량", "목표 막대가 끝까지 차오르면 색이 바뀌고 별이 튀게 해 줘.", `.gl{width:min(100%,260px);display:grid;gap:.5em;font-weight:700;text-align:left}.gl div{height:22px;border-radius:99px;background:color-mix(in srgb,var(--ink) 14%,transparent);overflow:hidden}.gl b{display:block;height:100%;width:100%;border-radius:99px;background:var(--a)}.on .gl b{animation:gl 1.2s cubic-bezier(.4,0,.2,1)}@keyframes gl{from{width:20%;background:#1f3bff}80%{background:#1f3bff}}.gl span{display:inline-block}.on .gl span{animation:gb .5s 1.15s}@keyframes gb{40%{transform:scale(1.3) rotate(-6deg)}}`, "한 권 더 읽기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => { const x = b.parentNode; x.classList.remove("on"); void x.offsetWidth; x.classList.add("on"); }));
  }, `<div class="gl"><p style="margin:0">올해 읽은 책 <span>12 / 12권</span></p><div><b></b></div></div>`)
]},
{ n: "알려 주기", d: "하던 일을 막지 않고 소식을 전합니다.", ...PAL.sky, items: [
  btn("toast", "아래에서 뜨는 알림", "저장, 복사 완료", "누르면 화면 아래에서 ‘저장했습니다’ 알림이 올라왔다가 3초 뒤 내려가게 해 줘.", `.ts{position:absolute;bottom:14px;left:50%;background:var(--ink);color:var(--bg);font-weight:700;border-radius:99px;padding:.8em 1.4em;white-space:nowrap;transform:translate(-50%,200%);transition:transform .35s cubic-bezier(.2,.9,.3,1.1)}.ts.on{transform:translate(-50%,0)}`, "저장하기", root => {
    root.querySelectorAll("[data-go]").forEach(b => {
      const t = b.parentNode.querySelector(".ts");
      let id;
      b.addEventListener("click", () => { t.textContent = "저장했습니다"; t.classList.add("on"); clearTimeout(id); id = setTimeout(() => t.classList.remove("on"), 3000); });
    });
  }, `<div class="ts" role="status"></div>`),
  btn("undo", "되돌리기가 있는 알림", "삭제, 이동", "삭제하면 ‘되돌리기’ 단추가 있는 알림이 뜨고 남은 시간이 줄어드는 막대로 보이게 해 줘.", `.un{position:absolute;bottom:14px;left:14px;right:14px;max-width:320px;margin:auto;background:var(--ink);color:var(--bg);font-weight:700;border-radius:14px;padding:.5em .5em .5em 1.1em;display:flex;align-items:center;justify-content:space-between;overflow:hidden;transform:translateY(200%);visibility:hidden;transition:.3s}.un.on{transform:none;visibility:visible}.un button{border:0;background:none;color:#ffd84d;font-family:inherit;font-weight:700;font-size:1em;min-height:44px;padding:0 .8em;cursor:pointer}.un i{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#ffd84d;transform-origin:0 50%}.un.on i{animation:tm 5s linear forwards}@keyframes tm{to{transform:scaleX(0)}}`, "글 지우기", root => {
    root.querySelectorAll("[data-go]").forEach(b => {
      const u = b.parentNode.querySelector(".un");
      let id;
      const close = () => { clearTimeout(id); u.classList.remove("on"); };
      b.addEventListener("click", () => { u.classList.remove("on"); void u.offsetWidth; u.classList.add("on"); clearTimeout(id); id = setTimeout(close, 5000); });
      u.querySelector("button").addEventListener("click", close); // 여기에서 지운 것을 되살리세요
    });
  }, `<div class="un" role="status"><span>글을 지웠습니다</span><button>되돌리기</button><i></i></div>`),
  btn("stack", "쌓이는 알림", "여러 소식", "알림이 오른쪽 위에 차곡차곡 쌓이고 오래된 것은 뒤로 작아지게 해 줘.", `.pt{align-items:end}.sk{position:absolute;inset:12px 0 auto;height:120px}.sk p{position:absolute;inset:0 0 auto;margin:auto;width:min(92%,270px);background:#fff;color:#14120f;font-weight:700;border-radius:14px;padding:.9em 1.1em;text-align:left;box-shadow:0 6px 18px #0003;transition:.35s cubic-bezier(.2,.8,.2,1);transform:translateY(calc(var(--n)*11px)) scale(calc(1 - var(--n)*.05));z-index:calc(9 - var(--n));opacity:calc(1.4 - var(--n)*.45)}@starting-style{.sk p{transform:translateY(-70px);opacity:0}}`, "소식 받기", root => {
    root.querySelectorAll("[data-go]").forEach(b => {
      const box = b.parentNode.querySelector(".sk"), say = ["새 댓글이 달렸습니다", "내일 모임이 있습니다", "사진 세 장이 올라왔습니다", "예약이 확정되었습니다"];
      let k = 0;
      b.addEventListener("click", () => {
        const p = document.createElement("p");
        p.textContent = say[k++ % say.length];
        box.prepend(p);
        [...box.children].forEach((x, n) => { x.style.setProperty("--n", n); if (n > 2) x.remove(); });
      });
    });
  }, `<div class="sk" role="log" aria-live="polite"></div>`),
  btn("pill", "늘어나는 알약 알림", "전화, 재생 중", "화면 위 작은 알약이 옆과 아래로 부드럽게 늘어나며 내용을 보여 줬다가 줄어들게 해 줘.", `.pt{align-items:end}.pl{position:absolute;top:14px;left:50%;transform:translateX(-50%);width:96px;height:30px;border-radius:24px;background:#14120f;color:#fff;overflow:hidden;transition:.5s cubic-bezier(.3,1.3,.5,1)}.pl div{position:absolute;inset:0;width:250px;padding:0 1.1em;display:flex;align-items:center;gap:.8em;font-weight:700;opacity:0;transition:opacity .2s;text-align:left;line-height:1.35}.pl.on{width:250px;height:72px;border-radius:36px}.pl.on div{opacity:1;transition-delay:.2s}.pl svg{width:38px;height:38px;flex:none;border-radius:50%;background:#12b886;fill:none;stroke:#fff;stroke-width:3;padding:8px;stroke-linecap:round;stroke-linejoin:round}`, "알림 보기", root => {
    root.querySelectorAll("[data-go]").forEach(b => {
      const p = b.parentNode.querySelector(".pl");
      let id;
      b.addEventListener("click", () => { p.classList.add("on"); clearTimeout(id); id = setTimeout(() => p.classList.remove("on"), 2200); });
    });
  }, `<div class="pl" role="status"><div>${CK}<span>예약이 확정되었습니다<br>토요일 세 시</span></div></div>`),
  btn("banner", "위에서 내려오는 띠", "공지, 점검 안내", "페이지 맨 위에서 공지 띠가 내려오고 닫기를 누르면 접히게 해 줘.", `.bn{position:absolute;inset:0 0 auto;display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s;background:var(--a);color:#fff;text-align:left}.bn>div{overflow:hidden;display:flex;align-items:center;justify-content:space-between;font-weight:700}.bn span{padding:.8em 1em}.bn button{border:0;background:none;color:inherit;font-size:1.4em;width:48px;height:48px;cursor:pointer;flex:none}.bn.on{grid-template-rows:1fr}`, "공지 띄우기", root => {
    root.querySelectorAll("[data-go]").forEach(b => {
      const n = b.parentNode.querySelector(".bn");
      b.addEventListener("click", () => n.classList.add("on"));
      n.querySelector("button").addEventListener("click", () => n.classList.remove("on"));
    });
  }, `<div class="bn" role="status"><div><span>오늘 밤 열한 시부터 점검합니다</span><button aria-label="닫기">×</button></div></div>`),
  btn("badge", "숫자 배지 튀기", "장바구니, 알림 수", "하나 담을 때마다 숫자 배지가 통 튀며 올라가게 해 줘.", `.bg{position:relative;width:92px;height:92px}.bg svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}.bg b{position:absolute;right:0;top:2px;min-width:34px;height:34px;border-radius:99px;background:var(--b);color:#fff;display:grid;place-items:center;padding:0 8px;font-size:17px;font-variant-numeric:tabular-nums}`, "하나 담기", root => {
    root.querySelectorAll("[data-go]").forEach(b => {
      const n = b.parentNode.querySelector(".bg b"), bag = b.parentNode.querySelector(".bg svg");
      b.addEventListener("click", () => {
        n.textContent = +n.textContent + 1;
        n.animate([{ transform: "scale(.4)" }, { transform: "scale(1.45)" }, { transform: "scale(1)" }], { duration: 380 });
        bag.animate([{ transform: "none" }, { transform: "rotate(-7deg)" }, { transform: "rotate(6deg)" }, { transform: "none" }], { duration: 380 });
      });
    });
  }, `<div class="bg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1.5 13h-13zM8 8a4 4 0 0 1 8 0"/></svg><b aria-live="polite">2</b></div>`),
  p("ping", "퍼지는 점", "접속 중, 새 소식", "작은 점 둘레로 고리가 계속 퍼져 나가 새 소식이 있음을 알리게 해 줘.", `.pg{display:inline-flex;align-items:center;gap:.9em;font-weight:700;font-size:1.2em}.pg i{width:16px;height:16px;border-radius:50%;background:var(--b);position:relative}.pg i::before,.pg i::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--b);animation:pg 1.8s ease-out infinite}.pg i::after{animation-delay:.9s}@keyframes pg{from{opacity:.6}to{transform:scale(3.4);opacity:0}}`, `<span class="pg"><i></i>지금 열려 있습니다</span>`),
  btn("ring", "종 울리기", "새 알림", "새 알림이 오면 종이 좌우로 흔들리고 빨간 점이 나타나게 해 줘.", `.rn{position:relative;width:88px;height:88px}.rn svg{width:100%;height:100%;fill:currentColor;transform-origin:50% 10%}.rn b{position:absolute;right:14px;top:10px;width:22px;height:22px;border-radius:50%;background:var(--b);border:4px solid var(--bg);transform:scale(0);transition:transform .3s .3s cubic-bezier(.3,1.8,.5,1)}.on .rn b{transform:none}.on .rn svg{animation:rn 1s}@keyframes rn{10%{transform:rotate(20deg)}25%{transform:rotate(-18deg)}40%{transform:rotate(14deg)}55%{transform:rotate(-10deg)}70%{transform:rotate(6deg)}85%{transform:rotate(-3deg)}}`, "알림 보내기", root => {
    root.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => { const x = b.parentNode; x.classList.remove("on"); void x.offsetWidth; x.classList.add("on"); }));
  }, `<div class="rn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7v5l2 3H3l2-3V9a7 7 0 0 1 7-7zM9 19h6a3 3 0 0 1-6 0z"/></svg><b></b></div>`)
]}],
tips: [["축하는 아껴서", "저장할 때마다 색종이가 터지면 금방 지칩니다. 처음 해냈거나 큰 일을 마쳤을 때만 쓰세요."], ["읽을 시간 주기", "알림은 3초 이상 보여 주고, 되돌리기가 있으면 5초 이상 두세요."], ["중요한 일은 알림으로만 끝내지 않기", "잠깐 떴다 사라지는 알림은 놓치기 쉽습니다. 결제나 신청 결과는 화면에 남겨 두세요."], ["화면 읽기 프로그램에도 들리게", "role=\"status\"를 넣어 두어 알림 글이 소리로도 전달됩니다."].map(s => s.replace(/"/g, "&quot;"))]
});
}
