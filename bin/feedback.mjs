#!/usr/bin/env node
/**
 * Lakaran ArtGenerator2D CLI QA & Auto-Fix Runner.
 * Runs zero-cost deterministic checks and microgrid layout diagnostics against any `.lart` file.
 *
 *   node bin/feedback.mjs --input project.lart [--fix] [--out fixed.lart] [--microgrid] [--svg-out grid.svg]
 */

import fs from 'node:fs';
import {
  MODEL_NODE_DEFS,
  clampUnsolicitedZoom,
  createMicrogridDiagnosticHook,
  evaluateFilm,
  filmOf,
  parseLart,
  runDeterministicChecks,
  serializeLart,
  stripBlockingNodes,
  validateGraph,
} from '../dist/index.js';

const args = process.argv.slice(2);
const value = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

const inputPath = value('input');
const outPath = value('out');
const svgOutPath = value('svg-out');
const autoFix = args.includes('--fix');
const useMicrogrid = args.includes('--microgrid');
const gridCols = Number(value('grid-cols', '8')) || 8;
const gridRows = Number(value('grid-rows', '6')) || 6;

if (!inputPath) {
  console.error(
    'Usage: node bin/feedback.mjs --input project.lart [--fix] [--out fixed.lart] [--microgrid] [--grid-cols 8] [--grid-rows 6] [--svg-out grid.svg]',
  );
  process.exit(1);
}

const parsed = parseLart(fs.readFileSync(inputPath, 'utf8'));
if (!parsed.ok) throw new Error(parsed.error);

let graph = parsed.document.graph;
const validationIssues = validateGraph(graph, MODEL_NODE_DEFS, {
  assets: new Set(Object.keys(parsed.document.assets ?? {})),
});
const beforeFaults = runDeterministicChecks(graph, {
  width: parsed.document.canvas.width,
  height: parsed.document.canvas.height,
});

if (autoFix && beforeFaults.length > 0) {
  graph = clampUnsolicitedZoom(stripBlockingNodes(graph)).graph;
}
const afterFaults = runDeterministicChecks(graph, {
  width: parsed.document.canvas.width,
  height: parsed.document.canvas.height,
});

let microgrid = null;
if (useMicrogrid) {
  const filmSeconds = filmOf(graph)?.seconds ?? 4;
  const sampleTimes = filmSeconds > 0.5 ? [0, filmSeconds * 0.5, Math.max(0, filmSeconds - 0.1)] : [0];
  const plans = sampleTimes.map((time) =>
    evaluateFilm(graph, {
      width: parsed.document.canvas.width,
      height: parsed.document.canvas.height,
      time,
      includeProxy: false,
    }),
  );
  const hook = createMicrogridDiagnosticHook({ cols: gridCols, rows: gridRows });
  const bundle = hook(plans);
  if (bundle) {
    if (svgOutPath) fs.writeFileSync(svgOutPath, bundle.svgOverlay, 'utf8');
    microgrid = {
      sampledTimes: sampleTimes,
      coarseCollisions: bundle.coarse.collisions,
      safeZonesCount: bundle.coarse.safeZones.length,
      outOfBounds: bundle.coarse.outOfBounds,
      focusedCell: bundle.focused?.parentCellId ?? null,
      suggestedShift: bundle.focused?.suggestedShift ?? bundle.coarse.suggestedShift ?? null,
    };
  }
}

if (outPath) {
  const outDoc = { ...parsed.document, graph };
  fs.writeFileSync(outPath, serializeLart(outDoc));
}

console.log(
  JSON.stringify(
    {
      ok:
        validationIssues.length === 0 &&
        afterFaults.length === 0 &&
        (!microgrid || microgrid.coarseCollisions.length === 0),
      input: inputPath,
      fixed: autoFix,
      validationIssues,
      beforeCount: beforeFaults.length,
      afterCount: afterFaults.length,
      faults: afterFaults,
      ...(microgrid ? { microgrid } : {}),
    },
    null,
    2,
  ),
);
if (validationIssues.length > 0 || afterFaults.length > 0) process.exitCode = 1;
