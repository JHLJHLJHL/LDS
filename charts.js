/* 움직이는 그래프. 색은 색각 이상이 있어도 구별되는지 검사한 조합입니다 */
{
const G = `.gr{width:min(100%,420px);margin:0}.gr figcaption{font-weight:900;font-size:1.15em;line-height:1.35;margin-bottom:.8em}.gr svg{width:100%;display:block;overflow:visible}.gr text{fill:currentColor;font-family:inherit;font-weight:700}`;
const fig = (cls, t) => `<figure class="gr ${cls}">\n  <figcaption>${t}</figcaption>\n  <div class="plot"></div>\n</figure>`;
const g = (id, n, u, p, t, css, j) => ({ id, n, u, p, h: fig(id, t), c: G + css, j });
const white = { ...PAL.white, a: "#1f3bff", b: "#ff4b2b" }, ink = { ...PAL.ink, a: "#8fa2ff", b: "#ff7a5c" }, sand = { bg: "#f1eee8", ink: "#14120f", a: "#1f3bff", b: "#e23d1e" };

Catalog.add("charts", { group: "움직이는 그래프", loop: 5200, zoom: .78, hint: "그래프를 누르면 다시 움직입니다",
fams: [
{ n: "견주기", d: "무엇이 크고 작은지 한눈에 보여 줍니다.", ...white, items: [
  g("bars", "자라나는 막대", "월별, 반별 비교", "막대가 바닥에서 차례로 자라나고 가장 큰 막대만 강조색으로 칠해 줘.", "금요일에 가장 많이 빌려 갔습니다", `.bars .plot{display:flex;align-items:flex-end;gap:2.2%;height:190px;border-bottom:2px solid currentColor}.bars div div{flex:1;height:calc(var(--v)*86%);background:color-mix(in srgb,var(--ink) 24%,var(--bg));border-radius:5px 5px 0 0;position:relative;transform-origin:50% 100%;animation:ba .7s calc(var(--i)*.07s) cubic-bezier(.2,.8,.2,1) backwards}.bars .top{background:var(--a)!important}.bars b{position:absolute;bottom:100%;left:0;right:0;text-align:center}.bars span{position:absolute;top:calc(100% + 6px);left:0;right:0;text-align:center}.bars{padding-bottom:1.8em}@keyframes ba{from{transform:scaleY(0)}}`, root => {
    const data = [["월", 32], ["화", 41], ["수", 38], ["목", 52], ["금", 78], ["토", 64]]; // 여기를 바꾸세요
    const max = Math.max(...data.map(d => d[1]));
    root.querySelectorAll(".bars .plot").forEach(p => {
      p.innerHTML = data.map(([n, v], i) => `<div class="${v === max ? "top" : ""}" style="--v:${v / max};--i:${i}"><b>${v}</b><span>${n}</span></div>`).join("");
    });
  }),
  g("rank", "순위 막대", "이름이 긴 항목", "가로 막대가 위에서부터 차례로 뻗어 나가고 끝에 숫자가 나오게 해 줘.", "가장 많이 읽은 책", `.rank .plot{display:grid;gap:.75em}.rank p{margin:0;display:grid;grid-template-columns:1fr auto;gap:.15em .6em;font-weight:700}.rank i{grid-column:1/-1;height:13px;border-radius:0 5px 5px 0;width:calc(var(--v)*100%);background:color-mix(in srgb,var(--ink) 24%,var(--bg));animation:rk .8s calc(var(--i)*.1s) cubic-bezier(.2,.8,.2,1) backwards;transform-origin:0 50%}.rank p:first-child i{background:var(--a)}@keyframes rk{from{transform:scaleX(0)}}`, root => {
    const data = [["섬에서 보낸 겨울", 128], ["천천히 읽는 저녁", 96], ["우리 골목 이야기", 71], ["달밤의 배", 44]].sort((a, b) => b[1] - a[1]);
    root.querySelectorAll(".rank .plot").forEach(p => {
      p.innerHTML = data.map(([n, v], i) => `<p style="--v:${v / data[0][1]};--i:${i}"><span>${n}</span><span>${v}</span><i></i></p>`).join("");
    });
  }),
  g("race", "순위가 바뀌는 막대", "해마다 변화", "해가 바뀔 때마다 막대 길이와 순서가 부드럽게 바뀌는 그래프를 만들어 줘.", "해마다 바뀐 순위", `.race .plot{position:relative;height:200px}.race p{position:absolute;left:0;right:0;top:0;margin:0;height:38px;transform:translateY(calc(var(--r)*46px));transition:transform .7s cubic-bezier(.5,0,.2,1)}.race i{position:absolute;inset:0 auto 0 0;width:calc(var(--v)*72%);border-radius:0 6px 6px 0;background:color-mix(in srgb,var(--ink) 20%,var(--bg));transition:width .7s cubic-bezier(.5,0,.2,1)}.race .me i{background:var(--a)}.race span{position:absolute;left:.6em;top:0;line-height:38px;font-weight:700}.race .me span{color:var(--bg)}.race b{position:absolute;left:calc(var(--v)*72% + .5em);line-height:38px;transition:left .7s cubic-bezier(.5,0,.2,1)}.race .yr{position:absolute;right:0;bottom:0;font-size:2.4em;font-weight:900;opacity:.35}`, root => {
    const years = ["2023", "2024", "2025", "2026"], data = { 산책: [40, 52, 61, 66], 독서: [58, 55, 57, 59], 요리: [22, 38, 56, 82], 그림: [35, 33, 30, 41] }, me = "요리";
    root.querySelectorAll(".race .plot").forEach(p => {
      const names = Object.keys(data), max = Math.max(...Object.values(data).flat());
      p.innerHTML = names.map(n => `<p class="${n === me ? "me" : ""}"><i></i><span>${n}</span><b></b></p>`).join("") + `<div class="yr"></div>`;
      const rows = [...p.querySelectorAll("p")];
      let y = 0;
      const draw = () => {
        const order = [...names].sort((a, b) => data[b][y] - data[a][y]);
        rows.forEach((r, i) => { r.style.setProperty("--v", data[names[i]][y] / max); r.style.setProperty("--r", order.indexOf(names[i])); r.querySelector("b").textContent = data[names[i]][y]; });
        p.querySelector(".yr").textContent = years[y];
      };
      draw();
      const t = setInterval(() => { if (!p.isConnected || y >= years.length - 1) return clearInterval(t); y++; draw(); }, 1150);
    });
  }),
  g("pair", "전과 후 이어 보기", "달라진 점", "두 시점의 값을 선으로 잇고, 선이 왼쪽에서 오른쪽으로 그어지게 해 줘.", "모두 늘었고 저녁 이용이 가장 많이 늘었습니다", `.pair svg{overflow:visible}.pair path{fill:none;stroke:color-mix(in srgb,var(--ink) 38%,var(--bg));stroke-width:3;stroke-dasharray:1;animation:pr .9s .2s ease-out backwards}.pair circle{fill:color-mix(in srgb,var(--ink) 38%,var(--bg));stroke:var(--bg);stroke-width:2}.pair .me path{stroke:var(--a);stroke-width:5}.pair .me circle{fill:var(--a)}.pair text{font-size:15px}@keyframes pr{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}.pair path{stroke-dashoffset:0}`, root => {
    const label = ["작년", "올해"], data = [["저녁", 24, 71], ["오후", 48, 60], ["아침", 12, 20]], me = "저녁";
    const y = v => 190 - v * 2.1;
    root.querySelectorAll(".pair .plot").forEach(p => {
      p.innerHTML = `<svg viewBox="0 0 360 210" role="img" aria-label="${data.map(d => `${d[0]} ${d[1]}에서 ${d[2]}`).join(", ")}"><text x="90" y="16" text-anchor="middle">${label[0]}</text><text x="270" y="16" text-anchor="middle">${label[1]}</text>${data.map(([n, a, b]) => `<g class="${n === me ? "me" : ""}"><path pathLength="1" d="M90 ${y(a)}L270 ${y(b)}"/><circle cx="90" cy="${y(a)}" r="7"/><circle cx="270" cy="${y(b)}" r="7"/><text x="74" y="${y(a) + 5}" text-anchor="end">${n} ${a}</text><text x="286" y="${y(b) + 5}">${b}</text></g>`).join("")}</svg>`;
    });
  }),
  g("people", "사람으로 보는 비율", "설문 결과", "백 명 가운데 몇 명인지 사람 그림을 차례로 칠해 보여 줘.", "열 명 가운데 일곱 명이 다시 오겠다고 했습니다", `.people .plot{display:grid;grid-template-columns:repeat(10,1fr);gap:6px}.people svg{fill:color-mix(in srgb,var(--ink) 20%,var(--bg))}.people .on{fill:var(--a);animation:pp .35s calc(var(--i)*.12s) cubic-bezier(.3,1.7,.5,1) backwards}@keyframes pp{from{transform:translateY(14px) scale(.4);fill:color-mix(in srgb,var(--ink) 20%,var(--bg))}}`, root => {
    const total = 10, yes = 7;
    root.querySelectorAll(".people .plot").forEach(p => {
      p.setAttribute("role", "img"); p.setAttribute("aria-label", `${total}명 가운데 ${yes}명`);
      p.innerHTML = Array.from({ length: total }, (_, i) => `<svg class="${i < yes ? "on" : ""}" style="--i:${i}" viewBox="0 0 24 56"><circle cx="12" cy="8" r="8"/><path d="M2 26a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v12h-4v18H6V38H2z"/></svg>`).join("");
    });
  })
]},
{ n: "흐름", d: "시간이 지나며 어떻게 달라졌는지 보여 줍니다.", ...sand, items: [
  g("line", "그려지는 선", "변화, 추이", "선이 왼쪽에서 오른쪽으로 그려지고, 마우스를 올리면 그 지점의 값이 나오게 해 줘.", "봄부터 찾는 사람이 꾸준히 늘었습니다", `.line path{fill:none;stroke:var(--a);stroke-width:3;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;animation:ln 1.5s ease-in-out backwards}@keyframes ln{from{stroke-dashoffset:1}}.line .ax{stroke:color-mix(in srgb,var(--ink) 18%,transparent);stroke-width:1}.line text{font-size:14px}.line .end{animation:fd .4s 1.3s backwards}@keyframes fd{from{opacity:0}}.line .cur{opacity:0}.line .cur line{stroke:currentColor;stroke-width:1.5;stroke-dasharray:4 4}.line circle{fill:var(--a);stroke:var(--bg);stroke-width:2}`, root => {
    const data = [["1월", 120], ["2월", 135], ["3월", 180], ["4월", 224], ["5월", 260], ["6월", 248], ["7월", 310], ["8월", 356]];
    const W = 400, H = 210, max = 400, x = i => 34 + i * (W - 74) / (data.length - 1), y = v => H - 26 - v / max * (H - 46);
    root.querySelectorAll(".line .plot").forEach(p => {
      const last = data.length - 1;
      p.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${data[0][0]} ${data[0][1]}에서 ${data[last][0]} ${data[last][1]}">${[0, 200, 400].map(v => `<line class="ax" x1="34" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}"/><text x="28" y="${y(v) + 5}" text-anchor="end">${v}</text>`).join("")}${data.map((d, i) => i % 2 && i !== last ? "" : `<text x="${x(i)}" y="${H - 4}" text-anchor="middle">${d[0]}</text>`).join("")}<path pathLength="1" d="M${data.map((d, i) => `${x(i)} ${y(d[1])}`).join("L")}"/><g class="end"><circle cx="${x(last)}" cy="${y(data[last][1])}" r="6"/><text x="${x(last)}" y="${y(data[last][1]) - 13}" text-anchor="middle">${data[last][1]}</text></g><g class="cur"><line y1="${y(max)}" y2="${y(0)}"/><circle r="6"/><text text-anchor="middle" y="10"></text></g></svg>`;
      const s = p.firstChild, c = s.querySelector(".cur"), end = s.querySelector(".end");
      s.addEventListener("pointermove", e => {
        const r = s.getBoundingClientRect(), i = Math.max(0, Math.min(last, Math.round(((e.clientX - r.left) / r.width * W - 34) / (W - 74) * last)));
        c.style.opacity = 1; end.style.opacity = 0;
        c.querySelector("line").setAttribute("x1", x(i)); c.querySelector("line").setAttribute("x2", x(i));
        c.querySelector("circle").setAttribute("cx", x(i)); c.querySelector("circle").setAttribute("cy", y(data[i][1]));
        const t = c.querySelector("text"); t.setAttribute("x", Math.max(60, Math.min(W - 44, x(i)))); t.textContent = `${data[i][0]} ${data[i][1]}`;
      });
      s.addEventListener("pointerleave", () => { c.style.opacity = 0; end.style.opacity = 1; });
    });
  }),
  g("area", "차오르는 면", "쌓인 양", "선 아래 면이 아래에서 위로 차오르는 그래프를 만들어 줘.", "모은 금액이 목표의 절반을 넘었습니다", `.area svg{clip-path:inset(-20px)}.area .f{fill:color-mix(in srgb,var(--a) 22%,transparent);animation:ar 1.3s cubic-bezier(.2,.8,.2,1) backwards;transform-origin:50% 100%}.area .s{fill:none;stroke:var(--a);stroke-width:3;animation:ar 1.3s cubic-bezier(.2,.8,.2,1) backwards;transform-origin:50% 100%}@keyframes ar{from{transform:scaleY(0)}}.area .g{stroke:currentColor;stroke-width:2;stroke-dasharray:6 6}.area text{font-size:14px}`, root => {
    const data = [4, 9, 12, 21, 26, 34, 47, 56], goal = 100, W = 400, H = 200;
    const x = i => i * W / (data.length - 1), y = v => H - v / goal * (H - 24);
    root.querySelectorAll(".area .plot").forEach(p => {
      const d = data.map((v, i) => `${x(i)} ${y(v)}`).join("L");
      p.innerHTML = `<svg viewBox="0 0 ${W} ${H + 22}" role="img" aria-label="목표 ${goal}만 원 가운데 ${data.at(-1)}만 원"><line class="g" x2="${W}" y1="${y(goal)}" y2="${y(goal)}"/><text y="${y(goal) - 8}">목표 ${goal}만 원</text><path class="f" d="M0 ${H}L${d}L${W} ${H}z"/><path class="s" d="M${d}"/><text x="${W}" y="${y(data.at(-1)) - 12}" text-anchor="end">지금 ${data.at(-1)}만 원</text><text y="${H + 18}">3월</text><text x="${W}" y="${H + 18}" text-anchor="end">10월</text></svg>`;
    });
  }),
  g("two", "두 선 견주기", "올해와 작년", "올해 선은 진하게, 작년 선은 흐리게 그리고 선 끝에 이름을 적어 줘.", "올해는 작년보다 일찍 붐볐습니다", `.two path{fill:none;stroke-width:3;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;animation:tw 1.4s ease-in-out backwards}.two .o{stroke:color-mix(in srgb,var(--ink) 40%,var(--bg))}.two .n{stroke:var(--a);stroke-width:4;animation-delay:.5s}@keyframes tw{from{stroke-dashoffset:1}}.two text{font-size:15px}.two line{stroke:color-mix(in srgb,var(--ink) 30%,transparent)}`, root => {
    const months = ["3월", "6월", "9월", "12월"], old = [20, 26, 34, 52, 61, 58], now = [28, 46, 63, 78, 84, 88], W = 400, H = 200;
    const x = i => i * (W - 64) / (now.length - 1), y = v => H - 24 - v * 1.7, d = a => "M" + a.map((v, i) => `${x(i)} ${y(v)}`).join("L");
    root.querySelectorAll(".two .plot").forEach(p => {
      p.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="올해 ${now.at(-1)}, 작년 ${old.at(-1)}"><line x2="${W - 64}" y1="${y(0)}" y2="${y(0)}"/><path class="o" pathLength="1" d="${d(old)}"/><path class="n" pathLength="1" d="${d(now)}"/><text x="${W - 54}" y="${y(now.at(-1)) + 5}">올해 ${now.at(-1)}</text><text x="${W - 54}" y="${y(old.at(-1)) + 5}">작년 ${old.at(-1)}</text>${months.map((m, i) => `<text x="${i * (W - 64) / 3}" y="${H - 2}" text-anchor="${i ? i === 3 ? "end" : "middle" : "start"}">${m}</text>`).join("")}</svg>`;
    });
  }),
  g("live", "지금 움직이는 선", "온도, 접속 수", "1초마다 새 값이 오른쪽에서 들어오며 선이 왼쪽으로 흐르게 해 줘.", "지금 열람실 온도", `.live .now{font-size:2.6em;font-weight:900;line-height:1.1;font-variant-numeric:tabular-nums}.live path{fill:none;stroke:var(--a);stroke-width:3;stroke-linejoin:round}.live svg{overflow:hidden}.live .plot>div{margin-bottom:.3em}`, root => {
    root.querySelectorAll(".live .plot").forEach(p => {
      p.innerHTML = `<div class="now"></div><svg viewBox="0 0 400 130" role="img" aria-label="최근 온도 변화"><path/></svg>`;
      const line = p.querySelector("path"), now = p.querySelector(".now"), step = 20;
      let v = 22, a = Array.from({ length: 23 }, () => v += (Math.random() - .5) * .9);
      const draw = () => { const lo = Math.min(...a) - .4, hi = Math.max(...a) + .4; line.setAttribute("d", "M" + a.map((n, i) => `${i * step} ${120 - (n - lo) / (hi - lo) * 105}`).join("L")); now.textContent = a.at(-2).toFixed(1) + "도"; };
      const tick = () => {
        if (!p.isConnected) return;
        a = [...a.slice(1), a.at(-1) + (Math.random() - .5) * .9]; // 실제 측정값으로 바꾸세요
        draw();
        line.animate([{ transform: "none" }, { transform: `translateX(-${step}px)` }], { duration: 1000, fill: "forwards" }).onfinish = tick;
      };
      draw(); tick();
    });
  }),
  g("grass", "하루 한 칸", "습관, 출석", "날마다 한 칸씩, 많이 한 날일수록 진하게 칠하는 달력 그래프를 만들어 줘.", "열두 주 동안 읽은 기록", `.grass .plot{display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;grid-auto-columns:1fr;gap:4px}.grass i{aspect-ratio:1;border-radius:4px;background:color-mix(in srgb,var(--a) calc(var(--v)*100%),color-mix(in srgb,var(--ink) 11%,var(--bg)));animation:gs .35s calc(var(--w)*.06s) backwards}@keyframes gs{from{transform:scale(0)}}.grass p{margin:.7em 0 0;display:flex;align-items:center;gap:5px;font-size:.9em;font-weight:700}.grass p i{width:15px;animation:none}`, root => {
    const days = 84, data = Array.from({ length: days }, (_, i) => Math.max(0, Math.round(Math.sin(i * 1.7) * 2 + (i % 7 < 5 ? 2 : 0)))), max = Math.max(...data);
    root.querySelectorAll(".grass .plot").forEach(p => {
      p.setAttribute("role", "img"); p.setAttribute("aria-label", `${days}일 가운데 ${data.filter(Boolean).length}일 기록`);
      p.innerHTML = data.map((v, i) => `<i title="${i + 1}일째 ${v}쪽" style="--v:${v / max};--w:${i / 7 | 0}"></i>`).join("");
      p.insertAdjacentHTML("afterend", `<p>적음${[0, .25, .5, .75, 1].map(v => `<i style="--v:${v}"></i>`).join("")}많음</p>`);
    });
  }),
  g("dial", "부채꼴 시계", "개인 사이트, 시간", "0부터 59까지 숫자를 동그랗게 둘러 세우고 가운데에서 숫자마다 가는 선을 뻗어, 지금 초의 선과 숫자만 밝게 하고 가운데에 시와 분을 크게 적어 줘.", "지금 시각", `.dial svg{max-width:300px;margin:auto}.dial line{stroke:currentColor;stroke-width:.6;transition:opacity .5s,stroke .5s}.dial .n{font-size:7px;font-weight:700;transition:opacity .5s,fill .5s}.dial line.on{stroke:var(--a);stroke-width:1.4}.dial .n.on{fill:var(--a);font-size:9px}.dial .t{font-size:40px;font-weight:900;font-variant-numeric:tabular-nums}`, root => {
    root.querySelectorAll(".dial .plot").forEach(p => {
      const L = [], N = [];
      let svg = `<svg viewBox="-130 -130 260 260" role="img" aria-label="지금 시각">`;
      for (let i = 0; i < 60; i++) {
        const a = (i / 60 - .25) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        svg += `<line x1="${(c * 46).toFixed(1)}" y1="${(s * 46).toFixed(1)}" x2="${(c * 104).toFixed(1)}" y2="${(s * 104).toFixed(1)}"/><text class="n" x="${(c * 116).toFixed(1)}" y="${(s * 116).toFixed(1)}" text-anchor="middle" dominant-baseline="central">${String(i).padStart(2, "0")}</text>`;
      }
      p.innerHTML = svg + `<text class="t" text-anchor="middle" dominant-baseline="central"></text></svg>`;
      p.querySelectorAll("line").forEach(e => L.push(e)); p.querySelectorAll(".n").forEach(e => N.push(e));
      const t = p.querySelector(".t"), box = p.querySelector("svg");
      const tick = () => {
        if (!p.isConnected) return;
        const d = new Date(), s = d.getSeconds(), hm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
        t.textContent = hm; box.setAttribute("aria-label", `지금 시각 ${hm}`);
        for (let i = 0; i < 60; i++) { const k = Math.min(Math.abs(i - s), 60 - Math.abs(i - s)), o = Math.max(.14, 1 - k / 7); L[i].style.opacity = N[i].style.opacity = o; L[i].classList.toggle("on", !k); N[i].classList.toggle("on", !k); }
        setTimeout(tick, 1000 - d.getMilliseconds());
      };
      tick();
    });
  })
]},
{ n: "비율과 달성", d: "전체에서 얼마만큼인지, 얼마나 왔는지 보여 줍니다.", ...ink, items: [
  g("donut", "도넛", "서너 가지 나눔", "도넛 모양으로 나누고 한 조각씩 이어 그려지며 조각 옆에 이름과 비율을 적어 줘.", "절반은 걸어서 옵니다", `.donut .plot{display:grid;grid-template-columns:1.1fr 1fr;gap:1.4em;align-items:center}.donut svg{transform:rotate(-90deg)}.donut circle{fill:none;stroke-width:17;stroke-dasharray:calc(var(--v) - 1) 100;stroke-dashoffset:calc(var(--o)*-1);animation:dn .6s calc(var(--i)*.35s) ease-out backwards}@keyframes dn{from{stroke-dasharray:0 100}}.donut ul{list-style:none;margin:0;padding:0;font-weight:700;display:grid;gap:.5em}.donut li{display:grid;grid-template-columns:16px 1fr auto;gap:.5em;align-items:center}.donut li i{height:16px;border-radius:4px}`, root => {
    const data = [["걸어서", 52, "var(--a)"], ["버스", 31, "var(--b)"], ["자동차", 17, "color-mix(in srgb,var(--ink) 45%,var(--bg))"]];
    root.querySelectorAll(".donut .plot").forEach(p => {
      let o = 0;
      p.innerHTML = `<svg viewBox="0 0 42 42" role="img" aria-label="${data.map(d => `${d[0]} ${d[1]}%`).join(", ")}">${data.map(([, v, c], i) => { const s = `<circle cx="21" cy="21" r="15.9155" pathLength="100" style="--v:${v};--o:${o};--i:${i};stroke:${c};stroke-width:8"/>`; o += v; return s; }).join("")}</svg><ul>${data.map(([n, v, c]) => `<li><i style="background:${c}"></i>${n}<span>${v}%</span></li>`).join("")}</ul>`;
    });
  }),
  g("gauge", "반원 눈금", "점수, 만족도", "반원 눈금이 차오르면서 가운데 숫자도 함께 올라가게 해 줘.", "만족도", `.gauge{text-align:center}.gauge path{fill:none;stroke-width:22;stroke-linecap:round;stroke:color-mix(in srgb,var(--ink) 20%,var(--bg))}.gauge .v{stroke:var(--a);stroke-dasharray:calc(var(--v)*1px) 1px;animation:gg 1.4s cubic-bezier(.2,.8,.2,1) backwards}@keyframes gg{from{stroke-dasharray:0 1px}}.gauge text{font-size:54px;font-weight:900}.gauge .s{font-size:15px;font-weight:700}`, root => {
    const value = 86, max = 100;
    root.querySelectorAll(".gauge .plot").forEach(p => {
      p.innerHTML = `<svg viewBox="0 0 240 138" role="img" aria-label="${max}점 만점에 ${value}점"><path pathLength="1" d="M22 120a98 98 0 0 1 196 0"/><path class="v" pathLength="1" style="--v:${value / max}" d="M22 120a98 98 0 0 1 196 0"/><text x="120" y="112" text-anchor="middle">${value}</text><text class="s" x="120" y="134" text-anchor="middle">100점 만점</text></svg>`;
      const t = p.querySelector("text"), t0 = performance.now();
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      (function go(now) { const k = Math.min(1, (now - t0) / 1400); t.textContent = Math.round(value * (1 - (1 - k) ** 4)); if (k < 1 && p.isConnected) requestAnimationFrame(go); })(t0);
    });
  }),
  g("rings", "겹친 고리", "하루 목표 여러 개", "고리 세 개가 겹쳐 있고 저마다 달성한 만큼 그려지게 해 줘.", "오늘 채운 것", `.rings .plot{display:grid;grid-template-columns:1.1fr 1fr;gap:1.2em;align-items:center}.rings svg{transform:rotate(-90deg)}.rings circle{fill:none;stroke-width:11;stroke:color-mix(in srgb,var(--c) 22%,var(--bg))}.rings .v{stroke:var(--c);stroke-linecap:round;stroke-dasharray:calc(var(--v)*1px) 1px;animation:ri 1.2s calc(var(--i)*.15s) cubic-bezier(.2,.8,.2,1) backwards}@keyframes ri{from{stroke-dasharray:0 1px}}.rings ul{list-style:none;margin:0;padding:0;font-weight:700;display:grid;gap:.5em}.rings li::before{content:"";display:inline-block;width:13px;height:13px;border-radius:50%;background:var(--c);margin-right:.5em}`, root => {
    const data = [["걷기", .82, "var(--a)"], ["물 마시기", .6, "var(--b)"], ["읽기", .95, "var(--ink)"]];
    root.querySelectorAll(".rings .plot").forEach(p => {
      p.innerHTML = `<svg viewBox="0 0 120 120" role="img" aria-label="${data.map(d => `${d[0]} ${Math.round(d[1] * 100)}%`).join(", ")}">${data.map(([, v, c], i) => `<g style="--c:${c};--v:${v};--i:${i}"><circle cx="60" cy="60" r="${52 - i * 14}"/><circle class="v" pathLength="1" cx="60" cy="60" r="${52 - i * 14}"/></g>`).join("")}</svg><ul>${data.map(([n, v, c]) => `<li style="--c:${c}">${n} ${Math.round(v * 100)}%</li>`).join("")}</ul>`;
    });
  }),
  g("water", "물 차오르기", "모금, 저장 공간", "동그란 병 안에 물이 출렁이며 차오르게 해 줘.", "올해 목표의 64%", `.water{text-align:center}.water .plot{position:relative;width:190px;height:190px;margin:auto;border-radius:50%;border:7px solid var(--a);overflow:hidden;isolation:isolate}.water svg{position:absolute;left:0;bottom:0;width:200%;height:calc(var(--v)*100% + 12px);animation:wt 2.6s linear infinite,wu 1.8s cubic-bezier(.2,.8,.2,1) backwards}.water path{fill:var(--a);opacity:.75}@keyframes wt{to{transform:translateX(-50%)}}@keyframes wu{from{height:0}}.water b{position:absolute;inset:0;display:grid;place-items:center;font-size:2.8em;font-weight:900;z-index:2}`, root => {
    const value = .64;
    root.querySelectorAll(".water .plot").forEach(p => {
      p.style.setProperty("--v", value);
      p.innerHTML = `<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q50 0 100 8T200 8T300 8T400 8V100H0z"/></svg><b>${Math.round(value * 100)}%</b>`;
    });
  }),
  g("strip", "한 줄로 나눈 비율", "찬반, 예산", "한 줄 막대를 비율대로 나누고 왼쪽부터 밀려 나오게 해 줘.", "예산의 절반을 책에 씁니다", `.strip .plot{display:flex;gap:3px;height:74px;clip-path:inset(0 0 -60px 0);animation:sp 1.1s cubic-bezier(.5,0,.2,1) backwards;margin-bottom:2.2em}@keyframes sp{from{clip-path:inset(0 100% -60px 0)}}.strip .plot div{flex:var(--v);background:var(--c);border-radius:6px;position:relative;display:grid;place-items:center;font-weight:900;font-size:1.3em;color:var(--t)}.strip span{position:absolute;top:calc(100% + 6px);left:2px;font-size:.72em;font-weight:700;color:var(--ink);white-space:nowrap}`, root => {
    const data = [["책", 50, "var(--a)", "#14120f"], ["행사", 30, "var(--b)", "#14120f"], ["시설", 20, "color-mix(in srgb,var(--ink) 45%,var(--bg))", "#fff"]];
    root.querySelectorAll(".strip .plot").forEach(p => {
      p.innerHTML = data.map(([n, v, c, t]) => `<div style="--v:${v};--c:${c};--t:${t}">${v}%<span>${n}</span></div>`).join("");
    });
  }),
  g("radar", "거미줄 그래프", "능력, 특징", "여러 항목을 거미줄 모양에 그리고 가운데에서 바깥으로 펼쳐지게 해 줘.", "이 책의 특징", `.radar polygon{fill:none;stroke:color-mix(in srgb,var(--ink) 28%,transparent);stroke-width:1.5}.radar .v{fill:color-mix(in srgb,var(--a) 35%,transparent);stroke:var(--a);stroke-width:4;stroke-linejoin:round;transform-origin:150px 112px;animation:rd .9s cubic-bezier(.2,.9,.3,1.2) backwards}@keyframes rd{from{transform:scale(0)}}.radar text{font-size:15px}`, root => {
    const data = [["재미", .9], ["깊이", .7], ["그림", .95], ["길이", .45], ["쉬움", .8]], cx = 150, cy = 112, R = 86;
    const at = (i, r) => { const a = i / data.length * 2 * Math.PI - Math.PI / 2; return [cx + Math.cos(a) * R * r, cy + Math.sin(a) * R * r]; };
    root.querySelectorAll(".radar .plot").forEach(p => {
      p.innerHTML = `<svg viewBox="0 0 300 220" role="img" aria-label="${data.map(d => `${d[0]} ${d[1] * 100}점`).join(", ")}">${[1, .66, .33].map(r => `<polygon points="${data.map((_, i) => at(i, r)).join(" ")}"/>`).join("")}<polygon class="v" points="${data.map((d, i) => at(i, d[1])).join(" ")}"/>${data.map((d, i) => { const [x, y] = at(i, 1.17); return `<text x="${x}" y="${y + 5}" text-anchor="${Math.abs(x - cx) < 9 ? "middle" : x > cx ? "start" : "end"}">${d[0]}</text>`; }).join("")}</svg>`;
    });
  })
]}],
tips: [["제목에 결론을 적기", "‘월별 대출 현황’보다 ‘금요일에 가장 많이 빌려 갔습니다’가 한 번에 읽힙니다."], ["강조는 하나만", "가장 중요한 막대나 선만 색을 넣고 나머지는 회색으로 두세요."], ["막대는 0부터", "바닥을 잘라 내면 작은 차이가 크게 보여 오해를 부릅니다."], ["움직임은 한 번만", "그래프가 계속 움직이면 값을 읽기 어렵습니다. 처음 보일 때 한 번이면 충분합니다."]]
});
}
