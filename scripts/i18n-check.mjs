// Dil dosyalarını denetler: anahtar eşleşmesi, boş değer, sayıların uyumu ve bileşenlerde kullanılan anahtarlar.
// Veri dosyalarındaki (hero, sistemler, kod) iki dilli metinleri de kontrol eder.
// Hata varsa 1 koduyla çıkar; `npm run build` öncesinde otomatik çalışır.
import { readdirSync, readFileSync } from 'node:fs';
import { locales, defaultLocale } from '../src/i18n/index.js';
import { SCENES, UI } from '../src/data/hero.js';
import { groups, systems } from '../src/data/systems.js';
import { code } from '../src/data/code.js';

const dict = Object.fromEntries(await Promise.all(locales.map(async (l) => [l, (await import(`../src/i18n/locales/${l}.js`)).default])));
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? flat(v, `${p}${k}.`) : [[`${p}${k}`, v]]));
const base = new Map(flat(dict[defaultLocale]));
const errors = [];
// sayılar iki dilde de aynı olmalı (yalnızca binlik ayracı ve saat biçimi değişebilir)
const digits = (s) => String(s).replace(/\d{1,2}:\d{2}(:\d{2})?( [AP]M)?/g, '').replace(/[^\d]/g, '');

for (const l of locales) {
  const m = new Map(flat(dict[l]));
  for (const k of base.keys()) if (!m.has(k)) errors.push(`${l}: eksik anahtar ${k}`);
  for (const k of m.keys()) if (!base.has(k)) errors.push(`${l}: kaynakta olmayan anahtar ${k}`);
  for (const [k, v] of m) {
    if (typeof v !== 'string' || !v.trim()) errors.push(`${l}: boş değer ${k}`);
    else if (v !== v.trim()) errors.push(`${l}: baştaki/sondaki boşluk ${k}`);
    if (l !== defaultLocale && base.has(k) && digits(v) !== digits(base.get(k))) errors.push(`${l}: sayılar kaynakla uyuşmuyor ${k} → "${base.get(k)}" / "${v}"`);
  }
}

// bileşenlerde kullanılan {t.anahtar} (site) ve {u.anahtar} (ui) ifadeleri sözlükte var mı; sözlükte kullanılmayan site anahtarı kalmış mı
const files = [...readdirSync('src/components'), ...readdirSync('src/components/pages').map((f) => 'pages/' + f)].filter((f) => f.endsWith('.astro'));
const used = new Set();
for (const f of files) {
  const src = readFileSync(`src/components/${f}`, 'utf8');
  if (!/useTranslations\(lang\)\.site/.test(src)) continue;
  for (const m of src.matchAll(/\bt\.(\w+)/g)) { used.add(m[1]); if (!base.has(`site.${m[1]}`)) errors.push(`${f}: sözlükte olmayan anahtar site.${m[1]}`); }
}
for (const k of Object.keys(dict[defaultLocale].site)) if (!used.has(k)) errors.push(`kullanılmayan anahtar site.${k}`);

// veri dosyaları: iki dil de dolu, sayılar uyumlu
const pair = (where, en, tr) => {
  for (const k of Object.keys(en)) {
    const a = en[k], b = tr?.[k];
    if (Array.isArray(a)) { if (!Array.isArray(b) || !b.length) errors.push(`${where}.${k}: Türkçe karşılığı yok`); continue; }
    if (typeof a !== 'string') continue;
    if (!a.trim() || typeof b !== 'string' || !b.trim()) errors.push(`${where}.${k}: boş ya da eksik`);
    else if (digits(a) !== digits(b)) errors.push(`${where}.${k}: sayılar uyuşmuyor → "${a}" / "${b}"`);
  }
};
SCENES.forEach((s) => pair(`hero.${s.id}`, s.en, s.tr));
pair('hero.ui', UI.en, UI.tr);
groups.forEach((g) => pair(`systems.group.${g.id}`, g.en, g.tr));
systems.forEach((s) => pair(`systems.${s.id}`, s.en, s.tr));
if (new Set(systems.map((s) => s.id)).size !== systems.length) errors.push('systems: yinelenen kimlik');
for (const [k, v] of Object.entries(code)) for (const l of locales) if (!v[l]?.trim()) errors.push(`code.${k}: ${l} boş`);

if (errors.length) { console.error(`i18n denetimi: ${errors.length} sorun\n` + errors.map((e) => '  - ' + e).join('\n')); process.exit(1); }
console.log(`i18n denetimi tamam: ${locales.length} dil, ${base.size} anahtar, ${systems.length} sistem, ${SCENES.length} sahne, sorun yok.`);
