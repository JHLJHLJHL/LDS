/* 한글 글꼴 조합. 라이선스와 지원 글자 수는 글꼴 배포 파일에서 확인한 값입니다(2026-12-19).
   조합을 더하려면 PAIRS에 한 줄을 추가합니다. */
{
const $ = i => document.getElementById(i);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const PRE = "https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css";

/* 완성형 2,350자에 더 들어 있는 글자. 없는 글자를 찾을 때 씁니다 */
const EXTRA = {"black": "갋갣걥겷괐괢굠굥궸귕귬긂긇긓깄깯꺆꺍껓껕꼉꼳꽅꽸꿘뀰뀻낻냗냡냣냬넏넢넫녇녱놁놑놰뇄뇡뇸눍눝뉻늗늧늼닁닏닽댠됭둗둚뒙딮딷똠똡똣똭똰뙇뙜뚧뜳뜽뜾랃랟랲럔럲럳렜렫롣롹뢔뤤맜맟맫먄몋몱뫠뫴뭥뮊뮹믁믕믜밷뱜뱡볌볻볿봣봥뵴붴뷁븡븨빋빧뺜뽓뾱샏샾섁섿솀솁솓쇵숔숖슌슼싥싳싴싿쌰쎔쎠쎤쎵쎼쏼쑝쒐쒬씃씅씈씿앀앋앜얬얭옏옝옦옫왘왭왰욷웇웟웻윾읩읭읻잌잍쟵젇젉좬즒즤짣짲쫃쫒쬱쮓찓찟촥쵀춍췍췟칢칮칰칻캌캨캰컄켘콛쾃쿈쿽퀌퀜퀠큲킄킼탇턻톧퇻툶퉷팓팤팯펵퐉핰핳핻햏햔햣헗헠헡헿홥홨횽훕흝힣", "song": "", "jua": "괞굥꺆껒똰뙁뷀뷁뽜뽝뽱쀽샾쨥챱퐉핡", "bagel": "갋갣걥겂겍겷겿곘곹괐괒괢굠굥궃궸귕귬귭긂긇긏긑긓긘긩깄깯꺆꺍꺠꺤껓껕꼉꼳꽅꽌꽨꽸꿏꿘뀰뀼끠끤낐낻냗냡냣냬넏넑넢넫넾녇녱놁놑놥놰뇄뇍뇡뇸눍눝뉻늗늧늫늼늿닁닏닞닠닽댖댠댱덯됏됬됭둗둚뒙뒸듥듧듼딀딫딮딲딷떄떈떔떙똠똡똣똭똰뙇뙜뚧뚯뚸뜄뜌뜳뜽뜾띃띡랃랟랰랲럅럐럔럲럳렜렫롣롹뢔뤈뤤릏릐릔맀맆맔맜맟맢맫맻맽먄먐멌멛멫멷몐몯몱뫠뫴묌뭤뭥뮊뮙뮛뮹믁믑믕믜믠믭믱밣밨밫밲밷뱜뱟뱡벘벝벟볌볓볻볽볾볿봣봥뵜뵴붔붝붠붭붴뷁뷥븁븕븡븨븩븰븽빋빘빧빩빾뺜뻙뻰뼌뽓뾱뿕뿝쀠쁭샆샏샧샾섁섿셑셱솀솁솓쇴쇵숖슌슫슲싀싁싥싰싳싿쌰쌱쎂쎅쎔쎠쎤쎵쎼쏚쏼쐋쑀쑝쒐쒠쒬쓔씃씫씼씿앋앏앜얐얬얭얺얿엏엤옏옝옦옫옯왎왘왭왰욌욷웂웇웟웻윘윾읃읇읎읩읬읭읻잌잍쟵젂젇젉젋젔젹졂졋좐좦좬죅쥭즁즒즤짔짗짣짲쨤쨰쩰쫃쫒쫜쬧쬬쬭쬲쭛쮀쮓쯍쯕찓찟찦찿쳊쳡쳥촣촥촵쵀췍췔츅츩츼칢칬칮칰칻캨캰컄컽켔켘켙콛쾃쿈쿽퀌퀜퀠큲킄킈킸탇턔턻텦텰텻톧퇻툥툶퉷틍틑팑팓팤팯퍝펖펵폔퐅퐉픙픠픵핐핤핰핳핻햋햏햔햣햬헀헗헜헠헡헣헸헿홥홨횽훍훐훓훕흝힜힣", "orbit": "갋갣걥겂겍겷겿곘곹괐괒괢굠굥궃궸귕귬귭긂긇긏긑긓긘긩깄깯꺆꺍꺠꺤껓껕꼉꼳꽅꽌꽨꽸꿏꿘뀰뀼끠끤낐낻냗냡냣냬넏넑넢넫넾녇녱놁놑놥놰뇄뇍뇡뇸눍눝뉻늗늧늫늼늿닁닏닞닠닽댖댠댱덯됏됬됭둗둚뒙뒸듥듧듼딀딫딮딲딷떄떈떔떙똠똡똣똭똰뙇뙜뚧뚯뚸뜄뜌뜳뜽뜾띃띡랃랟랰랲럅럐럔럲럳렜렫롣롹뢔뤈뤤릏릐릔맀맆맔맜맟맢맫맻맽먄먐멌멛멫멷몐몯몱뫠뫴묌뭤뭥뮊뮙뮛뮹믁믑믕믜믠믭믱밣밨밫밲밷뱜뱟뱡벘벝벟볌볓볻볽볾볿봣봥뵜뵴붔붝붠붭붴뷁뷥븁븕븡븨븩븰븽빋빘빧빩빾뺜뻙뻰뼌뽓뾱뿕뿝쀠쁭샆샏샾섁섿셑셱솀솁솓쇴쇵숖슌슫슲싀싁싥싰싳싿쌰쌱쎂쎅쎔쎠쎤쎵쎼쏚쏼쐋쑀쑝쒐쒠쒬쓔씃씫씼씿앋앏앜얐얬얭얺엏엤옏옝옦옫옯왎왘왭왰욌욷웂웇웟웻윘윾읃읇읎읩읬읭읻잌잍쟵젂젇젉젋젔젹졂졋좐좦좬죅쥭즁즒즤짔짗짣짲쨤쨰쩰쫃쫒쫜쬧쬬쬭쬲쭛쮀쮓쯍쯕찓찟찦찿쳊쳡쳥촣촥촵쵀췍췔츅츩츼칢칬칮칰칻캨캰컄컽켔켘켙콛쾃쿈쿽퀌퀜퀠큲킄킈킸탇턔턻텦텰텻톧퇻툥툶퉷틍틑팑팓팤팯퍝펖펵폔퐅퐉픙픠픵핐핤핰핳핻햋햏햔햣햬헀헗헠헡헣헸헿홥홨횽훍훐훓훕흝힜힣", "gaegu": "", "diph": "갋갣걥겂겍겷겿곘곹괐괒괢굠굥궃궸귕귬귭긂긇긏긑긓긘긩깄깯꺆꺍꺠꺤껓껕꼉꼳꽅꽌꽨꽸꿏꿘뀰뀼끠끤낐낻냗냡냣냬넏넑넢넫넾녇녤녱놁놑놥놰뇄뇍뇡뇸눍눝뉻늗늧늫늼늿닁닏닞닠닽댖댠댱덯됏됬됭둗둚뒙뒸듥듧듼딀딫딮딲딷떄떈떔떙똠똡똣똭똰뙇뙜뚧뚯뚸뜄뜌뜳뜽뜾띃띡랃랟랰랲럅럐럔럲럳렜렫롣롹뢔뤈뤤릏릐릔맀맆맔맜맟맢맫맻맽먄먐멌멛멫멷몐몯몱뫠뫴묌뭤뭥뮊뮙뮛뮹믁믑믕믜믠믭믱밣밨밫밲밷뱜뱟뱡벘벝벟볌볓볻볽볾볿봣봥뵜뵴붔붝붠붭붴뷁뷥븁븕븡븨븩븰븽빋빘빧빩빾뺜뻙뻰뼌뽓뾱뿕뿝쀠쁭샆샏샾섁섿셑셱솀솁솓쇴쇵숖슌슫슲싀싁싥싰싳싿쌰쌱쎂쎅쎔쎠쎤쎵쎼쏚쏼쐋쑀쑝쒐쒠쒬쓔씃씫씼씿앋앏앜얐얬얭얺엏엤옏옝옦옫옯왎왘왭왰욌욷웂웇웟웻윘윾읃읇읎읩읬읭읻잌잍쟵젂젇젉젋젔젹졂졋좐좦좬죅쥭즁즒즤짔짗짣짲쨤쨰쩰쫃쫒쫜쬧쬬쬭쬲쭛쮀쮓쯍쯕찓찟찦찿쳊쳡쳥촣촥촵쵀췍췔츅츩츼칢칬칮칰칻캨캰컄컽켔켘켙콛쾃쿈쿽퀌퀜퀠큲킄킈킸탇턔턻텦텰텻톧퇻툥툶퉷틍틑팑팓팤팯퍝펖펵폔퐅퐉픙픠픵핐핤핰핳핻햋햏햔햣햬헀헗헠헡헣헸헿홥홨횽훍훐훓훕흝힜힣"};
const KS = new Set();
{ const dec = new TextDecoder("euc-kr"); for (let a = 0xB0; a < 0xC9; a++) for (let b = 0xA1; b < 0xFF; b++) KS.add(dec.decode(new Uint8Array([a, b]))); }

/* 이름, CSS 이름, 대체 글꼴, 지원 한글 수 */
const FONTS = {
  pre:    ["프리텐다드", "Pretendard Variable", "sans-serif", 11172],
  noto:   ["본고딕(Noto Sans KR)", "Noto Sans KR", "sans-serif", 11172],
  serif:  ["본명조(Noto Serif KR)", "Noto Serif KR", "serif", 11172],
  plex:   ["IBM 플렉스 산스 KR", "IBM Plex Sans KR", "sans-serif", 11172],
  nm:     ["나눔명조", "Nanum Myeongjo", "serif", 11172],
  gb:     ["고운바탕", "Gowun Batang", "serif", 11172],
  gd:     ["고운돋움", "Gowun Dodum", "sans-serif", 11172],
  black:  ["검은고딕", "Black Han Sans", "sans-serif", 2581],
  song:   ["송명", "Song Myung", "serif", 2350],
  jua:    ["주아", "Jua", "sans-serif", 2367],
  bagel:  ["베이글팻", "Bagel Fat One", "sans-serif", 2783],
  orbit:  ["오르빗", "Orbit", "sans-serif", 2780],
  gaegu:  ["개구", "Gaegu", "cursive", 2350],
  diph:   ["디필레이아", "Diphylleia", "serif", 2781]
};
const ONE = new Set(["gd", "black", "song", "jua", "bagel", "orbit", "diph"]); // 굵기가 하나뿐인 글꼴

const K = "#14120f", W = "#ffffff", T = "#ff4b2b", Y = "#ffd84d", S = "#a9dcff", P = "#ffc2d9", B = "#1f3bff";
/* id, 이름, 쓰임, 제목[글꼴, 굵기, 크기, 행간, 자간], 본문[글꼴, 굵기, 크기, 행간], 색[배경, 글자, 버튼], 예시 제목, 예시 본문 */
const PAIRS = [
["clean", "반듯한 기본", "업무 도구, 서비스 소개", ["pre", 800, 46, 1.25, -.025], ["pre", 400, 17, 1.65], [W, K, B], "흩어진 일을 한 화면에서", "오늘 해야 할 일과 기다리는 일을 나눠 보여 드립니다. 필요한 것만 골라 바로 시작하세요."],
["tech", "또렷한 설명서", "개발 문서, 데이터 화면", ["plex", 700, 42, 1.3, -.02], ["plex", 400, 16, 1.7], [B, W, Y], "설치부터 첫 실행까지", "세 단계면 충분합니다. 파일을 내려받고, 설정값 두 개를 적고, 실행 버튼을 누르세요."],
["magazine", "잡지 기사", "인터뷰, 브랜드 이야기", ["nm", 800, 46, 1.3, -.04], ["pre", 400, 17, 1.75], [P, K, K], "섬에서 보낸 첫 번째 겨울", "배가 뜨지 않는 날이면 마을은 조용해졌다. 사람들은 난로 앞에 모여 지난여름 이야기를 꺼냈다."],
["essay", "조용한 수필", "블로그, 책 소개", ["gb", 700, 40, 1.4, -.03], ["gd", 400, 17, 1.85], [S, K, B], "천천히 읽는 저녁", "하루에 한 쪽이면 됩니다. 소리 내어 읽다 보면 문장이 조금씩 제 속도를 찾아갑니다."],
["poster", "굵은 포스터", "행사 알림, 첫 화면", ["black", 400, 58, 1.15, -.01], ["noto", 400, 17, 1.65], [T, K, K], "올해 마지막 공연", "금요일 저녁 일곱 시, 강당에서 만납니다. 자리는 먼저 오신 순서대로 안내합니다."],
["report", "단정한 보고서", "기관 안내, 연구 보고", ["serif", 700, 40, 1.4, -.03], ["noto", 400, 16, 1.75], [W, K, T], "지역 도서관 이용 현황", "평일 오후 이용이 가장 많았고, 주말에는 가족 단위 방문이 늘었습니다. 자세한 내용은 아래에 정리했습니다."],
["kids", "어린이 행사", "체험 안내, 교육 자료", ["jua", 400, 50, 1.2, 0], ["gd", 400, 18, 1.75], [Y, K, T], "숲속 탐험대 모집", "돋보기와 물통만 챙겨 오세요. 나뭇잎 다섯 장을 모으면 탐험 수첩을 드립니다."],
["culture", "고전과 문화", "전시, 전통 공연", ["song", 400, 48, 1.3, -.02], ["serif", 400, 16, 1.85], [K, Y, Y], "달빛 아래 듣는 가야금", "보름밤 마당에서 열리는 작은 음악회입니다. 연주가 끝나면 차와 다과를 함께 나눕니다."],
["fest", "통통한 축제", "먹거리, 이벤트", ["bagel", 400, 54, 1.15, 0], ["pre", 500, 17, 1.6], [P, B, B], "떡볶이 한 그릇 더", "매운맛은 네 단계로 고를 수 있습니다. 다 먹으면 다음에 쓸 수 있는 쿠폰을 드려요."],
["letter", "손으로 쓴 편지", "초대장, 감사 인사", ["gaegu", 700, 52, 1.2, -.01], ["gd", 400, 17, 1.85], [W, B, B], "고마운 마음을 담아", "한 해 동안 함께해 주셔서 고맙습니다. 작은 자리를 마련했으니 편하게 들러 주세요."],
["future", "낯선 미래", "게임, 실험적인 작업", ["orbit", 400, 44, 1.3, -.03], ["plex", 400, 16, 1.7], [S, K, K], "다음 정거장은 화성", "창밖으로 붉은 땅이 보이면 안전띠를 확인하세요. 도착까지 남은 시간은 사십 분입니다."],
["delicate", "섬세한 브랜드", "향, 공예, 숙소", ["diph", 400, 46, 1.35, -.02], ["gd", 400, 16, 1.85], [K, P, P], "이른 아침의 유리 온실", "젖은 흙과 어린잎의 냄새를 한 병에 담았습니다. 손목에 한 방울이면 하루가 갑니다."]
];

/* 글꼴에 없는 한글 찾기 */
function missing(key, text) {
  if (FONTS[key][3] === 11172) return [];
  return [...new Set(text.match(/[가-힣]/g) || [])].filter(c => !KS.has(c) && !EXTRA[key].includes(c));
}
const fam = k => `"${FONTS[k][1]}", ${FONTS[k][2]}`;
const nameOf = (k, w) => FONTS[k][0] + (ONE.has(k) ? "" : " " + w);

function urls(p) {
  const want = {}, out = [];
  for (const [k, w] of [p[3], p[4]]) (want[k] ||= new Set()).add(w);
  if (p[4][0] !== "pre" || Object.keys(want).length > 1 || !want.pre) {
    const q = Object.entries(want).filter(([k]) => k !== "pre").map(([k, ws]) => {
      if (!ONE.has(k) && k === p[4][0]) ws.add(700);     // 본문 속 굵은 글씨용
      return "family=" + FONTS[k][1].replace(/ /g, "+") + (ONE.has(k) ? "" : ":wght@" + [...ws].sort().join(";"));
    });
    if (q.length) out.push("https://fonts.googleapis.com/css2?" + q.join("&") + "&display=swap");
  }
  if (want.pre) out.push(PRE);
  return out;
}

/* ── 상태 ── */
let cur = PAIRS[0], own = { title: false, body: false };
const v = {};                                              // ts th tl bs bh
const base = p => ({ ts: p[3][2], th: p[3][3], tl: p[3][4], bs: p[4][2], bh: p[4][3] });
const SL = [["ts", "제목 크기", 24, 84, 1, "px"], ["th", "제목 행간", 1, 1.8, .05, ""], ["tl", "제목 자간", -.08, .1, .005, "em"], ["bs", "본문 크기", 14, 22, 1, "px"], ["bh", "본문 행간", 1.2, 2.2, .05, ""]];
$("fsl").innerHTML = SL.map(([k, n, a, b, s]) => `<label for="f-${k}"><span>${n} <span id="o-${k}"></span></span><input class="rng" id="f-${k}" type="range" min="${a}" max="${b}" step="${s}"></label>`).join("");
$("ftiles").innerHTML = PAIRS.map(p => `<div class="tl"><button data-f="${p[0]}" style="background:${p[5][0]};color:${p[5][1]}"><span class="ft" style='font:${p[3][1]} 33px/${p[3][3]} ${fam(p[3][0])};letter-spacing:${p[3][4]}em'></span><span class="fb2" style='font:${p[4][1]} 16px/${p[4][3]} ${fam(p[4][0])}'></span><span class="fn"><b>${p[1]}</b>${nameOf(p[3][0], p[3][1])} + ${nameOf(p[4][0], p[4][1])}</span></button><div class="ta"><button data-say>Copy prompt</button><button data-cart="font:${p[0]}">스크랩</button></div></div>`).join("");

const round = n => +n.toFixed(3);
const small = () => Math.max(24, Math.round(v.ts * .72));
function code() {
  const p = cur;
  return urls(p).map(u => `<link rel="stylesheet" href="${u.replace(/&/g, "&amp;")}">`).join("\n") + `
<style>
:root {
  --font-title: ${fam(p[3][0])};
  --font-body: ${fam(p[4][0])};
}
body {
  font: ${p[4][1]} ${v.bs}px/${v.bh} var(--font-body);
  word-break: keep-all;      /* 단어 중간에서 끊지 않기 */
  overflow-wrap: anywhere;   /* 긴 주소는 넘치지 않게 */
}
h1 {
  font: ${p[3][1]} clamp(${small()}px, 6vw, ${v.ts}px)/${v.th} var(--font-title);
  letter-spacing: ${v.tl}em;
}
</style>`;
}
function say() {
  const p = cur;
  return `글꼴은 제목에 ${nameOf(p[3][0], p[3][1])}, 본문에 ${nameOf(p[4][0], p[4][1])} 조합을 써 줘. 제목은 ${v.ts}px(휴대폰 ${small()}px)에 행간 ${v.th}, 자간 ${v.tl}em, 본문은 ${v.bs}px에 행간 ${v.bh}로 하고, 한글 단어가 중간에서 끊기지 않게 word-break: keep-all을 넣어 줘. 글꼴 주소: ${urls(p).join(" , ")}`;
}
const item = () => ({ id: "font:" + cur[0], group: "글꼴", label: "글꼴 " + cur[1], say: say(), solo: true });

function draw(user) {
  const p = cur, st = $("fstage").style, h = $("fh"), b = $("fp");
  for (const [k, , , , , u] of SL) { v[k] = round(+$("f-" + k).value); $("o-" + k).textContent = v[k] + u; }
  const title = $("ftt").value, body = $("fbt").value;
  st.background = p[5][0]; st.color = p[5][1];
  h.textContent = title; b.textContent = body;
  h.style.cssText = `font:${p[3][1]} min(${v.ts}px, ${(v.ts / 5).toFixed(2)}vw + ${Math.round(v.ts * .3)}px)/${v.th} ${fam(p[3][0])};letter-spacing:${v.tl}em`;
  b.style.cssText = `font:${p[4][1]} ${v.bs}px/${v.bh} ${fam(p[4][0])}`;
  $("fbtn").style.cssText = `background:${p[5][2]};color:${[K, B, T].includes(p[5][2]) ? (p[5][2] === T ? K : W) : K};font:${ONE.has(p[4][0]) ? 400 : 700} 16px/1 ${fam(p[4][0])}`;
  $("fnm").textContent = p[1]; $("fuse").textContent = p[2];
  const lines = [["제목", p[3], title], ["본문", p[4], body]].map(([r, f, t]) => {
    const no = missing(f[0], t), n = FONTS[f[0]][3];
    return `<div><dt>${r}</dt><dd><b>${nameOf(f[0], f[1])}</b>한글 ${n.toLocaleString("en-US")}자 ${n === 11172 ? "모두 지원" : "지원"} · OFL 1.1 ${no.length ? `<em>이 글꼴에 없는 글자: ${no.map(esc).join(" ")}</em>` : ""}</dd></div>`;
  });
  $("finfo").innerHTML = lines.join("");
  $("fcode").textContent = code();
  for (const t of $("ftiles").querySelectorAll("button[data-f]")) {
    const q = PAIRS.find(x => x[0] === t.dataset.f);
    t.setAttribute("aria-pressed", q === p);
    t.children[0].textContent = own.title ? title : q[6];
    t.children[1].textContent = own.body ? body : q[7];
  }
  if (user) Cart.update(item());
  Cart.store("fonts", { id: p[0], title: own.title ? title : null, body: own.body ? body : null, v });
}
function choose(id, vals) {
  cur = PAIRS.find(p => p[0] === id) || PAIRS[0];
  if (!own.title) $("ftt").value = cur[6];
  if (!own.body) $("fbt").value = cur[7];
  const d = { ...base(cur), ...vals };
  for (const [k] of SL) $("f-" + k).value = d[k];
  draw(); Cart.refresh();
}

$("ftt").oninput = () => { own.title = $("ftt").value !== ""; draw(true); };
$("fbt").oninput = () => { own.body = $("fbt").value !== ""; draw(true); };
$("fsl").oninput = () => draw(true);
$("freset").onclick = () => { own = { title: false, body: false }; choose(cur[0]); Cart.update(item()); };
$("ftiles").onclick = e => { const b = e.target.closest("button"); if (!b) return; choose(b.closest(".tl").querySelector("[data-f]").dataset.f); if (b.dataset.cart) Cart.toggle(item()); else Cart.copy(b.dataset.f ? b.parentElement.querySelector("[data-say]") : b, say()); };
$("fsay").onclick = e => Cart.copy(e.currentTarget, say());

const was = Cart.store("fonts");
if (was) { own = { title: was.title != null, body: was.body != null }; if (own.title) $("ftt").value = was.title; if (own.body) $("fbt").value = was.body; }
choose(was?.id || "magazine", was?.v);
Cart.bind($("fpick"), item);

/* 색 조합 탭에서 고른 글꼴을 함께 보여 줍니다 */
FIND.push(...PAIRS.map(p => ({ m: "fonts", id: p[0], n: p[1], u: p[2], k: FONTS[p[3][0]][0] + " " + FONTS[p[4][0]][0], go: () => choose(p[0]) })));
window.currentPair = () => ({ title: $("ftt").value, body: $("fbt").value, titleCss: $("fh").style.cssText, bodyCss: $("fp").style.cssText });

window.currentFonts = () => ({ name: cur[1], urls: urls(cur),
  title: { fam: fam(cur[3][0]), w: cur[3][1], size: v.ts, lh: v.th, ls: v.tl, small: small() },
  body: { fam: fam(cur[4][0]), w: cur[4][1], size: v.bs, lh: v.bh, one: ONE.has(cur[4][0]) } });

/* 글꼴은 이 탭을 처음 열 때만 내려받습니다 */
let loaded = false;
window.loadPairFonts = () => {
  if (loaded) return; loaded = true;
  const need = {};
  for (const p of PAIRS) for (const [k, w] of [p[3], p[4]]) if (k !== "pre") (need[k] ||= new Set()).add(w);
  const g = "https://fonts.googleapis.com/css2?" + Object.entries(need).map(([k, ws]) => "family=" + FONTS[k][1].replace(/ /g, "+") + (ONE.has(k) ? "" : ":wght@" + [...ws].sort().join(";"))).join("&") + "&display=swap";
  for (const u of [g, PRE]) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = u; document.head.append(l); }
};
}
