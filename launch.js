/* 공개 전 점검표와 머리말 태그 만들기 */
{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/* [꼭(1) 또는 권장(0), 할 일, 확인하는 방법] */
const LIST = {
"내용": [
[1, "예시 글과 사진을 모두 바꿨다", "‘예시’, ‘000’, ‘hello@example.com’을 전체 찾기로 찾아봅니다."],
[1, "맞춤법과 띄어쓰기를 확인했다", "제목, 단추, 오류 문구까지 소리 내어 읽어 봅니다."],
[1, "연락처와 운영 시간이 맞다", "전화번호는 직접 걸어 보고 주소는 지도에서 찾아봅니다."],
[0, "없는 페이지(404) 화면이 있다", "주소 뒤에 아무 글자나 붙여 열어 봅니다."],
[0, "내용이 하나도 없을 때의 화면이 있다", "새로 가입한 사람으로 들어가 봅니다."]],
"동작": [
[1, "모든 링크와 단추가 움직인다", "메뉴, 푸터, 글 속 링크를 하나씩 눌러 봅니다."],
[1, "문의나 신청 양식이 실제로 도착한다", "직접 보내고 받은 편지함에서 확인합니다."],
[1, "잘못 적었을 때 고치는 방법이 나온다", "빈칸으로, 그리고 틀리게 적어 보내 봅니다."],
[0, "두 번 눌러도 한 번만 처리된다", "제출 단추를 빠르게 두 번 눌러 봅니다."],
[0, "뒤로 가기를 눌러도 적던 글이 남는다", "양식을 절반쯤 적고 뒤로 갔다가 돌아옵니다."],
[0, "사파리와 크롬에서 모두 열어 봤다", "아이폰 한 대, 안드로이드 한 대면 충분합니다."]],
"휴대폰": [
[1, "390px 너비에서 옆으로 밀리지 않는다", "휴대폰에서 화면을 좌우로 밀어 봅니다."],
[1, "본문 글자가 16px 이상이다", "팔을 뻗은 거리에서 읽어 봅니다."],
[1, "단추가 손가락으로 잘 눌린다", "가로세로 44px 이상인지, 서로 붙어 있지 않은지 봅니다."],
[0, "입력칸을 눌러도 화면이 확대되지 않는다", "아이폰은 입력칸 글자가 16px보다 작으면 확대합니다."],
[0, "가로로 돌려도 쓸 수 있다", "휴대폰을 옆으로 눕혀 봅니다."]],
"누구나 쓸 수 있게": [
[1, "글자와 배경의 명암비가 4.5 이상이다", "색 조합 탭에서 확인할 수 있습니다."],
[1, "사진에 대체 글이 있다", "꾸미는 사진은 alt를 비워 두고, 뜻이 있는 사진은 설명을 적습니다."],
[1, "키보드만으로 끝까지 쓸 수 있다", "Tab과 Enter로만 신청까지 해 봅니다."],
[0, "지금 고른 곳에 테두리가 보인다", "Tab을 누르며 어디에 있는지 보이는지 확인합니다."],
[0, "제목이 순서대로 있다", "h1은 한 번, 그 아래 h2, h3 순서로 씁니다."],
[0, "색만으로 알리는 곳이 없다", "화면을 흑백으로 바꿔 보아도 구별되는지 봅니다."],
[0, "움직임 줄이기를 켜면 멈춘다", "휴대폰 설정의 손쉬운 사용에서 켜 봅니다."]],
"검색과 나누기": [
[1, "페이지 제목과 설명이 있다", "아래 ‘머리말 태그 만들기’로 만들 수 있습니다."],
[1, "메신저에 붙여 넣으면 미리보기 그림이 나온다", "나에게 보내기로 주소를 보내 봅니다."],
[1, "noindex가 남아 있지 않다", "만드는 동안 검색을 막아 두었다면 공개할 때 반드시 지웁니다."],
[0, "브라우저 탭에 아이콘이 보인다", "탭을 여러 개 열고 내 사이트를 찾아봅니다."],
[0, "sitemap.xml과 robots.txt가 있다", "주소 뒤에 /sitemap.xml을 붙여 열어 봅니다."],
[0, "네이버와 구글에 사이트를 등록했다", "네이버 서치어드바이저와 구글 서치 콘솔에서 합니다."]],
"빠르기": [
[1, "큰 사진을 줄였다", "긴 쪽 1,200~1,600px, 한 장에 300KB 안팎이면 충분합니다."],
[0, "첫 화면의 큰 내용이 2.5초 안에 보인다", "PageSpeed Insights에 주소를 넣고 LCP를 봅니다."],
[0, "누르면 0.2초 안에 반응한다", "같은 곳에서 INP 값이 200ms 이하인지 봅니다."],
[0, "읽는 동안 화면이 밀리지 않는다", "사진에 너비와 높이를 적으면 막을 수 있습니다. CLS 0.1 이하가 좋습니다."],
[0, "쓰지 않는 글꼴과 파일을 뺐다", "글꼴은 두 종류, 굵기는 서너 개까지만 씁니다."]],
"안전과 약속": [
[1, "주소가 https로 시작한다", "http로 들어가도 https로 옮겨 가는지 봅니다."],
[1, "비밀 열쇠가 코드에 들어 있지 않다", "브라우저에서 소스 보기를 열고 key, secret을 찾아봅니다."],
[1, "개인정보를 받으면 처리방침이 있다", "이름, 전화번호, 이메일을 받는다면 처리방침을 만들어 사이트에 계속 올려 두어야 합니다(개인정보 보호법 제30조)."],
[1, "꼭 필요한 정보만 받는다", "‘이 칸이 없으면 일을 못 하는가?’를 칸마다 물어봅니다."],
[0, "글꼴, 사진, 음악을 써도 되는지 확인했다", "상업적으로 써도 되는지, 출처를 적어야 하는지 봅니다."],
[0, "되돌릴 수 있게 저장해 두었다", "공개 직전 파일을 따로 보관합니다."],
[0, "다른 사람이 써 봤다", "설명 없이 휴대폰을 건네고 신청해 보라고 부탁합니다."]]
};
const ALL = Object.entries(LIST).flatMap(([g, l]) => l.map((x, i) => ({ id: g + i, g, must: x[0], t: x[1], how: x[2] })));
let done = new Set(Cart.store("launch") || []), only = false, ready = false;
const item = () => { const left = ALL.filter(x => !done.has(x.id)); return { id: "launch", group: "공개 전 점검", label: `점검 ${left.length}개`, solo: true, say: `공개하기 전에 아래를 하나씩 확인하고, 안 된 것은 고쳐 줘. 확인할 수 없는 것은 내가 직접 볼 수 있게 방법을 알려 줘: ${left.map((x, i) => `${i + 1}) ${x.t}`).join(", ")}` }; };
function draw() {
  const n = ALL.filter(x => done.has(x.id)).length, must = ALL.filter(x => x.must), m = must.filter(x => done.has(x.id)).length;
  $("gp").style.setProperty("--p", n / ALL.length); $("gp").classList.toggle("zero", !n); $("gnum").textContent = `${n} / ${ALL.length}`;
  $("gsay").textContent = n === ALL.length ? "모두 마쳤습니다. 이제 공개하세요." : m === must.length ? "꼭 해야 할 것을 모두 마쳤습니다. 공개해도 좋습니다." : `꼭 해야 할 것이 ${must.length - m}개 남았습니다.`;
  $("gl").querySelectorAll("label").forEach(l => { const x = ALL.find(y => y.id === l.dataset.id), on = done.has(x.id); l.querySelector("input").checked = on; l.hidden = only && on; });
  $("gl").querySelectorAll("section").forEach(s => { s.hidden = !s.querySelector("label:not([hidden])"); const a = ALL.filter(x => x.g === s.dataset.g); s.querySelector("h3 span").textContent = `${a.filter(x => done.has(x.id)).length}/${a.length}`; });
  Cart.store("launch", [...done]);
  if (Cart.has("launch")) Cart.update(item());
}
function tags() {
  const v = k => $("g" + k).value.trim(), t = v("t"), d = v("d"), u = v("u").replace(/\/$/, ""), g = v("i"), e = v("e") || "★", c = $("gc").value;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='${c}'/><text x='32' y='45' font-size='36' font-weight='900' text-anchor='middle' font-family='sans-serif' fill='${light(c) ? "#14120f" : "#fff"}'>${esc([...e][0])}</text></svg>`;
  const ico = "data:image/svg+xml," + encodeURIComponent(svg).replace(/%20/g, " ").replace(/%3D/g, "=").replace(/%3A/g, ":").replace(/%2F/g, "/").replace(/'/g, "%27");
  $("gcode").textContent = `<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${esc(t)}</title>\n<meta name="description" content="${esc(d)}">\n<link rel="canonical" href="${esc(u)}/">\n<link rel="icon" href="${ico}">\n<meta name="theme-color" content="${c}">\n\n<!-- 메신저와 SNS 미리보기 -->\n<meta property="og:type" content="website">\n<meta property="og:locale" content="ko_KR">\n<meta property="og:title" content="${esc(t)}">\n<meta property="og:description" content="${esc(d)}">\n<meta property="og:url" content="${esc(u)}/">\n<meta property="og:image" content="${esc(/^https?:/.test(g) ? g : u + "/" + g.replace(/^\//, ""))}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">`;
  $("gpt").textContent = t || "제목"; $("gpd").textContent = d || "설명"; $("gpu").textContent = u.replace(/^https?:\/\//, "") || "주소";
  $("gpi").style.background = c; $("gpi").style.color = light(c) ? "#14120f" : "#fff"; $("gpi").textContent = t; $("gfv").src = "data:image/svg+xml," + encodeURIComponent(svg); $("gft").textContent = t;
  const warn = [];
  if (t.length > 30) warn.push(`제목이 ${t.length}자입니다. 30자를 넘으면 검색 결과에서 잘릴 수 있습니다.`);
  if (d.length > 80) warn.push(`설명이 ${d.length}자입니다. 80자 안으로 줄이면 끝까지 보입니다.`);
  if (!/^https:\/\//.test(u)) warn.push("주소는 https://로 시작해야 합니다.");
  $("gwn").textContent = warn.join(" ");
  Cart.store("launch-tags", ["t", "d", "u", "i", "e", "c"].map(k => $("g" + k).value));
}
const light = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); return r * .299 + g * .587 + b * .114 > 150; };

FIND.push(...ALL.map(x => ({ m: "launch", id: x.id, n: x.t, u: x.how, k: x.g, go: () => document.querySelector(`#gl [data-id="${x.id}"]`).scrollIntoView({ block: "center" }) })), { m: "launch", id: "tags", n: "머리말 태그 만들기", u: "검색과 메신저 미리보기 코드", k: "og 오픈그래프 메타태그 파비콘 meta favicon", go: () => document.querySelector(".gtag").scrollIntoView() });
window.drawLaunch = () => {
  if (ready) return; ready = true;
  $("v-launch").innerHTML = `<section class="gtop"><div class="in"><div id="gp"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="v" cx="60" cy="60" r="52" pathLength="1"/></svg><b id="gnum"></b></div><div><h2>공개 전 점검표</h2><p id="gsay" aria-live="polite" style="margin-top:8px;font-size:18px;font-weight:700"></p><div class="acts" style="margin-top:18px"><button id="gask">남은 것 점검 맡기기</button><button id="gcart" class="pk">담기</button><button id="gonly" aria-pressed="false">남은 것만 보기</button><button id="greset">처음부터</button></div></div></div></section>
<section class="in" id="gl">${Object.keys(LIST).map(g => `<section data-g="${g}"><h3>${g}<span></span></h3><div>${ALL.filter(x => x.g === g).map(x => `<label data-id="${x.id}"><input type="checkbox"><span><b>${x.t}${x.must ? "<i>꼭</i>" : ""}</b>${x.how}</span></label>`).join("")}</div></section>`).join("")}</section>
<section class="gtag"><div class="in"><h2>머리말 태그 만들기</h2><p style="margin-top:6px">검색 결과와 메신저 미리보기에 나오는 내용입니다. 적으면 코드가 만들어집니다.</p>
<div class="gg"><div class="gf"><label for="gt">제목<input id="gt" maxlength="80" value="마을 책잔치"></label><label for="gd">설명<textarea id="gd" maxlength="200">토요일, 책 들고 마당으로 오세요. 바꿔 읽고 함께 만드는 하루입니다.</textarea></label><label for="gu">주소<input id="gu" value="https://example.com" inputmode="url"></label><label for="gi">미리보기 그림 (1200×630)<input id="gi" value="share.png"></label><div><label for="ge">탭 아이콘 글자<input id="ge" maxlength="2" value="책"></label><label for="gc">대표색<input id="gc" type="color" value="#ff4b2b"></label></div></div>
<div><b>이렇게 보입니다</b><div class="gtab"><img id="gfv" alt="" width="20" height="20"><span id="gft"></span></div><div class="gcard"><div id="gpi"></div><div><b id="gpt"></b><span id="gpd"></span><small id="gpu"></small></div></div><p id="gwn" aria-live="polite"></p></div></div>
<pre class="cg-code"><code id="gcode"></code></pre><button class="cp" data-cp="gcode">태그 복사</button>
<p style="margin-top:18px;font-size:15px;color:var(--mute);max-width:70ch">개인정보 안내는 <a href="https://www.privacy.go.kr" style="color:inherit">개인정보 포털</a>, 빠르기 기준은 <a href="https://web.dev/articles/defining-core-web-vitals-thresholds?hl=ko" style="color:inherit">web.dev</a>를 참고했습니다(2026년 12월 19일 확인). 법률 자문이 아니므로 개인정보를 많이 다룬다면 전문가에게 확인하세요.</p></div></section>`;
  const was = Cart.store("launch-tags");
  if (Array.isArray(was)) ["t", "d", "u", "i", "e", "c"].forEach((k, i) => { if (was[i]) $("g" + k).value = was[i]; });
  $("gl").onchange = e => { const id = e.target.closest("label").dataset.id; e.target.checked ? done.add(id) : done.delete(id); draw(); };
  $("gonly").onclick = e => { only = !only; e.currentTarget.setAttribute("aria-pressed", only); e.currentTarget.textContent = only ? "모두 보기" : "남은 것만 보기"; draw(); };
  let back = null;
  $("greset").onclick = e => { const b = e.currentTarget; if (back) { done = back; back = null; b.textContent = "처음부터"; } else if (done.size) { back = done; done = new Set(); b.textContent = "되돌리기"; setTimeout(() => { back = null; b.textContent = "처음부터"; }, 6000); } draw(); };
  $("gask").onclick = e => Cart.copy(e.currentTarget, item().say);
  document.querySelector(".gf").oninput = tags;
  Cart.bind($("gcart"), item);
  draw(); tags();
};
}
