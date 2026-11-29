// Genera en/index.html (inglés) a partir de index.html (español) y del diccionario i18n/en.json.
// Uso: node scripts/i18n.mjs   (se ejecuta solo en `npm run dev` y `npm run build`).
// Para cambiar un texto: edítalo en index.html y agrega/actualiza su traducción en i18n/en.json
// (clave = texto exacto en español, valor = inglés). Los textos sin traducción se listan al final.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const dict = JSON.parse(fs.readFileSync(path.join(root, 'i18n/en.json'), 'utf8'));
const used = new Set();

const ENT = {ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', amp: '&', rarr: '→', larr: '←', times: '×', nbsp: ' ', copy: '©', mdash: '—', ndash: '–', quot: '"', apos: "'", lt: '<', gt: '>', bull: '•', middot: '·'};
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m));
const lookup = (raw) => {
  const key = decode(raw.trim());
  if (!key || !(key in dict)) return null;
  used.add(key);
  return dict[key];
};
// Conserva los espacios alrededor del texto original
const swap = (raw, en) => raw.replace(raw.trim(), en);

const textNodes = (s) => s.replace(/>([^<>]+)</g, (m, t) => {
  const en = lookup(t);
  return en == null ? m : '>' + swap(t, en.replace(/</g, '&lt;')) + '<';
});
const attrs = (s) => s.replace(/\b(alt|title|aria-label|placeholder|content)="([^"]*)"/g, (m, a, v) => {
  const en = lookup(v);
  return en == null ? m : `${a}="${en.replace(/"/g, '&quot;')}"`;
});
const jsStrings = (s) => s
  .replace(/'((?:[^'\\\n]|\\.)*)'/g, (m, v) => {
    const en = lookup(v.replace(/\\'/g, "'"));
    return en == null ? m : "'" + en.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
  })
  // texto dentro de plantillas `...<tag>texto</tag>...${...}`
  .replace(/(>|\}|`)([^<>`$]+?)(?=<|\$\{)/g, (m, pre, t) => {
    const en = lookup(t);
    return en == null ? m : pre + swap(t, en.replace(/`/g, '\\`'));
  });

let out = src.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>)/).map((part) => {
  if (part.startsWith('<style')) return part;
  if (part.startsWith('<script')) return part.includes('application/ld+json') ? part : jsStrings(part);
  return textNodes(attrs(part));
}).join('');

// Metadatos y selector de idioma propios de la versión en inglés
const fixes = [
  ['<html lang="es"', '<html lang="en"'],
  ['<link rel="canonical" href="https://ilan-portafolio.vercel.app/">', '<link rel="canonical" href="https://ilan-portafolio.vercel.app/en/">'],
  ['<meta property="og:locale" content="es_MX">', '<meta property="og:locale" content="en_US">\n  <meta property="og:locale:alternate" content="es_MX">'],
  ['<meta property="og:url" content="https://ilan-portafolio.vercel.app/">', '<meta property="og:url" content="https://ilan-portafolio.vercel.app/en/">'],
  ['<a href="/en/" hreflang="en" lang="en" aria-label="English version"', '<a href="/" hreflang="es" lang="es" aria-label="Versión en español"'],
  ['<i data-lucide="globe" class="w-3.5 h-3.5"></i><span>EN</span>', '<i data-lucide="globe" class="w-3.5 h-3.5"></i><span>ES</span>'],
];
for (const [a, b] of fixes) {
  if (!out.includes(a)) throw new Error('i18n: no se encontró «' + a.slice(0, 60) + '» en index.html');
  out = out.replace(a, b);
}

fs.mkdirSync(path.join(root, 'en'), {recursive: true});
out = out.replace(/^(<!DOCTYPE html>\s*)/i, '$1<!-- Archivo generado por scripts/i18n.mjs: no editar a mano. -->\n');
fs.writeFileSync(path.join(root, 'en/index.html'), out);

const unused = Object.keys(dict).filter((k) => !used.has(k));
console.log(`i18n: en/index.html generado (${used.size} textos traducidos).`);
if (unused.length) console.log(`i18n: ${unused.length} traducciones sin usar (texto cambiado en index.html?):\n  - ` + unused.slice(0, 20).join('\n  - '));
