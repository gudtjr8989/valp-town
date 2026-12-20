// Loads one browser game engine (js/*.js) into its own sandbox, the way a page would (window.X = ...),
// so the rules can be tested in Node without a browser. Optional `seed` makes Math.random repeatable.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function seeded(seed) {           // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function load(file, name, seed) {
  const box = { window: {}, console };
  vm.createContext(box);
  if (seed != null) { box.__rnd = seeded(seed); vm.runInContext('Math.random = __rnd;', box); }
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), box, { filename: file });
  const api = box.window[name];
  if (!api) throw new Error(`${file} did not set window.${name}`);
  return api;
}

// values made inside the sandbox have the sandbox's own Array/Object, so copy them before deepEqual
export const plain = v => JSON.parse(JSON.stringify(v));
