/* 자료 점검: node check.js
   모든 효과에 영문명과 움직임 설명이 있는지, 문법 오류와 빠진 파일이 없는지 봅니다 */
const fs = require("fs"), path = require("path"), vm = require("vm"), dir = __dirname, read = f => fs.readFileSync(path.join(dir, f), "utf8");
let bad = 0; const fail = t => { bad++; console.log("× " + t); };
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js"))) try { new vm.Script(read(f), { filename: f }); } catch (e) { fail(`${f}: ${e.message}`); }
const html = read("index.html");
for (const [, f] of html.matchAll(/(?:src|href)="([\w-]+\.(?:js|css))"/g)) if (!fs.existsSync(path.join(dir, f))) fail(`index.html이 부르는 ${f} 파일이 없습니다`);
const V = {}, box = { Catalog: { add: (k, o) => V[k] = o }, PAL: new Proxy({}, { get: () => ({}) }), IMG: () => "", matchMedia: () => ({ matches: false }) };
box.window = box; vm.createContext(box);
const menus = ["scroll", "buttons", "backdrop", "cards", "party", "popups", "charts", "states", "cursor", "start"];
for (const m of menus) vm.runInContext(read(m + ".js"), box);
const { EN, HOW, CARE } = vm.runInContext(`${read("names.js")}\n${read("specs.js")}\n;({EN,HOW,CARE})`, vm.createContext({}));
let n = 0;
for (const m of Object.keys(HOW)) {
  const ids = V[m] ? V[m].fams.flatMap(f => f.items.map(x => x.id)) : Object.keys(HOW[m]);
  n += ids.length; if (!CARE[m]) fail(`${m}: CARE가 없습니다`);
  for (const id of ids) { if (!EN[m]?.[id]) fail(`${m}/${id}: names.js에 영문명이 없습니다`); if (!HOW[m][id]) fail(`${m}/${id}: specs.js에 움직임 설명이 없습니다`); }
  for (const id of Object.keys(EN[m] || {})) if (!ids.includes(id)) fail(`${m}/${id}: 영문명만 있고 효과가 없습니다`);
}
console.log(bad ? `고칠 것 ${bad}개` : `효과 ${n}개, 문제 없음`); process.exit(bad ? 1 : 0);
