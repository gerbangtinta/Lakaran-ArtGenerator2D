#!/usr/bin/env node
/**
 * Lakaran Headless Vision Segmentation CLI (BiRefNet-lite MIT + MobileSAM Apache-2.0 on ONNX Runtime Web).
 *
 * Extracts clean, edge-decontaminated character, prop, or title PNG layers + exact `.lart` coordinates
 * and source theme palette (`manifest.json`) from a single image.
 *
 * Examples:
 *   # Auto foreground/character cutout (BiRefNet-lite, MIT)
 *   node scripts/segment.mjs --input poster.png --out-dir ./layers --cache-dir .cache/vision
 *
 *   # Promptable single character/title cutout (MobileSAM, Apache-2.0)
 *   node scripts/segment.mjs --input poster.png --out-dir ./layers --name hero --box 380,220,300,620 --cache-dir .cache/vision
 *
 *   # Multi-target batch JSON (encodes image ONCE, extracts all 5 characters + title in one boot)
 *   # targets.json: [{"name":"hero","box":[380,220,300,620]},{"name":"title","box":[120,1040,840,260]}]
 *   node scripts/segment.mjs --input poster.png --out-dir ./layers --targets targets.json --cache-dir .cache/vision
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const args = process.argv.slice(2);
const value = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

const inputPath = value('input');
const modeArg = value('mode', '');
const outDir = value('out-dir', 'segmented');
const cacheDir = value('cache-dir', '');
const targetsPath = value('targets', '');
const boxArg = value('box', '');
const pointArg = value('point', '');
const nameArg = value('name', 'subject');
const feather = value('feather', '');
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/headless');

if (!inputPath) {
  console.error(
    'Usage: node scripts/segment.mjs --input <image> [--out-dir ./layers] [--name hero] [--box x,y,w,h] [--point x,y,1] [--targets targets.json] [--cache-dir .cache/vision]',
  );
  process.exit(1);
}

const targets = [];
if (targetsPath) {
  const parsed = JSON.parse(fs.readFileSync(targetsPath, 'utf8'));
  if (Array.isArray(parsed)) targets.push(...parsed);
} else if (boxArg || pointArg) {
  const target = { name: nameArg };
  if (boxArg) {
    const nums = boxArg.split(',').map(Number);
    if (nums.length === 4 && nums.every(Number.isFinite)) target.box = nums;
  }
  if (pointArg) {
    const nums = pointArg.split(',').map(Number);
    if (nums.length >= 2 && nums.every(Number.isFinite)) {
      target.points = [[nums[0], nums[1], nums[2] === 0 ? 0 : 1]];
    }
  }
  targets.push(target);
}

const validModes = new Set(['auto', 'birefnet', 'isnet', 'prompt']);
const request = {
  mode: validModes.has(modeArg) ? modeArg : targets.length > 0 ? 'prompt' : 'auto',
  ...(targets.length > 0 ? { targets } : { targets: [{ name: nameArg }] }),
  ...(feather ? { feather: Number(feather) } : {}),
};

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.wasm': 'application/wasm',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

const inputBytes = fs.readFileSync(inputPath);
const inputMime = mimeTypes[path.extname(inputPath).toLowerCase()] ?? 'image/png';

const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
  if (url === '/input-image') {
    res.setHeader('Content-Type', inputMime);
    res.end(inputBytes);
    return;
  }
  const file = path.join(dist, url === '/' ? 'segment.html' : url);
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404).end('not found');
      return;
    }
    res.setHeader('Content-Type', mimeTypes[path.extname(file).toLowerCase()] ?? 'application/octet-stream');
    res.end(data);
  });
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const launchOpts = { headless: true };
const context = cacheDir ? await chromium.launchPersistentContext(path.resolve(cacheDir), launchOpts) : null;
const browser = context ? null : await chromium.launch(launchOpts);

try {
  const page = context ? (context.pages()[0] ?? (await context.newPage())) : await browser.newPage();
  page.on('console', (m) => console.log('[segment]', m.text()));
  await page.addInitScript((reqPayload) => {
    window.__segmentRequest = reqPayload;
  }, request);

  await page.goto(`http://127.0.0.1:${port}/segment.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => Boolean(window.__segmentResult), null, { timeout: 600_000 });
  const result = await page.evaluate(() => window.__segmentResult);
  if (!result.ok) throw new Error(result.error);

  fs.mkdirSync(path.resolve(outDir), { recursive: true });
  const manifestLayers = [];
  for (const layer of result.layers) {
    const fileName = `${layer.name.replace(/[^a-z0-9_-]+/gi, '_')}.png`;
    if (layer.pngBase64) {
      fs.writeFileSync(path.join(outDir, fileName), Buffer.from(layer.pngBase64, 'base64'));
    }
    manifestLayers.push({
      name: layer.name,
      file: fileName,
      x: layer.x,
      y: layer.y,
      width: layer.width,
      height: layer.height,
      maskCoverage: Number(layer.maskCoverage.toFixed(4)),
    });
  }

  const manifest = {
    source: path.basename(inputPath),
    model: result.model,
    width: result.width,
    height: result.height,
    palette: result.palette,
    layers: manifestLayers,
  };
  fs.writeFileSync(path.join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(JSON.stringify(manifest, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
} finally {
  if (context) await context.close();
  if (browser) await browser.close();
  server.close();
}
