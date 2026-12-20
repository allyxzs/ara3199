import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const m = html.match(/<script id="agent-data" type="application\/json">([\s\S]*?)<\/script>/);
assert(m, 'agent-data block present');
const DATA = JSON.parse(m[1]);
assert.equal(DATA.repo, 'ara3199');
assert.equal(DATA.num, 3199);
// i18n complete
for (const lang of ['en','pt','es']) {
  assert(DATA.ui[lang], 'ui ' + lang);
  for (const k of Object.keys(DATA.ui.en)) assert(DATA.ui[lang][k], `ui.${lang}.${k}`);
  for (const g of DATA.groups) assert(g.name[lang], `group ${g.id} name ${lang}`);
  for (const a of DATA.agents) assert(a.name[lang], `agent ${a.num} name ${lang}`);
}
// 99 unique entries ara3100-ara3198
assert.equal(DATA.agents.length, 99, '99 agents');
const nums = DATA.agents.map(a => a.num);
assert.equal(new Set(nums).size, 99, 'unique numbers');
for (let n = 3100; n <= 3198; n++) assert(nums.includes(n), 'includes ara' + n);
assert(!nums.includes(3199), 'hub does not catalog itself');
// links per entry
for (const a of DATA.agents) {
  assert.equal(a.repo, 'ara' + a.num);
  assert.equal(a.pages, `https://allyxzs.github.io/ara${a.num}/`, 'pages link ' + a.num);
  assert.equal(a.github, `https://github.com/allyxzs/ara${a.num}`, 'repo link ' + a.num);
}
// groups/filters present with counts summing to 99
const expected = {automation:50, logistics:10, content:5, habits:5, travel:5, documents:5, code:5, backup:5, accessibility:5, routines:4};
assert.equal(DATA.groups.length, Object.keys(expected).length, 'group count');
let sum = 0;
for (const g of DATA.groups) {
  assert.equal(g.count, expected[g.id], 'count ' + g.id);
  assert.equal(DATA.agents.filter(a => a.group === g.id).length, g.count, 'agents in ' + g.id);
  sum += g.count;
}
assert.equal(sum, 99, 'group counts sum to 99');
assert(html.includes('99/99'), 'visible 99/99 counter');
assert(html.includes('id="chips"'), 'group filter chips');
assert(html.includes('type="search"'), 'search box');
// local-first, namespace, selector, viewport, no Lia
assert(html.includes('name="viewport"'), 'mobile viewport');
assert(html.includes("const NS='ara3199:'"), 'namespaced storage');
assert(html.includes('localStorage'), 'local-first storage');
for (const l of ['en','pt','es']) assert(html.includes(`data-lang="${l}"`), 'language selector ' + l);
assert(!/\bLia\b/.test(html), 'no Lia sprite/character');
// inline app script parses
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x => x[1]);
assert(scripts.length >= 1, 'app script present');
for (const s of scripts) new Function(s);
for (const f of ['README.md','README.pt-BR.md','README.es.md','CHANGELOG.md','LICENSE','docs/banner.svg'])
  assert(existsSync(new URL('../' + f, import.meta.url)), f + ' exists');
console.log('OK ara3199: 99/99 catalog, trilingual data, groups, links and local-first checks passed');
