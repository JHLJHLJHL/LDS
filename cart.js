/* 담기: 여러 메뉴에서 고른 것을 모아 프롬프트 하나로 만듭니다.
   항목 모양 { id, group, label, say, solo }  solo면 같은 묶음에서 하나만 담깁니다 */
/* 첫 화면의 전체 찾기에 넣을 목록: { m 메뉴, id, n 이름, u 쓰임, k 찾을 말, go 고르기 } */
const FIND = [];
const Cart = (() => {
  const $ = i => document.getElementById(i);
  const ORDER = ["페이지 구성", "글꼴", "색", "글자 효과", "로딩 아이콘", "로딩 화면", "캐러셀", "스크롤 효과", "버튼·입력칸", "마우스 효과", "배경 효과", "카드 효과", "축하·알림", "팝업·메뉴", "움직이는 그래프", "상태 화면", "UI 문구", "공개 전 점검", "화면 구성", "부품", "글자", "색과 질감", "여백과 정렬", "움직임", "상태", "분위기", "작업할 때 쓰는 말"];
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
  let items = (store("cart") || []).filter(x => x && x.id && x.say);
  const bound = [];
  const has = id => items.some(x => x.id === id);

  const josa = w => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 && c % 28 ? "을" : "를"; };
  let who = "claude";
  /* 담은 것을 프롬프트 하나로: Claude는 태그로, Codex는 제목과 할 일 목록으로 나눕니다 */
  function compose() {
    const what = $("tw").value.trim() || "웹페이지", cx = who === "codex", out = [cx ? `# ${what} 만들기` : `${what}${josa(what)} 만들어 줘. 아래 내용을 모두 반영해 줘.`];
    for (const g of [...new Set([...ORDER, ...items.map(x => x.group)])]) {
      const list = items.filter(x => x.group === g), tag = g.replace(/[\s·]/g, "_");
      if (!list.length) continue;
      if (cx) out.push("", `## ${g}`, ...list.map(x => "- " + x.say)); else out.push("", `<${tag}>`, ...list.map(x => "- " + x.say), `</${tag}>`);
    }
    const keep = ["이미 있는 프로젝트라면 쓰고 있는 구조와 색, 글꼴을 먼저 살펴보고 맞춘다", "움직임은 한 화면에 두세 가지만 눈에 띄게 하고 나머지는 조용히 둔다", "움직임 줄이기(prefers-reduced-motion)를 켠 사람에게는 끝 상태만 보여 준다", "키보드만으로 쓸 수 있고 390px 휴대폰 너비에서 옆으로 밀리지 않는다"];
    if (cx) out.push("", "## 완료 조건", ...keep.map(x => "- [ ] " + x), "- [ ] 빌드와 기존 검사를 실행해 통과한다"); else out.push("", "<지킬_것>", ...keep.map(x => "- " + x), "</지킬_것>", "", "먼저 어떤 순서로 만들지 짧게 보여 준 다음 시작해 줘.");
    $("tout").value = out.join("\n");
  }
  function mark(b, on) { b.setAttribute("aria-pressed", on); if (b.classList.contains("bk")) return; b.textContent = on ? "담았음" : "담기"; }
  function refresh() {
    $("tray").hidden = !items.length; $("tnone2").hidden = !!items.length; document.querySelectorAll("[data-n]").forEach(e => { e.textContent = items.length || ""; });
    document.querySelectorAll("[data-cart]").forEach(b => mark(b, has(b.dataset.cart)));
    bound.forEach(([b, get]) => mark(b, has(get().id)));
  }
  function change() {
    store("cart", items);
    $("tpk").innerHTML = items.map(x => `<button data-drop="${esc(x.id)}" aria-label="${esc(x.label)} 빼기">${esc(x.label)} ×</button>`).join("");
    compose(); refresh();
  }
  function toggle(x) {
    items = has(x.id) ? items.filter(y => y.id !== x.id) : [...items.filter(y => !(x.solo && y.group === x.group)), x];
    change();
  }
  function update(x) { if (has(x.id)) { items = items.map(y => y.id === x.id ? x : y); change(); } }
  function bind(b, get) { bound.push([b, get]); b.addEventListener("click", () => toggle(get())); mark(b, has(get().id)); }
  async function copy(b, text) {
    const old = b.dataset.l ??= b.textContent;
    try { await navigator.clipboard.writeText(text); b.textContent = "복사했습니다"; } catch { b.textContent = "복사하지 못했습니다"; }
    setTimeout(() => b.textContent = old, 1500);
  }
  $("tray").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.drop) { items = items.filter(x => x.id !== b.dataset.drop); change(); }
    else if (b.id === "tclear") { items = []; change(); }
    else if (b.dataset.who) { who = b.dataset.who; $("tray").querySelectorAll("[data-who]").forEach(x => x.setAttribute("aria-pressed", x === b)); compose(); }
    else if (b.id === "tcopy") copy(b, $("tout").value);
  });
  $("tw").value = store("terms-what") || "";
  $("tw").oninput = () => { store("terms-what", $("tw").value); compose(); };
  change();
  return { get items() { return items; }, toggle, update, bind, refresh, has, copy, store };
})();
