#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

/**
 * The Lakaran CLI: render a `.lart` to a file, headless, with optional external AI provider bridge
 * (e.g. AGY / Gemini CLI invoking Nano Banana for `ai-source` and `frame-sequence` nodes).
 *
 *   node scripts/render.mjs --out demo.mp4 [--fps 24] [--duration 4] [--width 1920] [--height 1080]
 *     [--input project.lart] [--provider-cmd "node my-nanobanana.mjs"] [--provider-url http://127.0.0.1:8088/generate]
 *
 * The container is whatever the browser can encode: MP4/H.264 when available, WebM/VP9 otherwise.
 * A `.mp4` output path is renamed to `.webm` when the fallback is the one that ran.
 *
 * Exit codes: 0 written, 1 failed.
 */

const args = process.argv.slice(2);
const value = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};

const out = value('out', 'lakaran.mp4');
const png = value('png', '');
const strip = value('strip', '');
const stripFrames = value('frames', strip ? '8' : '');
const fps = value('fps', '24');
const start = value('start', '0');
const duration = value('duration', '4');
const width = value('width', '');
const height = value('height', '');
const bitrate = value('bitrate', '');
const input = value('input', '');
const mediaDir = value('media-dir', '');
const cacheDir = value('cache-dir', '');
const headless = args.includes('--headless');
const noAudio = args.includes('--no-audio');
const audioOnly = args.includes('--audio-only');
const providerCmd = value('provider-cmd', '');
const providerUrl = value('provider-url', '');
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/headless');
// A render that speaks or spans several minutes may download a voice and encode thousands of frames.
const basePatience = input && !noAudio && fs.readFileSync(input, 'utf8').includes('"voice"') ? 900_000 : 120_000;
const patience = Math.max(basePatience, Math.round(Number(duration || 4) * 15_000));

/**
 * Optional CLI provider bridge: resolves `ai-source` / `frame-sequence` requests via an external
 * command (such as an AGY/Gemini CLI wrapper calling Nano Banana) or HTTP endpoint, keeping model
 * keys and network calls strictly outside the Lakaran kernel.
 */
async function resolveExternalAssets(lartText) {
  if (!lartText || (!providerCmd && !providerUrl)) return {};
  const doc = JSON.parse(lartText);
  const nodes = doc?.graph?.nodes ?? [];
  const assets = {};
  for (const node of nodes) {
    if (node.type !== 'ai-source' && node.type !== 'frame-sequence') continue;
    const payload = JSON.stringify({
      nodeId: node.id,
      type: node.type,
      prompt: node.text ?? '',
      seed: Number(node.params?.seed ?? 1),
      width: Number(node.params?.width ?? doc?.canvas?.width ?? 1920),
      height: Number(node.params?.height ?? doc?.canvas?.height ?? 1080),
      references: Object.keys(doc?.assets ?? {}),
    });
    if (providerCmd) {
      const [bin, ...cmdArgs] = providerCmd.split(/\s+/);
      const stdout = execFileSync(bin, cmdArgs, { input: payload, encoding: 'utf8' }).trim();
      const parsed = JSON.parse(stdout);
      if (typeof parsed.dataUrl === 'string') assets[node.id] = parsed.dataUrl;
      if (parsed.frames && typeof parsed.frames === 'object') {
        for (const [k, v] of Object.entries(parsed.frames)) {
          if (typeof v === 'string') assets[`${node.id}:${k}`] = v;
        }
      }
    } else if (providerUrl) {
      const res = await fetch(providerUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
      });
      if (!res.ok) throw new Error(`Provider ${providerUrl} failed with ${res.status}`);
      const parsed = await res.json();
      if (typeof parsed.dataUrl === 'string') assets[node.id] = parsed.dataUrl;
    }
  }
  return assets;
}

const types = {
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
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wgsl': 'text/plain',
};

const mediaRoot = mediaDir ? path.resolve(mediaDir) : '';

const server = http.createServer((request, response) => {
  const url = decodeURIComponent((request.url ?? '/').split('?')[0]);
  if (url === '/input.lart') {
    if (!input) {
      response.writeHead(404).end('no input');
      return;
    }
    response.setHeader('Content-Type', 'application/json');
    response.end(fs.readFileSync(input));
    return;
  }
  if (mediaRoot && url.startsWith('/media/')) {
    const rel = url.slice('/media/'.length);
    const resolved = path.resolve(mediaRoot, rel);
    if (!resolved.startsWith(mediaRoot + path.sep) && resolved !== mediaRoot) {
      response.writeHead(403).end('forbidden');
      return;
    }
    fs.readFile(resolved, (error, data) => {
      if (error) {
        response.writeHead(404).end('not found');
        return;
      }
      response.setHeader('Content-Type', types[path.extname(resolved).toLowerCase()] ?? 'application/octet-stream');
      response.end(data);
    });
    return;
  }
  const file = path.join(dist, url === '/' ? 'index.html' : url);
  fs.readFile(file, (error, data) => {
    if (error) {
      response.writeHead(404).end('not found');
      return;
    }
    response.setHeader('Content-Type', types[path.extname(file)] ?? 'application/octet-stream');
    response.end(data);
  });
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const preResolvedAssets = input ? await resolveExternalAssets(fs.readFileSync(input, 'utf8')) : {};
const requestedExe = value('executable-path', '');
const useWebgl = args.includes('--webgl');
const detectedExe =
  requestedExe ||
  (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : '');
const launchArgs = useWebgl
  ? ['--use-gl=angle', '--use-angle=swiftshader-webgl', '--enable-webgl', '--ignore-gpu-blocklist']
  : ['--enable-unsafe-webgpu'];
const launchOpts = {
  headless,
  args: launchArgs,
  ...(detectedExe ? { executablePath: detectedExe } : {}),
};
const context = cacheDir
  ? await chromium.launchPersistentContext(path.resolve(cacheDir), launchOpts)
  : null;
const browser = context ? null : await chromium.launch(launchOpts);
try {
  const page = context ? (context.pages()[0] ?? (await context.newPage())) : await browser.newPage();
  page.on('console', (message) => console.log('[page]', message.text()));
  if (Object.keys(preResolvedAssets).length > 0 || mediaRoot) {
    await page.addInitScript(
      ({ map, hasMedia }) => {
        if (Object.keys(map).length > 0) window.__lakaranAssets = map;
        if (hasMedia) window.__lakaranMediaBase = '/media';
      },
      { map: preResolvedAssets, hasMedia: Boolean(mediaRoot) },
    );
  }
  let streamedChunks = [];
  await page.exposeFunction('__writeVideoChunk', (b64) => {
    streamedChunks.push(Buffer.from(b64, 'base64'));
  });
  const renderUrl = `http://127.0.0.1:${port}/headless.html?fps=${fps}&start=${start}&duration=${duration}${noAudio || strip ? '&noAudio=1' : ''}${audioOnly ? '&audioOnly=1' : ''}${strip ? `&stripFrames=${stripFrames || '8'}` : ''}${width ? `&width=${width}` : ''}${height ? `&height=${height}` : ''}${bitrate ? `&bitrate=${bitrate}` : ''}${useWebgl ? '&preference=webgl' : ''}${input ? '&src=/input.lart' : ''}${args.includes('--webm') ? '&container=webm' : ''}${args.includes('--av1') ? '&codec=av1' : ''}`;
  await page.goto(renderUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => Boolean(window.__renderResult), null, { timeout: patience });
  const result = await page.evaluate(() => window.__renderResult);
  if (!result.ok) throw new Error(result.error);
  const bytes = result.streamed ? Buffer.concat(streamedChunks) : Buffer.from(result.base64, 'base64');
  const target = strip
    ? strip
    : result.container === 'webm' && out.toLowerCase().endsWith('.mp4')
      ? out.replace(/\.mp4$/i, '.webm')
      : out;
  fs.mkdirSync(path.dirname(path.resolve(target)), { recursive: true });
  fs.writeFileSync(target, bytes);
  console.log(
    `wrote ${target} · ${result.width ?? 1920}x${result.height ?? 1080} · ${bytes.length} bytes · ${fps} fps · ${duration}s · ${result.container ?? 'mp4'} · ${result.codec ?? 'codec'} · ${result.backend ?? 'backend'} · stereo ${result.stereo ? 'yes' : 'no'} · providers ${result.providers?.join(',') ?? 'none'} · generated ${result.generated ?? 0} · missing ${result.missing ?? 0}`,
  );
  for (const line of result.unspoken ?? []) console.warn(`built-in voice used · ${line}`);
  if (png) {
    await page.locator('#stage').screenshot({ path: png });
    console.log(`wrote ${png} · the last rendered frame`);
  }

  if (args.includes('--twice')) {
    streamedChunks = [];
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => Boolean(window.__renderResult), null, { timeout: patience });
    const second = await page.evaluate(() => window.__renderResult);
    if (!second.ok) throw new Error(second.error);
    const again = second.streamed ? Buffer.concat(streamedChunks) : Buffer.from(second.base64, 'base64');
    const same = bytes.length === again.length && Buffer.compare(bytes, again) === 0;
    console.log(
      same
        ? `deterministic · ${again.length} bytes, identical to the first run`
        : `NOT deterministic · ${bytes.length} vs ${again.length} bytes`,
    );
    if (!same) process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
} finally {
  if (context) await context.close();
  if (browser) await browser.close();
  server.close();
}
