// Automatic cache numbers. GitHub Actions runs this right before putting the site online:
//   node tools/stamp_versions.mjs <site folder> <output folder>
//
// It copies the site to the output folder and, in every .html file, sets the ?v= number
// of each local .js/.css file to a short fingerprint of that file's contents. Example:
//   <script src="js/town.js?v=20261218b">  ->  <script src="js/town.js?v=3f9a1c07">
// When town.js changes, its fingerprint changes, so phones download the new file at once.
// When it does not change, the number stays the same and phones keep their cached copy.
// So nobody needs to bump ?v= by hand any more (old hand-written numbers are fine; they get replaced).

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const SRC = path.resolve(process.argv[2] || '.');
const OUT = path.resolve(process.argv[3] || '../valp-town-site');
const SKIP = new Set(['.git', '.github', 'node_modules', '_site', 'tools']);

const outRel = path.relative(SRC, OUT);
const outInsideSite = !outRel.startsWith('..') && !path.isAbsolute(outRel);
if (OUT === SRC || outInsideSite) {
  console.error('The output folder must be outside the site folder.');
  process.exit(1);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, {
  recursive: true,
  filter: (p) => {
    const rel = path.relative(SRC, p);
    return !rel || !SKIP.has(rel.split(path.sep)[0]);
  },
});

const hashCache = new Map();
function fingerprint(file) {
  if (!hashCache.has(file)) {
    const h = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
    hashCache.set(file, h);
  }
  return hashCache.get(file);
}

const REF_RE = /(\b(?:src|href)\s*=\s*["'])([^"'?#:]+\.(?:js|css))(?:\?v=[^"'#&]*)?(["'#])/gi;

let pages = 0, refs = 0;
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) { walk(abs); continue; }
    if (!ent.name.toLowerCase().endsWith('.html')) continue;
    const text = fs.readFileSync(abs, 'utf8');
    const out = text.replace(REF_RE, (all, pre, ref, post) => {
      if (ref.startsWith('//')) return all;
      const target = ref.startsWith('/') ? path.join(OUT, ref) : path.join(path.dirname(abs), ref);
      if (!fs.existsSync(target)) return all; // site_check.mjs reports missing files
      refs++;
      return `${pre}${ref}?v=${fingerprint(target)}${post}`;
    });
    if (out !== text) fs.writeFileSync(abs, out);
    pages++;
  }
}
walk(OUT);

// pages.json: the list of pages in the site, so the arcade hub (js/arcade.js) knows which games exist
// with ONE small request instead of asking for every game page (48 requests on a slow phone).
const pageList = fs.readdirSync(OUT).filter(f => f.toLowerCase().endsWith('.html')).sort();
fs.writeFileSync(path.join(OUT, 'pages.json'), JSON.stringify(pageList));
console.log(`Stamped ${refs} file links in ${pages} pages -> ${path.relative(process.cwd(), OUT) || OUT}`);
