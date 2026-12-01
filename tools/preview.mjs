/* FAST SHOT PREVIEW - look at a set, a character or a shot NOW, instead of after a full render.
 *
 *   node tools/preview.mjs <Composition> <frame> [frame...]
 *   node tools/preview.mjs Lab3 0 100 200 300 400 500      -> six plates, one browser, one bundle
 *   node tools/preview.mjs QAL 12                          -> shot 12 of the long video
 *   SCALE=1 node tools/preview.mjs Lab3 400                -> full size (default is half)
 *
 * WHY THIS EXISTS
 * `npx remotion still` re-bundles the project AND starts a fresh Chrome on every call, so looking at
 * one frame costs about a minute. Looking at the art is exactly the step that gets skipped when
 * looking is slow, and skipping it is how a broken set reaches a 20-runner cloud compile.
 *
 * This bundles once into .cache/preview (and only rebuilds when something under src/ is newer),
 * opens ONE browser, and reuses both for every frame asked for. The first frame still pays for the
 * bundle; each extra frame after that is a few seconds.
 *
 * It renders at half size by default: this is for judging staging, pose, framing and light. For
 * judging the finished pixels use tools/qa_sheets.sh.
 */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import { existsSync, mkdirSync, readFileSync, statSync, readdirSync } from 'fs';
import { dirname, resolve, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);

const [comp, ...frames] = process.argv.slice(2);
if (!comp || !frames.length) {
  console.error('usage: node tools/preview.mjs <Composition> <frame> [frame...]');
  process.exit(2);
}

const BUNDLE = resolve(ROOT, '.cache/preview');
const OUT = resolve(ROOT, 'qa/preview');
mkdirSync(OUT, { recursive: true });

// newest mtime anywhere under src/, so an edit to any set invalidates the cached bundle
const newestSrc = (dir) => {
  let t = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    t = Math.max(t, e.isDirectory() ? newestSrc(p) : statSync(p).mtimeMs);
  }
  return t;
};
const stamp = resolve(BUNDLE, 'index.html');
const fresh = existsSync(stamp)
  && statSync(stamp).mtimeMs > Math.max(newestSrc(resolve(ROOT, 'src')), statSync(resolve(ROOT, 'engine.json')).mtimeMs);

let serveUrl = BUNDLE;
if (!fresh) {
  console.log('bundling (first run, or src changed)...');
  serveUrl = await bundle({ entryPoint: resolve(ROOT, 'src/index.ts'), outDir: BUNDLE, onProgress: () => {} });
} else {
  console.log('reusing cached bundle');
}

// the same browser the render pipeline uses, if setup.sh found one
const browserExecutable = existsSync(resolve(ROOT, '.browser'))
  ? readFileSync(resolve(ROOT, '.browser'), 'utf8').trim() : undefined;
const puppeteerInstance = await openBrowser('chrome', { browserExecutable });

const scale = Number(process.env.SCALE || 0.5);
const composition = await selectComposition({ serveUrl, id: comp, inputProps: {} });

const t0 = Date.now();
for (const f of frames) {
  const output = resolve(OUT, `${comp}_${f}.png`);
  const a = Date.now();
  await renderStill({
    composition, serveUrl, output, frame: Number(f), scale,
    imageFormat: 'png', overwrite: true, puppeteerInstance,
  });
  console.log(`  ${output}  (${((Date.now() - a) / 1000).toFixed(1)}s)`);
}
console.log(`${frames.length} frame(s) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
await puppeteerInstance.close(true, 'info', false);
