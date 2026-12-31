# Third-party notices — Lakaran ArtGenerator2D

This package ships or depends on the third-party components below. Full licence texts are in [`LICENSES/`](LICENSES/).

## Runtime & media

### pixi.js — MIT
- **Version:** 8.22.0 — 2D renderer (WebGPU / WebGL).
- **Licence text:** [`LICENSES/MIT-PIXI.txt`](LICENSES/MIT-PIXI.txt)
- **Copyright:** 2013-2023 Mathew Groves, Chad Engler

### earcut — ISC
- **Version:** 3.2.4 — transitive dependency of `pixi.js` for mesh triangulation.
- **Licence text:** [`LICENSES/ISC-EARCUT.txt`](LICENSES/ISC-EARCUT.txt)
- **Copyright:** 2026, Mapbox

### clipper2-js — BSL-1.0
- **Version:** 1.2.4 — polygon boolean, offset and clipping operations.
- **Licence text:** [`LICENSES/BSL-1.0.txt`](LICENSES/BSL-1.0.txt)

### mediabunny — MPL-2.0
- **Version:** 1.66.8 — primary MP4/WebM muxer and demuxer (unmodified).
- **Licence text:** [`LICENSES/MPL-2.0.txt`](LICENSES/MPL-2.0.txt)
- **Copyright:** 2026-present, Vanilagy and contributors
- **Source:** https://github.com/Vanilagy/mediabunny
- **Obligation:** file-level weak copyleft — retained unmodified and separated from Lakaran's own bundles.

### mp4-muxer & webm-muxer — MIT
- **Versions:** 5.2.2 and 5.1.4 — fallback MP4/WebM muxers.
- **Licence texts:** [`LICENSES/MIT-MP4-MUXER.txt`](LICENSES/MIT-MP4-MUXER.txt), [`LICENSES/MIT-WEBM-MUXER.txt`](LICENSES/MIT-WEBM-MUXER.txt)
- **Copyright:** 2022-2023 Vanilagy

### @dimforge/rapier2d-compat — Apache-2.0
- **Version:** 0.21.0 — optional lazy-loaded 2D rigid-body physics.
- **Licence text:** [`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt)
- **Copyright:** Dimforge / Sébastien Crozet and contributors
- **Source:** https://github.com/dimforge/rapier

### playwright — Apache-2.0
- **Version:** 1.56.0 — headless Chromium driver used by `bin/render.mjs`.
- **Licence text:** [`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt)

## Speech & audio (headless render)

### onnxruntime-web — MIT
- **Version:** 1.31.1 — WASM runtime for browser speech models (loaded on demand when a `voice` node speaks).
- **Licence text:** [`LICENSES/MIT-ONNXRUNTIME.txt`](LICENSES/MIT-ONNXRUNTIME.txt)
- **Copyright:** Microsoft Corporation

### pocket-tts-js — MIT
- **Version:** 0.1.0 — Pocket TTS engine wrapper (model licence below).
- **Licence text:** [`LICENSES/MIT-POCKET-TTS-JS.txt`](LICENSES/MIT-POCKET-TTS-JS.txt)
- **Copyright:** 2026 vlapky

### @soprotts/onnx-web & @duckwork-ai/quack-tts — Apache-2.0
- **Versions:** 0.3.0 and 0.1.0 — Sopro v2 Turbo and Quack TTS engines.
- **Licence text:** [`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt)

### Tiny-TTS phoneme rules — Apache-2.0
- TypeScript port of Malay phonemiser rules (`g2p_ms.py`) from https://huggingface.co/Scicom-intl/Tiny-TTS.
- **Licence text:** [`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt)

### CMU Pronouncing Dictionary — BSD-2-Clause
- Downloaded on demand with the first English speech request; not bundled.
- **Licence text:** [`LICENSES/BSD-2-CMUDICT.txt`](LICENSES/BSD-2-CMUDICT.txt)
- **Copyright:** 1993-2015 Carnegie Mellon University

### Speech models (downloaded on demand, not bundled)
- **Tiny-TTS (default, Malay & English):** Apache-2.0 (`Scicom-intl/Tiny-TTS`).
- **Pocket TTS:** CC BY 4.0 — credit **Kyutai** wherever the voice is heard.
- **MMS Malay (trial, non-commercial):** CC BY-NC 4.0 — credit **Meta AI**, no commercial use.

### Vision segmentation models (fetched on demand, not bundled)
- **IS-Net Anime ONNX** (`skytnt/anime-seg`) — Apache-2.0 (auto character/illustration cutout on WASM CPU).
- **MobileSAM ONNX** (`Acly/MobileSAM`) — Apache-2.0 (promptable box/point cutout).

### FluidR3_GM soundfont (fetched on demand, not bundled)
- Recordings by Frank Wen via `gleitz/midi-js-soundfonts` (CC BY 3.0). Credit it in published works that use recorded instruments.
