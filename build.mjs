// Gera o index.html a partir de src/template.html e do conteúdo em site.js.
// Uso: node build.mjs   (Node 18+, sem dependências)
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = {};
ctx.globalThis = ctx;
vm.runInNewContext(readFileSync('site.js', 'utf8'), ctx);
const { T, R } = ctx.SITE;

const L = 'en';
const updated = new Date().toISOString();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const [done, total] = R.pct(0);

const blocks = {
  updated,
  now: R.now(L),
  upd: R.upd(L, updated),
  seg: R.seg(L, 0),
  pw: Math.round((done / total) * 100) + '%',
  pt: T[L].of(done, total),
  mods: R.mods(L, 0),
  pjs: R.pjs(L),
  vds: R.vds(L),
  xp: R.xp(L),
  stk: R.stk(L)
};

let html = readFileSync('src/template.html', 'utf8');
html = html.replace(/\{\{(t|h):(\w+)\}\}/g, (_, kind, key) => {
  const v = T[L][key];
  if (v === undefined) throw new Error(`Texto ausente: ${key}`);
  return kind === 't' ? esc(v) : v;
});
html = html.replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (!(key in blocks)) throw new Error(`Bloco ausente: ${key}`);
  return blocks[key];
});
writeFileSync('index.html', html);
console.log(`index.html gerado (${(html.length / 1024).toFixed(1)} KB, ${updated.slice(0, 10)})`);
