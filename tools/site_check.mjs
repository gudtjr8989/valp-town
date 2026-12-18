// VALP Town safety check. Runs on GitHub Actions for every push, and you can run it
// yourself with:  node tools/site_check.mjs
//
// It fails (red X on GitHub) when:
//   1. a text file (.html .js .css .json .svg .txt) is not valid UTF-8, or contains the
//      "broken letter" mark U+FFFD (what Korean turns into after a bad save)
//   2. a .js file, or a <script> block inside an .html file, has a JavaScript syntax error
//   3. an .html file points to a local file (js/..., css/..., images/...) that does not exist
//   4. a script from a CDN is loaded without an exact version (e.g. supabase-js@2)
// No packages needed: plain Node 18+.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(process.argv[2] || '.');
const TEXT_EXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt']);
const SKIP_DIRS = new Set(['.git', 'node_modules', '_site', 'conversation', 'claude-memory']);

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (!SKIP_DIRS.has(ent.name)) walk(path.join(dir, ent.name), out);
    } else if (TEXT_EXT.has(path.extname(ent.name).toLowerCase())) {
      out.push(path.join(dir, ent.name));
    }
  }
  return out;
}

const decoder = new TextDecoder('utf-8', { fatal: true });

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

function checkSyntax(rel, code, lineOffset = 0) {
  try {
    // Compiles only; nothing runs.
    new vm.Script(code, { filename: rel, lineOffset });
  } catch (e) {
    const stack = String(e.stack || e);
    const where = stack.split('\n')[0];
    err(rel, `JavaScript syntax error: ${e.message} (${where})`);
  }
}

const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const REF_RE = /\b(?:src|href)\s*=\s*["']([^"']+)["']/gi;
const CDN_RE = /https:\/\/(?:cdn\.jsdelivr\.net\/npm|unpkg\.com)\/((?:@[^/@"']+\/)?[^/@"']+)(@[^/"']*)?/gi;

function checkHtml(rel, abs, text) {
  // Inline <script> blocks (classic scripts only; JSON and modules are skipped).
  for (const m of text.matchAll(SCRIPT_RE)) {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
    if (type && !/^(text|application)\/javascript$/i.test(type)) continue;
    const body = m[2];
    const startLine = lineOf(text, m.index + m[0].indexOf('>') + 1) - 1;
    checkSyntax(`${rel} (inline <script>)`, body, startLine);
  }

  // Local files the page points to must exist.
  for (const m of text.matchAll(REF_RE)) {
    let ref = m[1].trim();
    if (/^(?:[a-z]+:|\/\/|#|\{|\$)/i.test(ref)) continue; // http:, mailto:, javascript:, anchors, templates
    ref = ref.split('#')[0].split('?')[0];
    if (!ref) continue;
    const target = ref.startsWith('/')
      ? path.join(ROOT, ref)
      : path.join(path.dirname(abs), decodeURI(ref));
    if (!fs.existsSync(target)) {
      err(rel, `line ${lineOf(text, m.index)}: points to "${m[1]}" but that file does not exist`);
    }
  }

  // CDN scripts need an exact version such as @2.120.1 (not @2 or @latest).
  for (const m of text.matchAll(CDN_RE)) {
    const ver = (m[2] || '').slice(1);
    if (!/^\d+\.\d+\.\d+/.test(ver)) {
      err(rel, `line ${lineOf(text, m.index)}: ${m[1]} is loaded without an exact version ("${m[0]}"). Use e.g. @2.120.1`);
    }
  }

  if (!/<meta\s+charset\s*=\s*["']?utf-8/i.test(text)) {
    warn(rel, 'no <meta charset="utf-8"> tag');
  }
}

const files = walk(ROOT);
for (const abs of files) {
  const rel = path.relative(ROOT, abs).split(path.sep).join('/');
  const buf = fs.readFileSync(abs);
  let text;
  try {
    text = decoder.decode(buf);
  } catch {
    err(rel, 'is NOT saved as UTF-8 (Korean and emoji will break). Re-save the file with "UTF-8" encoding.');
    continue;
  }
  const bad = text.indexOf('\uFFFD');
  if (bad !== -1) {
    err(rel, `line ${lineOf(text, bad)}: contains the broken-letter mark \uFFFD (text was damaged by a wrong encoding)`);
  }
  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    warn(rel, 'starts with a UTF-8 BOM (harmless, but not needed)');
  }
  const ext = path.extname(abs).toLowerCase();
  if (ext === '.js') checkSyntax(rel, text.replace(/^\uFEFF/, '').replace(/^#!.*/, ''));
  else if (ext === '.json') {
    try { JSON.parse(text.replace(/^\uFEFF/, '')); } catch (e) { err(rel, `JSON error: ${e.message}`); }
  } else if (ext === '.html') checkHtml(rel, abs, text);
}

for (const w of warnings) console.log(`warning  ${w}`);
for (const e of errors) console.log(`ERROR    ${e}`);
console.log(`\nChecked ${files.length} files: ${errors.length} error(s), ${warnings.length} warning(s).`);
if (errors.length) {
  console.log('Fix the errors above. On GitHub the site is NOT updated until this check passes.');
  process.exit(1);
}
