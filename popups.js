/* 팝업·메뉴 */
{
const B = `.bt{border:0;border-radius:99px;min-height:48px;padding:0 1.5em;background:var(--ink);color:var(--bg);font-family:inherit;font-weight:700;font-size:1em;cursor:pointer}.bt.q{background:color-mix(in srgb,var(--ink) 12%,transparent);color:inherit}button:focus-visible,a:focus-visible{outline:3px solid var(--a);outline-offset:3px}`;
const D = `dialog{border:0;padding:0;background:var(--bg);color:var(--ink);overscroll-behavior:contain}dialog h2{margin:0;font-size:1.5em;line-height:1.3}dialog p{margin:.5em 0 1.4em;line-height:1.6}dialog::backdrop{background:#0009;opacity:0;transition:opacity .25s,display .25s allow-discrete,overlay .25s allow-discrete}dialog[open]::backdrop{opacity:1}@starting-style{dialog[open]::backdrop{opacity:0}}.row{display:flex;gap:.6em;flex-wrap:wrap}`;
const dlg = root => {
  const d = root.querySelector("dialog");
  root.querySelector("[data-open]").addEventListener("click", () => d.showModal());
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) d.close(); }); // 바깥을 눌러도 닫힙니다
};
/* 작은 칸 그림: 흐린 화면 위에 강조색으로 자리만 표시 */
/* 창이 열리고 닫히는 모습을 작은 화면으로 되풀이해 보여 줍니다 */
const MK = { modal: ["scale(.85) translateY(14px)", "inset:24% 17%;border-radius:12px", 1, 2, 1], sheet: ["translateY(104%)", "inset:44% 0 0;border-radius:16px 16px 0 0", 1, 3, 1], drawer: ["translateX(104%)", "inset:0 0 0 48%", 1, 4, 0], full: ["none", "inset:0;--clip:1", 0, 3, 0], danger: ["scale(.8)", "inset:22% 15%;border-radius:12px", 1, 2, 2], drop: ["scale(.86) translateY(-8px)", "left:14px;top:62px;width:118px;bottom:26px;border-radius:12px;transform-origin:10% 0", 0, 3, 0], mega: ["translateY(-14px)", "left:14px;right:14px;top:56px;bottom:24px;border-radius:12px", 0, 4, 0], palette: ["translateY(-14px)", "inset:14% 12% 22%;border-radius:12px", 1, 4, 0], photo: ["scale(.26)", "inset:12% 11%;border-radius:12px;padding:0;overflow:hidden;transform-origin:8% 14%", 1, 0, 0] };
const pic = k => { const [from, at, dim, n, btn] = MK[k]; return `<div class="mk"><style>.mk{position:relative;width:min(100%,256px);aspect-ratio:16/11.5;border-radius:16px;overflow:hidden;background:color-mix(in srgb,var(--ink) 9%,var(--bg))}.mk>i{position:absolute;left:14px;height:8px;border-radius:5px;background:color-mix(in srgb,var(--ink) 18%,transparent)}.mk .go{width:64px;height:22px;top:30px;border-radius:99px;background:var(--a)}.mk .dm{inset:0;height:auto;border-radius:0;background:#000a;animation:mkd 3.600s infinite}.mk .pn{position:absolute;background:var(--ink);padding:14px;display:grid;gap:9px;align-content:start;animation:${k === "full" ? "mkc" : "mkp"} 3.600s cubic-bezier(.2,.85,.25,1) infinite}.mk .pn b{height:9px;border-radius:5px;background:color-mix(in srgb,var(--bg) 24%,transparent);width:88%}.mk .pn b:first-child{width:56%;height:11px;background:color-mix(in srgb,var(--bg) 78%,transparent)}.mk .pn b:nth-child(3){width:70%}.mk .pn p{margin:2px 0 0;display:flex;gap:7px}.mk .pn u{height:18px;width:50px;border-radius:99px;background:var(--a)}.mk .pn u+u{background:color-mix(in srgb,var(--bg) 18%,transparent)}.mk svg{position:absolute;left:0;top:0;animation:mkm 3.600s infinite}@keyframes mkp{0%,20%{transform:${from};opacity:0;visibility:hidden}31%,80%{transform:none;opacity:1;visibility:visible}90%,100%{transform:${from};opacity:0;visibility:hidden}}@keyframes mkc{0%,20%{clip-path:circle(0 at 46px 41px)}40%,80%{clip-path:circle(130% at 46px 41px)}94%,100%{clip-path:circle(0 at 46px 41px)}}@keyframes mkd{0%,20%{opacity:0}30%,80%{opacity:1}90%,100%{opacity:0}}@keyframes mkm{0%{transform:translate(150px,120px);opacity:0}6%{opacity:1}15%{transform:translate(50px,38px)}18%{transform:translate(50px,38px) scale(.8)}22%{transform:translate(50px,38px);opacity:1}30%,100%{transform:translate(50px,38px);opacity:0}}@media(prefers-reduced-motion:reduce){.mk svg{display:none}}</style><i style="top:12px;width:40%"></i><i class="go"></i>${[70, 86, 102, 126, 142].map((y, i) => `<i style="top:${y}px;width:${[86, 78, 60, 86, 70][i]}%"></i>`).join("")}${dim ? '<i class="dm"></i>' : ""}<div class="pn" style="${at}">${k === "photo" ? `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" style="position:static;width:100%;height:100%;animation:none;display:block"><rect width="400" height="260" fill="#a9dcff"/><circle cx="300" cy="78" r="38" fill="#ffd84d"/><path d="M0 170Q90 90 190 155T400 120V260H0z" fill="#5a70ff"/><path d="M0 215Q130 150 250 205T400 190V260H0z" fill="#1f3bff"/></svg>` : ""}${"<b></b>".repeat(n)}${btn ? `<p>${"<u></u>".repeat(btn)}</p>` : ""}</div><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 3l14.5 7.6-6.2 1.8-3 5.900z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg></div>`; };
const m = (id, n, u, p, css, h, j, t) => ({ id, n, u, p, h, c: B + css, j, t });

Catalog.add("popups", { group: "팝업·메뉴", zoom: .95, hint: "단추를 눌러 보세요",
fams: [
{ n: "창 띄우기", d: "하던 일을 잠시 멈추고 한 가지에 집중하게 합니다. 바깥이나 Esc로 닫힙니다.", ...PAL.sky, items: [
  m("modal", "가운데 창", "안내, 짧은 양식", "단추를 누르면 배경이 어두워지고 가운데 창이 살짝 커지며 나타나게 해 줘. 바깥을 누르거나 Esc로 닫히게 해 줘.", `${D}dialog{border-radius:22px;width:min(90vw,400px);padding:1.7em;transform:scale(.9) translateY(20px);opacity:0;transition:.25s,display .25s allow-discrete,overlay .25s allow-discrete}dialog[open]{transform:none;opacity:1}@starting-style{dialog[open]{transform:scale(.9) translateY(20px);opacity:0}}`, `<button class="bt" data-open>창 열기</button>\n<dialog aria-labelledby="mt">\n  <h2 id="mt">모임에 함께하시겠어요?</h2>\n  <p>토요일 세 시, 마당에서 만납니다.</p>\n  <div class="row"><button class="bt" data-close>함께하기</button><button class="bt q" data-close>다음에</button></div>\n</dialog>`, dlg, pic("modal")),
  m("sheet", "아래에서 올라오는 판", "휴대폰 고르기", "휴대폰에서 아래쪽 판이 올라오고, 손잡이를 아래로 끌면 닫히게 해 줘.", `${D}dialog{margin:auto auto 0;width:min(100vw,520px);max-width:none;border-radius:24px 24px 0 0;padding:.4em 1.5em 2em;transform:translateY(100%);transition:transform .35s cubic-bezier(.2,.8,.2,1),display .35s allow-discrete,overlay .35s allow-discrete}dialog[open]{transform:translateY(var(--y,0))}@starting-style{dialog[open]{transform:translateY(100%)}}.hd{height:38px;display:grid;place-items:center;touch-action:none;cursor:grab}.hd::before{content:"";width:48px;height:5px;border-radius:9px;background:color-mix(in srgb,var(--ink) 35%,transparent)}.ls{display:grid;margin-top:.6em}.ls button{border:0;background:none;color:inherit;font-family:inherit;font-size:1.1em;font-weight:700;text-align:left;min-height:54px;border-top:1px solid color-mix(in srgb,var(--ink) 18%,transparent);cursor:pointer}`, `<button class="bt" data-open>나누기</button>\n<dialog aria-labelledby="st">\n  <div class="hd"></div>\n  <h2 id="st">어디로 보낼까요?</h2>\n  <div class="ls"><button data-close>문자로 보내기</button><button data-close>주소 복사</button><button data-close>이메일로 보내기</button></div>\n</dialog>`, root => {
    const d = root.querySelector("dialog"), h = d.querySelector(".hd");
    root.querySelector("[data-open]").addEventListener("click", () => { d.style.removeProperty("--y"); d.showModal(); });
    d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    let y0 = null;
    h.addEventListener("pointerdown", e => { y0 = e.clientY; h.setPointerCapture(e.pointerId); d.style.transition = "none"; });
    h.addEventListener("pointermove", e => { if (y0 !== null) d.style.setProperty("--y", Math.max(0, e.clientY - y0) + "px"); });
    h.addEventListener("pointerup", e => { const far = e.clientY - y0 > 90; y0 = null; d.style.transition = ""; far ? d.close() : d.style.setProperty("--y", "0px"); });
  }, pic("sheet")),
  m("drawer", "옆에서 나오는 서랍", "메뉴, 장바구니", "오른쪽에서 서랍처럼 밀려 나오는 메뉴를 만들어 줘.", `${D}dialog{margin:0 0 0 auto;height:100dvh;max-height:none;width:min(82vw,340px);padding:1.5em;transform:translateX(100%);transition:transform .35s cubic-bezier(.2,.8,.2,1),display .35s allow-discrete,overlay .35s allow-discrete}dialog[open]{transform:none}@starting-style{dialog[open]{transform:translateX(100%)}}nav{display:grid;margin:1.4em 0}nav a{color:inherit;text-decoration:none;font-size:1.35em;font-weight:900;padding:.6em 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 18%,transparent)}`, `<button class="bt" data-open>메뉴 열기</button>\n<dialog aria-label="메뉴">\n  <button class="bt q" data-close>닫기</button>\n  <nav><a href="#" data-close>소개</a><a href="#" data-close>소식</a><a href="#" data-close>신청</a><a href="#" data-close>오시는 길</a></nav>\n</dialog>`, dlg, pic("drawer")),
  m("full", "화면 가득 메뉴", "작은 사이트, 전시", "누른 단추 자리에서 동그랗게 퍼지며 화면을 가득 채우는 메뉴를 만들어 줘.", `${D}dialog{width:100vw;height:100dvh;max-width:none;max-height:none;background:var(--a);color:#fff;clip-path:circle(0 at var(--x,50%) var(--y,50%));transition:clip-path .55s cubic-bezier(.6,0,.2,1),display .55s allow-discrete,overlay .55s allow-discrete}dialog[open]{clip-path:circle(150% at var(--x,50%) var(--y,50%));display:grid;place-content:center;gap:1.4em}@starting-style{dialog[open]{clip-path:circle(0 at var(--x,50%) var(--y,50%))}}nav{display:grid;gap:.1em}nav a{color:inherit;text-decoration:none;font-size:clamp(2.2em,10vw,4em);font-weight:900;line-height:1.35}`, `<button class="bt" data-open>메뉴</button>\n<dialog aria-label="전체 메뉴">\n  <nav><a href="#" data-close>작품</a><a href="#" data-close>소개</a><a href="#" data-close>연락</a></nav>\n  <button class="bt" data-close>닫기</button>\n</dialog>`, root => {
    const d = root.querySelector("dialog"), b = root.querySelector("[data-open]");
    b.addEventListener("click", () => {
      const r = b.getBoundingClientRect();
      d.style.setProperty("--x", r.left + r.width / 2 + "px");
      d.style.setProperty("--y", r.top + r.height / 2 + "px");
      d.showModal();
    });
    d.addEventListener("click", e => { if (e.target.closest("[data-close]")) d.close(); });
  }, pic("full")),
  m("danger", "되묻는 창", "삭제, 탈퇴", "지우기 전에 무엇이 사라지는지 알려 주고 다시 묻는 창을 만들어 줘. 처음에는 취소에 초점이 가 있게 해 줘.", `${D}dialog{border-radius:22px;width:min(90vw,380px);padding:1.7em}dialog[open]{animation:dn .4s}@keyframes dn{0%{transform:scale(.8);opacity:0}60%{transform:scale(1.04);opacity:1}}.no{background:#c4210f;color:#fff}`, `<button class="bt" data-open>사진첩 지우기</button>\n<dialog role="alertdialog" aria-labelledby="dt" aria-describedby="dd">\n  <h2 id="dt">사진 24장을 지울까요?</h2>\n  <p id="dd">지운 사진은 되살릴 수 없습니다.</p>\n  <div class="row"><button class="bt q" data-close autofocus>그대로 두기</button><button class="bt no" data-close>24장 지우기</button></div>\n</dialog>`, dlg, pic("danger")),
  m("photo", "사진 크게 보기", "사진첩", "작은 사진을 누르면 화면 가운데로 커지며 보이고, 다시 누르면 제자리로 돌아가게 해 줘.", `${D}.ph{border:0;padding:0;background:none;cursor:zoom-in;display:grid;grid-template-columns:1fr}.im{display:block;width:150px;border-radius:14px}dialog{background:none;width:min(94vw,820px);max-width:none;cursor:zoom-out}dialog .im{width:100%;border-radius:18px}dialog[open] .im{animation:zm .35s cubic-bezier(.2,.8,.2,1)}@keyframes zm{from{transform:scale(.4);opacity:.3}}`, `<button class="ph" data-open aria-label="사진 크게 보기">${IMG(0)}</button>\n<dialog aria-label="큰 사진" data-close>${IMG(0)}</dialog>`, dlg, pic("photo")),
  m("notice", "구석 안내 카드", "이벤트, 공지", "첫 화면 구석에 작은 안내 카드가 올라오고 ‘오늘은 그만 보기’를 누르면 오늘 하루 나오지 않게 해 줘.", `.nt{position:relative;width:min(100%,290px);background:var(--ink);color:var(--bg);border-radius:20px;padding:1.3em;animation:nt .5s cubic-bezier(.2,.9,.3,1.1)}@keyframes nt{from{transform:translateY(60px);opacity:0}}.nt b{font-size:1.25em;line-height:1.35}.nt p{margin:.4em 0 1em}.nt div{display:flex;justify-content:space-between}.nt button{border:0;background:none;color:inherit;font-family:inherit;font-size:.95em;font-weight:700;min-height:44px;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:4px}.nt[hidden]{display:none}`, `<aside class="nt" aria-label="안내">\n  <b>이번 토요일은 쉽니다</b>\n  <p>일요일 열 시에 다시 엽니다.</p>\n  <div><button data-today>오늘은 그만 보기</button><button data-close>닫기</button></div>\n</aside>`, root => {
    const n = root.querySelector(".nt"), key = "notice-hide", today = new Date().toDateString();
    // 저장을 막아 둔 브라우저에서도 멈추지 않게 try로 감쌉니다
    try { if (root === document && localStorage.getItem(key) === today) n.hidden = true; } catch {}
    n.addEventListener("click", e => {
      if (e.target.closest("[data-today]")) try { localStorage.setItem(key, today); } catch {}
      if (e.target.closest("button")) { n.hidden = true; if (root !== document) setTimeout(() => { n.hidden = false; }, 1500); } // 미리보기에서만 다시 나타납니다
    });
  }),
  m("tour", "처음 안내", "첫 방문", "처음 온 사람에게 화면의 중요한 곳을 하나씩 밝게 비추며 설명하게 해 줘.", `.tr{position:relative;width:min(100%,320px);display:grid;gap:12px;padding:12px;border-radius:18px}.tr>div{display:flex;gap:10px}.tr [data-tip]{flex:1;border-radius:12px;min-height:54px;display:grid;place-items:center;font-weight:700;background:color-mix(in srgb,var(--ink) 10%,var(--bg));transition:.3s}.tr.on [data-tip]{opacity:.25}.tr.on .now{opacity:1;background:var(--a);color:#fff;box-shadow:0 0 0 6px color-mix(in srgb,var(--a) 35%,transparent)}.tr p{margin:0;min-height:3.2em;background:var(--ink);color:var(--bg);border-radius:12px;padding:.7em 1em;font-weight:700}`, `<div class="tr">\n  <div><span data-tip="여기에서 찾고 싶은 것을 적습니다">검색</span><span data-tip="새 소식은 이 종에 표시됩니다">알림</span><span data-tip="자주 쓰는 것은 여기에 모입니다">내 책</span></div>\n  <p aria-live="polite">처음이신가요? 세 곳만 알려 드리겠습니다.</p>\n  <button class="bt">안내 보기</button>\n</div>`, root => {
    const w = root.querySelector(".tr"), all = [...w.querySelectorAll("[data-tip]")], p = w.querySelector("p"), b = w.querySelector("button");
    let n = -1;
    b.addEventListener("click", () => {
      n++;
      all.forEach((x, i) => x.classList.toggle("now", i === n));
      w.classList.toggle("on", n < all.length);
      if (n < all.length) { p.textContent = all[n].dataset.tip; b.textContent = n < all.length - 1 ? `다음 (${n + 1}/${all.length})` : "마치기"; }
      else { p.textContent = "이제 시작해 보세요."; b.textContent = "다시 보기"; n = -1; }
    });
  })
]},
{ n: "메뉴", d: "누르면 펼쳐지고 고르면 닫힙니다.", ...PAL.white, items: [
  m("drop", "펼쳐지는 메뉴", "더 보기, 정렬", "단추 아래로 메뉴가 펼쳐지고, 키보드 화살표로 고르고, 바깥을 누르면 닫히게 해 줘.", `.dp{position:relative}.dp ul{position:absolute;z-index:5;top:calc(100% + 8px);left:0;min-width:180px;margin:0;padding:6px;list-style:none;background:var(--bg);border-radius:16px;box-shadow:0 12px 34px #0004,0 0 0 1px #0002;transform-origin:20% 0;transition:.18s;visibility:hidden;opacity:0;transform:scale(.9) translateY(-8px)}.dp [aria-expanded=true]+ul{visibility:visible;opacity:1;transform:none;transition:.18s,visibility 0s}.dp li button{width:100%;min-height:46px;border:0;border-radius:11px;background:none;color:inherit;font-family:inherit;font-size:1em;font-weight:700;text-align:left;padding:0 .9em;cursor:pointer}.dp li button:hover,.dp li button:focus{background:color-mix(in srgb,var(--a) 22%,transparent);outline:0}`, `<div class="dp"><button class="bt" aria-haspopup="menu" aria-expanded="false">정렬 ▾</button>\n<ul role="menu"><li><button role="menuitem">새로 올라온 순</button></li><li><button role="menuitem">많이 본 순</button></li><li><button role="menuitem">이름 순</button></li></ul></div>`, root => {
    root.querySelectorAll(".dp").forEach(w => {
      const b = w.querySelector("[aria-expanded]"), items = [...w.querySelectorAll("[role=menuitem]")];
      const set = (on, back) => { b.setAttribute("aria-expanded", on); if (on) items[0].focus(); else if (back) b.focus(); };
      b.addEventListener("click", () => set(b.getAttribute("aria-expanded") !== "true"));
      w.addEventListener("keydown", e => {
        const i = items.indexOf(e.target);
        if (e.key === "Escape") set(false, true);
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus(); }
      });
      items.forEach(i => i.addEventListener("click", () => { b.textContent = i.textContent + " ▾"; set(false, true); }));
      w.addEventListener("focusout", e => { if (!w.contains(e.relatedTarget)) set(false); });
    });
  }, pic("drop")),
  m("mega", "넓게 펼쳐지는 메뉴", "항목이 많은 사이트", "상단 메뉴에 마우스를 올리면 아래로 넓은 칸이 펼쳐지고 사진과 함께 항목이 보이게 해 줘.", `.mg{width:min(100%,440px);position:relative;font-weight:700}.mg>button{border:0;background:none;color:inherit;font-family:inherit;font-weight:700;font-size:1.05em;min-height:48px;padding:0 .6em;cursor:pointer;border-bottom:4px solid transparent}.mg:hover>button,.mg:focus-within>button{border-color:var(--a)}.mg>div{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}.mg:hover>div,.mg:focus-within>div{grid-template-rows:1fr}.mg>div>div{overflow:hidden;display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:0 16px;background:color-mix(in srgb,var(--ink) 7%,transparent);border-radius:0 0 18px 18px}.mg a{display:block;color:inherit;text-decoration:none;padding:.65em 1em}.mg a:hover{text-decoration:underline;text-underline-offset:4px}.mg ul{list-style:none;margin:0;padding:.6em 0}.im{width:100%;height:100%;min-height:130px;border-radius:0 0 18px}`, `<nav class="mg"><button>배우기</button>\n<div><div><ul><li><a href="#">물레</a></li><li><a href="#">손빚기</a></li><li><a href="#">유약</a></li></ul><ul><li><a href="#">어린이</a></li><li><a href="#">하루 체험</a></li><li><a href="#">모임</a></li></ul>${IMG(2)}</div></div></nav>`, null, pic("mega")),
  m("burger", "줄 세 개가 ×로", "휴대폰 메뉴 단추", "줄 세 개 아이콘이 × 모양으로 바뀌면서 아래로 메뉴가 펼쳐지게 해 줘.", `.hb{width:min(100%,290px);border-radius:20px;background:var(--ink);color:var(--bg);overflow:hidden}.hb header{display:flex;justify-content:space-between;align-items:center;padding:.3em .5em .3em 1.2em;font-weight:900;font-size:1.1em}.hb header button{width:52px;height:52px;border:0;background:none;color:inherit;cursor:pointer;display:grid;place-content:center;gap:6px}.hb i{width:26px;height:3px;border-radius:3px;background:currentColor;transition:.3s}.hb [aria-expanded=true] i:nth-child(1){transform:translateY(9px) rotate(45deg)}.hb [aria-expanded=true] i:nth-child(2){opacity:0}.hb [aria-expanded=true] i:nth-child(3){transform:translateY(-9px) rotate(-45deg)}.hb nav{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s;visibility:hidden}.hb.on nav{grid-template-rows:1fr;visibility:visible}.hb nav div{overflow:hidden}.hb a{display:block;color:inherit;text-decoration:none;font-weight:700;padding:.8em 1.2em;border-top:1px solid #8886}`, `<div class="hb"><header>우리 동네<button aria-expanded="false" aria-label="메뉴"><i></i><i></i><i></i></button></header><nav><div><a href="#">소개</a><a href="#">소식</a><a href="#">문의</a></div></nav></div>`, root => {
    root.querySelectorAll(".hb").forEach(w => w.querySelector("button").addEventListener("click", e => {
      e.currentTarget.setAttribute("aria-expanded", w.classList.toggle("on"));
    }));
  }),
  m("palette", "빠른 찾기 창", "기능이 많은 앱", "Ctrl+K(맥은 ⌘K)를 누르면 검색창이 뜨고, 적는 대로 목록이 걸러지고, 화살표와 엔터로 고르게 해 줘.", `${D}dialog{margin:12vh auto auto;width:min(92vw,480px);border-radius:20px;overflow:hidden}dialog[open]{animation:pl .2s}@keyframes pl{from{transform:translateY(-14px);opacity:0}}dialog input{width:100%;border:0;border-bottom:1px solid color-mix(in srgb,var(--ink) 20%,transparent);background:none;color:inherit;font-family:inherit;font-size:1.15em;padding:1.1em 1.2em;outline:0}dialog ul{list-style:none;margin:0;padding:8px;height:250px;overflow:auto}dialog li{padding:.75em 1em;border-radius:12px;font-weight:700;cursor:pointer}dialog li[aria-selected=true]{background:var(--a);color:#14120f}kbd{font:inherit;opacity:.7;margin-left:.4em}`, `<button class="bt" data-open>찾기<kbd>Ctrl K</kbd></button>\n<dialog aria-label="빠른 찾기"><input placeholder="무엇을 할까요?" role="combobox" aria-expanded="true" aria-controls="pl" autocomplete="off"><ul id="pl" role="listbox"></ul></dialog>`, root => {
    const d = root.querySelector("dialog"), i = d.querySelector("input"), ul = d.querySelector("ul");
    const all = ["새 글 쓰기", "일정 추가하기", "사진 올리기", "알림 끄기", "어두운 화면으로 바꾸기", "비밀번호 바꾸기", "도움말 보기", "로그아웃"];
    let at = 0;
    const draw = () => {
      const q = i.value.replace(/\s/g, ""), list = all.filter(t => t.replace(/\s/g, "").includes(q));
      at = Math.max(0, Math.min(at, list.length - 1));
      ul.replaceChildren(...list.map((t, n) => { const li = document.createElement("li"); li.role = "option"; li.textContent = t; li.setAttribute("aria-selected", n === at); return li; }));
      if (!list.length) ul.textContent = "찾는 것이 없습니다";
    };
    const open = () => { i.value = ""; at = 0; draw(); d.showModal(); i.focus(); };
    root.querySelector("[data-open]").addEventListener("click", open);
    root.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!d.open) open(); } });
    i.addEventListener("input", () => { at = 0; draw(); });
    i.addEventListener("keydown", e => {
      if (e.isComposing) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); at += e.key === "ArrowDown" ? 1 : -1; draw(); }
      if (e.key === "Enter") d.close(); // 여기에서 고른 일을 실행하세요
    });
    ul.addEventListener("click", () => d.close());
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
  }, pic("palette")),
  m("context", "오른쪽 단추 메뉴", "파일, 목록", "파일에서 마우스 오른쪽 단추를 누르거나 길게 누르면 그 자리에 메뉴가 뜨게 해 줘.", `.cx{position:relative;width:min(100%,290px);height:170px;border:3px dashed var(--ink);border-radius:18px;display:grid;place-items:center;text-align:center;font-weight:700;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;padding:1em}.cx ul{position:absolute;margin:0;padding:6px;list-style:none;width:140px;background:var(--ink);color:var(--bg);border-radius:14px;transform-origin:0 0;animation:cx .15s;text-align:left}.cx ul[hidden]{display:none}.cx li{padding:.6em .9em;border-radius:9px;cursor:pointer}.cx li:hover{background:#8885}@keyframes cx{from{transform:scale(.7);opacity:0}}`, `<div class="cx" tabindex="0">여기를 길게 누르거나<br>오른쪽 단추를 눌러 보세요<ul hidden><li>열기</li><li>이름 바꾸기</li><li>지우기</li></ul></div>`, root => {
    root.querySelectorAll(".cx").forEach(w => {
      const m = w.querySelector("ul");
      let t;
      const open = e => {
        const r = w.getBoundingClientRect(), k = w.offsetWidth / r.width;
        m.hidden = false;
        m.style.left = Math.min((e.clientX - r.left) * k, w.clientWidth - 146) + "px";
        m.style.top = Math.min((e.clientY - r.top) * k, w.clientHeight - m.offsetHeight - 4) + "px";
      };
      w.addEventListener("contextmenu", e => { e.preventDefault(); open(e); });
      w.addEventListener("pointerdown", e => { if (!e.target.closest("li")) m.hidden = true; if (e.pointerType === "touch") t = setTimeout(() => open(e), 500); });
      for (const n of ["pointerup", "pointermove", "pointercancel"]) w.addEventListener(n, () => clearTimeout(t));
      m.addEventListener("click", () => { m.hidden = true; });
      w.addEventListener("keydown", e => { if (e.key === "Escape") m.hidden = true; });
    });
  }),
  m("dock", "커지는 아래 메뉴", "개인 사이트, 도구 모음", "아래쪽 아이콘 줄에서 마우스와 가까운 아이콘일수록 커지게 해 줘.", `.dk{display:flex;align-items:flex-end;gap:8px;padding:10px;border-radius:22px;background:color-mix(in srgb,var(--ink) 12%,transparent);height:66px}.dk button{width:calc(46px*var(--s,1));height:calc(46px*var(--s,1));flex:none;border:0;border-radius:28%;background:var(--c);cursor:pointer;transition:width .12s,height .12s}`, `<div class="dk">${[["#ff4b2b", "글"], ["#1f3bff", "사진"], ["#ffd84d", "일정"], ["#12b886", "지도"]].map(([c, t]) => `<button style="--c:${c}" aria-label="${t}"></button>`).join("")}</div>`, root => {
    root.querySelectorAll(".dk").forEach(w => {
      const all = [...w.children];
      w.addEventListener("pointermove", e => all.forEach(b => { const r = b.getBoundingClientRect(); b.style.setProperty("--s", 1 + .75 * Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / 110)); }));
      w.addEventListener("pointerleave", () => all.forEach(b => b.style.removeProperty("--s")));
    });
  }),
  m("tabs", "밑줄이 옮겨 가는 탭", "내용 나누기", "탭을 누르면 밑줄이 그 탭으로 미끄러져 가고 내용이 옆으로 바뀌게 해 줘.", `.tb{width:min(100%,300px)}.tb [role=tablist]{display:flex;position:relative;border-bottom:2px solid color-mix(in srgb,var(--ink) 20%,transparent)}.tb [role=tab]{flex:1;border:0;background:none;color:inherit;font-family:inherit;font-size:1em;font-weight:700;min-height:48px;cursor:pointer;opacity:.6}.tb [aria-selected=true]{opacity:1}.tb i{position:absolute;bottom:-2px;left:0;height:4px;border-radius:4px;background:var(--a);width:calc(100%/3);transform:translateX(calc(var(--n,0)*100%));transition:transform .3s cubic-bezier(.4,0,.2,1)}.tb [role=tabpanel]{padding:1em .2em;min-height:5.5em}`, `<div class="tb"><div role="tablist"><button role="tab" aria-selected="true">소개</button><button role="tab" aria-selected="false" tabindex="-1">일정</button><button role="tab" aria-selected="false" tabindex="-1">문의</button><i></i></div>\n<div role="tabpanel">조용한 바닷가 마을의 작은 도서관입니다.</div>\n<div role="tabpanel" hidden>화요일부터 일요일까지, 열 시에 엽니다.</div>\n<div role="tabpanel" hidden>hello@example.com으로 보내 주세요.</div></div>`, root => {
    root.querySelectorAll(".tb").forEach(w => {
      const tabs = [...w.querySelectorAll("[role=tab]")], panes = [...w.querySelectorAll("[role=tabpanel]")];
      let now = 0;
      const go = n => {
        tabs.forEach((t, i) => { t.setAttribute("aria-selected", i === n); t.tabIndex = i === n ? 0 : -1; });
        panes.forEach((p, i) => { p.hidden = i !== n; });
        w.style.setProperty("--n", n);
        panes[n].animate([{ transform: `translateX(${n > now ? 24 : -24}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], 220);
        now = n;
      };
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => go(i));
        t.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + tabs.length) % tabs.length; go(n); tabs[n].focus(); } });
      });
    });
  }),
  m("acc", "접고 펼치는 질문", "자주 묻는 질문", "질문을 누르면 답이 부드럽게 펼쳐지고 더하기가 빼기로 바뀌게 해 줘.", `.ac{width:min(100%,300px)}.ac section{border-bottom:2px solid color-mix(in srgb,var(--ink) 20%,transparent)}.ac button{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:54px;border:0;background:none;color:inherit;font-family:inherit;font-size:1.05em;font-weight:700;text-align:left;padding:0;cursor:pointer}.ac button::after{content:"";width:16px;height:16px;background:linear-gradient(var(--a) 0 0) 50%/100% 3px no-repeat,linear-gradient(var(--a) 0 0) 50%/3px var(--h,100%) no-repeat;transition:.3s}.ac [aria-expanded=true]::after{--h:0%;transform:rotate(180deg)}.ac section>div{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}.ac [aria-expanded=true]+div{grid-template-rows:1fr}.ac p{margin:0;overflow:hidden}.ac p span{display:block;padding-bottom:1em}`, `<div class="ac">${[["주차할 수 있나요?", "건물 뒤에 다섯 대를 세울 수 있습니다."], ["예약해야 하나요?", "평일은 그냥 오셔도 됩니다."]].map(([q, a], i) => `<section><button aria-expanded="${!i}">${q}</button><div><p><span>${a}</span></p></div></section>`).join("")}</div>`, root => {
    root.querySelectorAll(".ac button").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true")));
  })
]},
{ n: "말풍선", d: "짧은 설명을 필요한 순간에만 보여 줍니다.", ...PAL.pink, items: [
  m("tip", "설명 풍선", "아이콘 단추", "아이콘에 마우스를 올리거나 키보드로 고르면 위에 이름이 적힌 풍선이 뜨게 해 줘.", `.tp{display:flex;gap:12px;padding-top:2em}.tp button{position:relative;width:60px;height:60px;border:0;border-radius:18px;background:var(--ink);color:var(--bg);cursor:pointer}.tp svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.tp span{position:absolute;bottom:calc(100% + 11px);left:50%;background:var(--a);color:#14120f;font-family:inherit;font-weight:700;font-size:14px;padding:.45em .8em;border-radius:10px;white-space:nowrap;transform:translate(-50%,8px) scale(.9);opacity:0;transition:.16s;pointer-events:none}.tp span::after{content:"";position:absolute;top:calc(100% - 5px);left:50%;width:10px;height:10px;margin-left:-5px;background:inherit;transform:rotate(45deg)}.tp button:hover span,.tp button:focus-visible span,.tp button:active span{opacity:1;transform:translate(-50%,0)}`, `<div class="tp">${[["내려받기", "M12 4v11M7 11l5 5 5-5M5 20h14"], ["고치기", "M4 20h4L19 9l-4-4L4 16z"], ["지우기", "M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"]].map(([t, d]) => `<button aria-label="${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span aria-hidden="true">${t}</span></button>`).join("")}</div>`),
  m("help", "물음표 도움말", "어려운 말 옆", "물음표를 누르면 설명 상자가 열리고 바깥을 누르면 닫히게 해 줘. 휴대폰에서도 되게 해 줘.", `.hp{font-weight:700;font-size:1.1em;position:relative;padding-top:4.5em}.hp button{width:30px;height:30px;margin-left:.3em;border:0;border-radius:50%;background:var(--ink);color:var(--bg);font-family:inherit;font-weight:900;font-size:16px;cursor:pointer;position:relative}.hp button::before{content:"";position:absolute;inset:-8px}.hp div{position:absolute;bottom:calc(100% - 4em);left:50%;width:230px;margin-left:-115px;background:var(--ink);color:var(--bg);border-radius:16px;padding:.9em 1.1em;font-size:.9em;line-height:1.5;transition:.2s;transform:translateY(8px);opacity:0;visibility:hidden}.hp [aria-expanded=true]+div{transform:none;opacity:1;visibility:visible}`, `<div class="hp">이월 시간<button aria-expanded="false" aria-label="이월 시간이 무엇인가요?">?</button><div role="status">이번 달에 쓰지 않은 시간을 다음 달에 더해 드리는 것입니다.</div></div>`, root => {
    root.querySelectorAll(".hp button").forEach(b => {
      b.addEventListener("click", () => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true"));
      b.addEventListener("blur", () => b.setAttribute("aria-expanded", false));
      b.addEventListener("keydown", e => { if (e.key === "Escape") b.setAttribute("aria-expanded", false); });
    });
  }),
  m("card", "미리 보기 풍선", "글 속 이름, 링크", "글 속 이름에 마우스를 올리면 사진과 소개가 담긴 작은 카드가 뜨게 해 줘.", `.pv{font-size:1.15em;line-height:1.7;padding-top:8.5em;text-align:center}.pv a{position:relative;color:inherit;font-weight:700;text-decoration:underline;text-decoration-color:var(--a);text-decoration-thickness:3px;text-underline-offset:4px}.pv span{position:absolute;bottom:calc(100% + 10px);left:50%;width:200px;margin-left:-100px;border-radius:18px;overflow:hidden;background:var(--bg);box-shadow:0 14px 34px #0005;transform:translateY(12px) scale(.94);opacity:0;visibility:hidden;transition:.2s;font-size:.85rem;line-height:1.5;white-space:normal}.pv a:hover span,.pv a:focus span,.pv a:active span{transform:none;opacity:1;visibility:visible}.pv .im{width:100%;display:block;aspect-ratio:2}.pv b{display:block;padding:.6em 1em .9em}`, `<div class="pv">이번 전시는 <a href="#">달밤의 배<span>${IMG(3)}<b>2026년, 종이에 물감</b></span></a>로 시작합니다.</div>`)
]}],
tips: [["닫는 길을 세 가지로", "닫기 단추, 바깥 누르기, Esc 키로 모두 닫혀야 합니다. 여기 있는 창은 그렇게 만들어 두었습니다."], ["들어오자마자 띄우지 않기", "사이트를 보기도 전에 뜨는 창은 바로 닫힙니다. 조금 둘러본 뒤나 단추를 눌렀을 때 띄우세요."], ["단추에는 하는 일을 적기", "‘예 / 아니요’보다 ‘24장 지우기 / 그대로 두기’가 실수를 줄입니다."], ["말풍선에 중요한 내용을 넣지 않기", "마우스가 없는 휴대폰에서는 보지 못할 수 있습니다."]]
});
}
