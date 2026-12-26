/* 도구함: 효과 목록, 상세, 찾기, 프롬프트 만들기 */
const GROUPS = [
  { n: "움직임", m: [["text", "글자 효과"], ["cursor", "마우스 효과"], ["scroll", "스크롤 효과"], ["backdrop", "배경 효과"], ["cards", "카드 효과"], ["party", "축하·알림"], ["icons", "로딩 아이콘"], ["loading", "로딩 화면"]] },
  { n: "구성 요소", m: [["buttons", "버튼·입력칸"], ["popups", "팝업·메뉴"], ["carousel", "캐러셀"], ["charts", "움직이는 그래프"], ["states", "상태 화면"], ["start", "시작과 로그인"]] },
  { n: "디자인", m: [["fonts", "한글 글꼴"], ["colors", "색 조합"], ["terms", "용어 사전"]] }];
const MENU = Object.fromEntries(GROUPS.flatMap(g => g.m.map(x => [x[0], { n: x[1], g: g.n }])));
const FXM = ["text", "cursor", "buttons", "cards", "popups", "charts", "party", "scroll", "loading", "carousel", "backdrop", "icons", "states", "start"];

const App = (() => {
  const $ = i => document.getElementById(i), esc = Catalog.esc, calm = matchMedia("(prefers-reduced-motion:reduce)");
  const ALIAS = { "cursor:photo": "이미지 트레일", "cursor:comet": "트레일 꼬리", "cursor:rainbow": "트레일 리본", "cursor:echo": "고스트 잔상", "cursor:dust": "요정 가루 파티클", "cursor:invert": "블렌드 모드 반전", "cursor:goo": "구이 gooey", "cursor:lens": "확대 렌즈", "cursor:target": "타깃 브래킷", "cursor:snap": "마그네틱 자석", "cursor:name": "멀티플레이어 협업", "cursor:ring": "커스텀 커서", "cursor:xray": "엑스레이", "cursor:scratch": "스크래치 복권", "cursor:weight": "가변 글꼴", "cursor:peek": "호버 이미지", "cursor:click": "클릭 스파크", "cursor:duck": "펫 캐릭터",
    "popups:modal": "모달 팝업 다이얼로그 레이어", "popups:sheet": "바텀시트 모달", "popups:drawer": "드로어 사이드바 사이드메뉴", "popups:drop": "드롭다운", "popups:burger": "햄버거 메뉴", "popups:palette": "커맨드 팔레트 단축키", "popups:acc": "아코디언 faq", "popups:tip": "툴팁", "popups:danger": "삭제 확인창", "popups:photo": "라이트박스", "popups:notice": "팝업 공지", "popups:mega": "메가메뉴", "popups:tour": "온보딩 튜토리얼", "popups:tabs": "탭 메뉴",
    "party:pop": "컨페티 꽃가루 폭죽", "party:rain": "컨페티 꽃가루", "party:fire": "폭죽", "party:toast": "토스트 스낵바", "party:undo": "토스트 스낵바", "party:stack": "토스트", "party:badge": "뱃지 알림수",
    "scroll:parallax": "패럴랙스", "scroll:up": "페이드인 등장", "scroll:bar": "진행바 프로그레스", "scroll:hide": "헤더 숨기기", "scroll:shrink": "헤더", "scroll:pin": "스티키 고정", "scroll:count": "카운터 카운트업", "scroll:horizon": "가로 스크롤", "scroll:snap": "스냅", "scroll:top": "탑버튼 맨위로",
    "buttons:switch": "토글", "buttons:night": "다크모드 토글", "buttons:ripple": "리플", "buttons:seg": "세그먼트 탭", "buttons:star": "별점 평점", "buttons:code": "otp 인증번호", "buttons:drop": "업로드 드래그", "buttons:fab": "플로팅 버튼", "buttons:like": "좋아요 하트", "buttons:range": "슬라이더", "buttons:num": "수량", "buttons:tags": "태그", "buttons:float": "플로팅 라벨", "buttons:magnet": "마그네틱",
    "backdrop:flow": "그라데이션", "backdrop:mesh": "메시 그라데이션", "backdrop:net": "파티클", "backdrop:star": "별 우주", "backdrop:grid": "그리드 격자", "backdrop:paper": "노이즈 그레인", "backdrop:light": "스포트라이트",
    "cards:tilt": "3d 틸트", "cards:flip": "플립", "cards:compare": "비포 애프터 전후", "cards:holo": "홀로그램", "cards:lift": "호버", "cards:zoom": "호버",
    "charts:bars": "막대그래프", "charts:line": "꺾은선그래프 선그래프", "charts:donut": "원그래프 파이차트 도넛차트", "charts:grass": "잔디 깃허브 히트맵", "charts:radar": "레이더 방사형", "charts:gauge": "게이지", "charts:area": "영역그래프", "charts:race": "바 차트 레이스",
    "states:e404": "404 낫파운드", "states:e500": "500 서버오류", "states:maintain": "점검중", "states:soon": "커밍순 준비중", "states:soldout": "품절", "icons:ring": "스피너 로딩", "icons:spark": "클로드", "loading:card": "스켈레톤", "loading:doc": "스켈레톤", "loading:list": "스켈레톤", "loading:bar": "프로그레스바 진행률", "carousel:slide": "슬라이더 배너", "carousel:marquee": "마퀴 로고 띠", "text:count": "카운트업", "text:type": "타이핑 타자기", "text:shimmer": "반짝임 클로드코드", "text:gradient": "그라데이션" };
  /* 미리보기 색: 강조, 둘째, 글자, 바탕 */
  const DARK = { a: "#ffb224", b: "#4cc2ff", ink: "#eceef2", bg: "#16181c" }, LIGHT = { a: "#c2410c", b: "#0b6bcb", ink: "#16181c", bg: "#eef0f3" };
  const VARS = [["a", "강조색"], ["b", "둘째 색"], ["ink", "글자색"], ["bg", "배경"]];
  const STACK = { auto: "프로젝트를 먼저 살펴보고 이미 쓰는 프레임워크와 스타일 방식에 맞춰 줘", html: "HTML, CSS, 자바스크립트만 써서 파일 하나로 열어 볼 수 있게 해 줘", react: "React 컴포넌트로 만들고 이벤트와 타이머는 useEffect에서 정리해 줘", vue: "Vue 단일 파일 컴포넌트로 만들고 이벤트와 타이머는 onBeforeUnmount에서 정리해 줘" };
  const SUN = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.500 12h2M19.5 12h2M5.3 5.3l1.400 1.400M17.3 17.3l1.400 1.400M18.700 5.3l-1.400 1.400M6.700 17.3l-1.400 1.400"/></svg>`.replace(/(\.\d)00\b/g, "$1");
  const MARK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 4h11a1 1 0 0 1 1 1v15.500L12 16l-6.500 4.500V5a1 1 0 0 1 1-1z"/></svg>`.replace(/(\.\d)00\b/g, "$1");

  const COPY = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>`;

  /* ── 효과 모으기 ── */
  const ALL = [];
  const PRE = { text: "fx", icons: "icon", loading: "load", carousel: "car" };
  function collect() {
    for (const m of FXM) {
      const o = Catalog.views[m];
      if (o) for (const f of o.fams) for (const x of f.items) ALL.push({ m, id: x.id, n: x.n, u: x.u, p: x.p, f: f.n, fd: f.d, js: !!x.j, pick: f });
      else for (const x of FIND) if (x.m === m) ALL.push({ ...x, n: x.n.replace(/ 아이콘$/, ""), f: x.f || "전체", js: true,
        p: x.p || (m === "text" ? `글자에 ‘${x.n}’ 효과를 넣어 줘.` : `기다리는 동안 문구 앞에서 ‘${x.n.replace(/ 아이콘$/, "")}’ 모양 아이콘이 계속 움직이게 해 줘.`) });
    }
    for (const x of ALL) { x.key = `${x.m}/${x.id}`; x.en = EN[x.m][x.id]; x.cart = `${PRE[x.m] || x.m}:${x.id}`; x.how = (HOW[x.m][x.id] || "").split("|"); if (x.shape) x.how = [...x.how, "자리는 움직이지 않고 밝은 띠만 왼쪽에서 오른쪽으로 1.7초마다 지나간다"]; x.grp = { text: "글자 효과", icons: "로딩 아이콘", loading: "로딩 화면", carousel: "캐러셀" }[x.m] || Catalog.views[x.m].group; }
    /* 전체 화면은 메뉴를 번갈아 보여 줍니다 */
    const by = FXM.map(m => ALL.filter(x => x.m === m)); MIX.length = 0;
    const first = ["buttons/hold", "carousel/coverflow", "party/pop", "text/jelly", "charts/bars", "cards/holo", "backdrop/floor", "popups/palette", "loading/write", "cursor/photo", "cursor/target", "cursor/rainbow"].map(k => ALL.find(x => x.key === k));
    MIX.push(...first);
    for (let i = 0; i < 50; i++) for (const l of by) if (l[i] && !first.includes(l[i])) MIX.push(l[i]);
  }
  const MIX = [], get = k => ALL.find(x => x.key === k);

  /* ── 프롬프트 ── */
  const set = Object.assign({ stack: "auto", code: false }, Cart.store("ask") || {});
  const keep = () => Cart.store("ask", set);
  function rules(x) {
    const c = CARE[x.m];
    return { care: [...c[0], "움직임 줄이기(prefers-reduced-motion)를 켠 사람에게는 움직임 없이 끝 상태만 보여 준다"], check: [...c[1], "390px 휴대폰 너비에서 옆으로 밀리지 않는다", "콘솔에 오류가 없다"] };
  }
  function prompt(x, o = {}) {
    const { care, check } = rules(x), li = (a, b = "- ") => a.map(t => b + t).join("\n");
    const aim = [x.p, `넣을 곳: ${o.place || `아직 정하지 않았어. 어울리는 자리(${x.u})를 찾아서 먼저 물어봐 줘`}`]; if (o.word) aim.push(`들어갈 글: “${o.word}”`);
    const fit = [STACK[set.stack], o.cols ? `색: ${VARS.map(([k, n]) => `${n} ${o.cols[k]}`).join(", ")}` : "색, 글꼴, 모서리 둥글기는 프로젝트에서 이미 쓰는 값을 따라 줘", "시간, 거리, 색은 나중에 바꾸기 쉽게 CSS 변수로 한곳에 모아 줘", "새 라이브러리는 꼭 필요할 때만 쓰고, 쓰기 전에 먼저 물어봐 줘"];
    const code = set.code ? codeOf(x, o.cols || LIGHT) : "";
    return `‘${x.n}(${x.en})’ 효과를 넣어 줘.\n\n## 원하는 것\n${li(aim)}\n\n## 이렇게 움직인다\n${li(x.how)}\n\n## 만들 때\n- AGENTS.md나 CLAUDE.md가 있으면 그 규칙부터 따라 줘\n${li(fit)}\n- 이 효과에 필요한 파일만 고치고 나머지 코드는 그대로 둬\n\n## 꼭 지킬 것\n${li(care)}\n\n## 다 되면 확인해 줘\n${li(check, "- [ ] ")}\n- [ ] 빌드와 기존 검사를 실행해 통과한다\n\n마지막에 바꾼 파일과, 시간·거리를 조절하는 곳을 짧게 알려 줘.${code ? `\n\n## 참고 코드\n움직임은 이 코드를 기준으로 하고, 작성 방식은 프로젝트에 맞춰 고쳐 써 줘.\n\n\`\`\`html\n${code}\n\`\`\`` : ""}`;
  }
  function codeOf(x, pal) {
    if (Catalog.views[x.m]) return Catalog.code(x.m, x.id, pal);
    if (x.m === "text") return `<span data-fx="${x.id}" style="color:${pal.ink}; --fx-accent:${pal.a}">${esc(x.s)}</span>`;
    if (x.m === "icons") return `<span data-fx-icon="${x.id}" style="color:${pal.a}"></span>\n<span data-fx="shimmer">답을 준비하는 중</span>`;
    if (x.m === "loading") return LoadCode(x.id);
    return `<div data-fx-carousel="${x.id}" data-fx-auto="3" aria-label="사진 넘겨 보기">\n${[1, 2, 3, 4, 5, 6].map(i => `  <img src="사진${i}.jpg" alt="사진 설명">`).join("\n")}\n</div>`;
  }
  const LIB = { text: ["textfx"], icons: ["textfx-icons"], loading: ["textfx-loading"], carousel: ["textfx-carousel"] };
  const item = x => ({ id: x.cart, group: x.grp, label: x.n, say: `${x.n}(${x.en}): ${x.p} ${x.how.join(". ")}.` });

  /* ── 미리보기 ── */
  function mount(box, x, pal, big, word) {
    unmount(box);
    const h = document.createElement("div"); h.className = "hs"; box.prepend(h);
    box.style.background = pal.bg; box.classList.toggle("lt", pal === LIGHT); if (x.id === "panels") box.style.setProperty("--fx-h", big ? "min(44vh,400px)" : "190px");
    if (Catalog.views[x.m]) return Catalog.tile(h, x.m, x.id, pal, big);
    const e = document.createElement("div"); h.append(e);
    e.className = "mt " + { text: "tx", icons: "ic2", loading: "ld", carousel: "cr" }[x.m]; e.style.cssText = `color:${pal.ink};--fx-accent:${x.m === "text" && ["shimmer", "pulse"].includes(x.id) ? pal.ink : x.id === "neon" ? "#ff3d8b" : pal.a}`;
    if (x.m === "text") { const s = document.createElement("span"); s.dataset.fx = x.id; if (x.once) s.dataset.fxLoop = "1.6"; s.textContent = word || x.s; e.append(s); TextFX.scan(e); }
    else if (x.m === "icons") { e.innerHTML = `<span data-fx-icon="${x.id}" style="color:${pal.a}"></span>${big ? `<span data-fx="shimmer" style="font-size:22px;font-weight:600;color:${pal.ink}">${esc(word || "답을 준비하는 중")}</span>` : ""}`; FXIcons.scan(e); if (big) TextFX.scan(e); }
    else if (x.m === "loading") { const d = document.createElement("div"); e.append(d); LoadTile(d, x.id); FXLoad.scan(e); }
    else { const n = x.id === "panels" ? 4 : 6; e.innerHTML = `<div data-fx-carousel="${x.id}" data-fx-auto="${["ring", "wheel", "marquee"].includes(x.id) ? 2.6 : 2}"${big ? "" : ' data-fx-controls="none"'} aria-label="${x.n}" style="--fx-round:10px">${Array.from({ length: n }, (_, i) => `<div>${CarouselPic(i)}</div>`).join("")}</div>`; FXCarousel.scan(e); }
  }
  function unmount(box) { box.querySelector(":scope>.hs")?.remove(); }
  /* 처음에는 모두 어두운 바탕이고, 해 모양 단추로 밝게 봅니다 */
  const light = new Set();
  const io = new IntersectionObserver(l => l.forEach(({ target: t, isIntersecting: on }) => {
    if (on && !t.live) { t.live = true; mount(t, get(t.dataset.k), light.has(t.dataset.k) ? LIGHT : DARK); }
    else if (!on && t.live) { t.live = false; unmount(t); }
  }), { rootMargin: "120px" });
  const card = x => `<li class="card" data-key="${x.key}"><div class="pv" data-k="${x.key}"></div><div class="ct"><a href="#${x.key}">${x.n}<small lang="en">${x.en}</small></a><button class="bk" data-cart="${x.cart}" aria-label="${x.n} 스크랩" aria-pressed="false">${MARK}</button><button class="cpy" data-copy aria-label="${x.n} 프롬프트 복사">${COPY}</button></div></li>`;
  function cards(ul, list) { ul.querySelectorAll(".pv").forEach(p => io.unobserve(p)); ul.innerHTML = list.map(card).join(""); ul.querySelectorAll(".pv").forEach(p => io.observe(p)); Cart.refresh(); mark(); }

  /* ── 효과 통 ── */
  let at = "", fam = "", cur = null, shown = [];
  /* 섬네일 크기와 바탕은 도구 띠에서 정합니다 */
  const tools = () => `<div class="tools"><button class="sun" aria-pressed="${lightAll}">${SUN}<span>밝은 바탕</span></button><label class="size">크기<input type="range" min="140" max="320" step="10" value="${thumb}" aria-label="섬네일 크기"></label></div>`;
  let lightAll = false, thumb = +Cart.store("thumb") || 150;
  function head(title, count, chips, list) {
    shown = list;
    $("v-list").innerHTML = `<div class="bar"><h1>${title}${count === "" ? "" : `<span>${count}</span>`}</h1>${tools()}</div>${chips ? `<div class="chips" id="lc">${chips}</div>` : ""}<ul id="more"></ul><ul class="grid" id="lg" style="--thumb:${thumb}px"></ul>`;
    $("v-list").scrollTop = 0;
    cards($("lg"), list);
    $("v-list").querySelector(".size input").oninput = e => { thumb = +e.target.value; $("lg").style.setProperty("--thumb", thumb + "px"); Cart.store("thumb", thumb); };
    $("v-list").querySelector(".tools .sun").onclick = e => {
      lightAll = !lightAll; e.currentTarget.setAttribute("aria-pressed", lightAll); light.clear();
      if (lightAll) ALL.forEach(x => light.add(x.key));
      $("lg").querySelectorAll(".pv").forEach(p => { if (p.live) mount(p, get(p.dataset.k), lightAll ? LIGHT : DARK); });
      if (cur) detail(cur);
    };
  }
  const stacks = () => [["auto", "알아서 맞추기"], ["html", "HTML 파일"], ["react", "React"], ["vue", "Vue"]].map(([v, n]) => `<option value="${v}"${set.stack === v ? " selected" : ""}>${n}</option>`).join("");
  function list(m) {
    at = m; fam = "";
    if (m === "all") return head("전체 효과", ALL.length, "", MIX);
    const l = ALL.filter(x => x.m === m), fs = [...new Set(l.map(x => x.f))];
    head(MENU[m].n, l.length, fs.length > 1 ? ["전체", ...fs].map((f, i) => `<button data-f="${i ? f : ""}" aria-pressed="${!i}">${f}</button>`).join("") : "", l);
  }

  /* ── 모니터 ── */
  function mark() {
    document.querySelectorAll("#panel .card").forEach(c => c.classList.toggle("sel", !!cur && c.dataset.key === cur.key));
  }
  const ARW = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  function detail(x) {
    const words = x.m === "text" || x.m === "icons", old = cur === x;
    cur = x;
    const o = { place: "", word: "", cols: null }; let lt = light.has(x.key), pal = lt ? LIGHT : DARK;
    const row = shown.includes(x) ? shown : ALL.filter(y => y.m === x.m), i = row.indexOf(x), go = d => row[(i + d + row.length) % row.length];
    $("v-item").innerHTML = `<div class="it"><a class="rb back" href="#${at === "find" || at === "saved" ? at : at || x.m}" aria-label="목록으로 돌아가기">${ARW("M15 5l-7 7 7 7")}</a><h2>${x.n}<span lang="en">${x.en}</span></h2></div>
<div class="stg"><div class="pv${old ? "" : " wipe"}"></div><div class="trans"><a class="rb pn1" href="#${go(-1).key}" aria-label="이전 효과: ${go(-1).n}">${ARW("M15 5l-7 7 7 7")}</a><span class="no">${i + 1} / ${row.length}</span><a class="rb pn2" href="#${go(1).key}" aria-label="다음 효과: ${go(1).n}">${ARW("M9 5l7 7-7 7")}</a><button class="sun" aria-label="밝은 바탕으로 보기" aria-pressed="${lt}">${SUN}</button><button class="bk" data-cart="${x.cart}" aria-label="${x.n} 스크랩" aria-pressed="false">${MARK}</button></div></div>
<div class="pr"><div class="op"><label>어디에 넣을까요<input type="text" id="ipl" placeholder="예: 첫 화면의 신청하기 단추" maxlength="80"></label>${words ? `<label>넣을 글<input type="text" id="iwd" placeholder="${esc(x.s || "답을 준비하는 중")}" maxlength="60"></label>` : ""}<label>만드는 방식<select id="ist">${stacks()}</select></label></div>
<details class="opt"><summary>색과 옵션</summary><div class="cols">${VARS.map(([k, n]) => `<label><input type="color" data-v="${k}" value="${pal[k]}">${n}</label>`).join("")}</div><label class="ck"><input type="checkbox" id="icd"${set.code ? " checked" : ""}>참고 코드도 함께 넣기</label></details>
<pre class="ptx" id="ipt" tabindex="0" aria-label="복사될 프롬프트"></pre></div>
<div class="go"><button class="wide" id="icp">Copy prompt</button></div>`;
    const v = $("v-item"), box = v.querySelector(".stg .pv"), q = s => v.querySelector(s);
    const text = () => { $("ipt").textContent = prompt(x, o); };
    const show = () => mount(box, x, pal, true, o.word);
    show(); text(); Cart.refresh(); mark();
    $("ipl").oninput = e => { o.place = e.target.value.trim(); text(); };
    if (words) $("iwd").oninput = e => { o.word = e.target.value.trim(); text(); show(); };
    $("ist").onchange = e => { set.stack = e.target.value; keep(); text(); };
    $("icd").onchange = e => { set.code = e.target.checked; keep(); text(); };
    q(".cols").oninput = e => { pal = { ...pal, [e.target.dataset.v]: e.target.value }; o.cols = pal; text(); show(); };
    $("icp").onclick = e => Cart.copy(e.currentTarget, prompt(x, o));
    q(".trans .bk").onclick = () => { Cart.toggle(item(x)); if (!$("v-saved").hidden) saved(); };
    q(".trans .sun").onclick = e => { lt = !lt; lt ? light.add(x.key) : light.delete(x.key); pal = lt ? LIGHT : DARK; e.currentTarget.setAttribute("aria-pressed", lt); o.cols = null; v.querySelectorAll(".cols input").forEach(i => { i.value = pal[i.dataset.v]; }); text(); show(); };
  }

  /* ── 찾기 ── */
  const flat = s => s.replace(/[\s·]/g, "");
  let pool;
  function search(s) {
    pool ??= [...ALL.map(x => ({ x, m: x.m, n: x.n, a: [x.n, x.en, x.u, x.id, ALIAS[`${x.m}:${x.id}`] || "", MENU[x.m].n, x.m === "cursor" ? "커서 포인터 mouse" : ""].join(" ").toLowerCase(), b: (x.f + " " + x.p).toLowerCase() })), ...FIND.filter(y => !FXM.includes(y.m)).map(y => ({ y, m: y.m, n: y.n, a: [y.n, y.u, y.id, MENU[y.m].n].join(" ").toLowerCase(), b: (y.k || "").toLowerCase() }))];
    const one = flat(s.toLowerCase()), w = s.trim().toLowerCase().split(/\s+/);
    if (!one) return [];
    return pool.map(e => { const n = flat(e.n.toLowerCase()), a = flat(e.a); return [n === one ? 100 : n.startsWith(one) ? 80 : n.includes(one) ? 60 : a.includes(one) ? 45 : w.every(t => a.includes(t)) ? 35 : w.every(t => (a + flat(e.b)).includes(t)) ? 12 : 0, e]; }).filter(e => e[0]).sort((p, q) => q[0] - p[0]).map(e => e[1]);
  }
  let next = null, back = "#all";
  function results() {
    const s = $("aq").value.trim(), r = search(s), l = r.filter(e => e.x).map(e => e.x), t = r.filter(e => e.y).map(e => e.y).slice(0, 9);
    at = "find";
    head(`‘${esc(s)}’`, l.length, "", l.slice(0, 48));
    if (!r.length) $("more").innerHTML = "<li style='color:var(--mute)'>‘알림’, ‘숫자’처럼 짧은 말로 다시 찾아보세요. 맞는 것이 없습니다.</li>"; else
    $("more").innerHTML = t.map((y, i) => `<li><button data-y="${i}"><b>${esc(y.n)}</b><small>${MENU[y.m].n}, ${esc(y.u)}</small></button></li>`).join("");
    $("more").onclick = e => { const b = e.target.closest("button"); if (!b) return; const y = t[b.dataset.y]; next = y.go || null; location.hash = y.m; };
  }

  /* ── 주소에 맞는 화면 ── */
  const OLD = ["fonts", "colors", "terms"];
  let y0 = 0, was = "";
  const wideScreen = matchMedia("(min-width:900px)");
  function view(first) {
    let h = location.hash.slice(1), x;
    if (h.startsWith("lab/")) h = h.slice(4);
    if (h.includes("/")) x = get(h);
    if (!x && h !== "saved" && h !== "find" && !MENU[h]) h = "all";
    if (h === "find" && !$("aq").value.trim()) h = "all";
    if (h !== "find" && !x) $("aq").value = "";
    const design = !x && OLD.includes(h), page = x ? "item" : design || h === "saved" ? h : "list";
    const gallery = page === "item" || page === "list";
    /* 고른 효과가 지금 통에 있으면 통은 그대로 둡니다 */
    if (x && !shown.includes(x)) list(x.m);
    if (page === "list") { if (h === "find") results(); else if (at !== h) list(h); }
    document.querySelectorAll("#panel>main").forEach(m => { m.hidden = gallery ? !(m.id === "v-list" || m.id === "v-item") : m.id !== "v-" + page; });
    $("labbar").hidden = true;
    $("app").classList.toggle("viewing", !!x);
    $("app").classList.toggle("solo", !gallery);
    if (gallery) detail(x || (shown.includes(cur) ? cur : shown[0]) || ALL[0]);
    else { $("v-item").textContent = ""; cur = null; }
    if (h === "saved") saved();
    if (["fonts", "colors"].includes(h)) loadPairFonts();
    ({ colors: () => drawColors(), })[h]?.();
    const on = x ? x.m : h;
    document.querySelectorAll("#side a").forEach(a => { a.hash === "#" + on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    document.title = (x ? x.n + " | " : MENU[on] ? MENU[on].n + " | " : "") + "LJH's Design Stuff";
    side(false);
    if (x && wideScreen.matches) $("lg")?.querySelector(".card.sel")?.scrollIntoView({ block: "nearest" });
    if (!wideScreen.matches && !first) scrollTo(0, x ? 0 : y0);
    else if (!gallery) { scrollTo(0, 0); $("v-" + page).scrollTop = 0; }
    was = h; const f = next; next = null; if (f) f();
    if (h !== "find") back = "#" + h;
  }
  function saved() { cards($("sg"), Cart.items.map(i => ALL.find(x => x.cart === i.id)).filter(Boolean)); }
  function side(on) { $("side").classList.toggle("on", on); $("veil").hidden = !on; $("mopen").setAttribute("aria-expanded", on); }

  function start() {
    collect();
    /* 예전에 담은 효과의 글을 새 설명으로 바꿉니다 */
    for (const i of Cart.items) { const x = ALL.find(y => y.cart === i.id); if (x) Cart.update(item(x)); }
    $("side").innerHTML = `<nav aria-label="둘러보기"><a href="#all">전체 효과<i>${ALL.length}</i></a><a href="#saved">스크랩<i data-n></i></a></nav>` + GROUPS.map(g => `<nav aria-label="${g.n}"><details open><summary>${g.n}</summary>${g.m.map(([k, n]) => `<a href="#${k}">${n}<i>${ALL.filter(x => x.m === k).length || ""}</i></a>`).join("")}</details></nav>`).join("");
    /* 글꼴, 색, 조절 화면: 프롬프트를 앞에 두고 코드는 접어 둡니다 */
    for (const [c, p] of [["fcode", "fsay"], ["ccode", "csay"], ["code", "fxsay"], ["icode", "icsay"], ["lcode", "lsay"], ["kcode", "ksay"]]) {
      const pre = $(c)?.closest("pre"), say = $(p); if (!pre || !say) continue;
      const box = document.createElement("details"); box.className = "code"; box.innerHTML = "<summary>코드로 보기</summary>";
      const acts = say.closest(".acts"); acts.style.marginTop = "18px"; acts.after(box); box.append(pre);
      const cp = [...acts.children].find(b => b.textContent.trim() === "코드 복사"); if (cp) box.append(cp);
      say.classList.add("main"); acts.prepend(say);
    }
    /* 글꼴, 색 화면도 왼쪽은 통, 오른쪽은 모니터로 나눕니다 */
    for (const [id, stage] of [["v-fonts", "fstage"], ["v-colors", "cstage"]]) {
      const v = $(id), bin = document.createElement("div"), mon = document.createElement("div"); bin.className = "d-bin"; mon.className = "d-mon";
      const panel = $(stage), ctl = panel.nextElementSibling; mon.append(panel, ctl);
      bin.append(...[...v.children].filter(c => c !== mon)); v.append(bin, mon); v.classList.add("split");
      /* 복사 단추는 효과 화면처럼 모니터 아래에 붙입니다 */
      const say = $(id === "v-fonts" ? "fsay" : "csay"), foot = document.createElement("div"); foot.className = "go"; say.textContent = "Copy prompt"; say.className = "wide"; foot.append(say); mon.append(foot);
    }
    const short = matchMedia("(max-width:899px)"), hint = $("aq").placeholder, fit = () => { $("aq").placeholder = short.matches ? "효과 찾기" : hint; };
    short.addEventListener("change", fit); fit();
    Cart.refresh();
    $("mopen").onclick = () => { side(true); $("side").querySelector("a").focus(); }; $("veil").onclick = () => side(false);
    addEventListener("keydown", e => { if (e.key === "Escape" && $("side").classList.contains("on")) { side(false); $("mopen").focus(); } });
    $("side").addEventListener("click", e => { if (e.target.closest("a")) side(false); });
    $("panel").addEventListener("click", e => {
      const b = e.target.closest("button"), c = e.target.closest(".card");
      /* 자동 재생이 누른 것은 고른 것으로 치지 않습니다 */
      if (!b && c && e.target.closest(".pv")) { if (e.isTrusted) location.hash = c.dataset.key; return; }
      if (!b) return;
      if (b.dataset.f !== undefined) { fam = b.dataset.f; b.parentNode.querySelectorAll("button").forEach(z => z.setAttribute("aria-pressed", z === b)); shown = ALL.filter(x => x.m === at && (!fam || x.f === fam)); cards($("lg"), shown); return; }
      if (!c) return;
      const x = get(c.dataset.key);
      if (b.classList.contains("bk")) { Cart.toggle(item(x)); if (!$("v-saved").hidden) saved(); }
      else if (b.dataset.copy !== undefined) Cart.copy(b, prompt(x));
    });
    addEventListener("scroll", () => { if (!$("app").classList.contains("viewing")) y0 = scrollY; }, { passive: true });
    let t;
    $("aq").oninput = () => { clearTimeout(t); t = setTimeout(() => { if (!$("aq").value.trim()) { if (location.hash === "#find") location.hash = back; return; } if (location.hash === "#find") { results(); detail(shown.includes(cur) ? cur : shown[0] || cur); } else location.hash = "find"; }, 160); };
    $("finder").onsubmit = e => { e.preventDefault(); if ($("aq").value.trim()) { location.hash === "#find" ? view() : location.hash = "find"; $("aq").blur(); } };
    addEventListener("keydown", e => { if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !$("v-item").hidden && !e.target.closest("input,select,textarea,pre,.hs,.chips,#side")) document.querySelector(e.key === "ArrowLeft" ? ".pn1" : ".pn2")?.click(); });
    addEventListener("hashchange", () => view());
    view(true);
  }
  return { start, ALL, MIX, prompt, search, codeOf, set };
})();
