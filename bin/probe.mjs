#!/usr/bin/env node
/**
 * Lakaran ArtGenerator2D CLI Media Probe.
 * Inspects MP4/WebM metadata (duration, video codec/size, audio codec/channels) before authoring a `.lart`.
 *
 *   node bin/probe.mjs path/to/clip.mp4
 */

import fs from 'node:fs';
import { probeMediaBuffer } from '../dist/probe.js';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node bin/probe.mjs <file.mp4|file.webm>');
  process.exit(1);
}

const bytes = new Uint8Array(fs.readFileSync(target));
const info = await probeMediaBuffer(bytes);
console.log(JSON.stringify({ file: target, bytes: bytes.byteLength, ...info }, null, 2));
