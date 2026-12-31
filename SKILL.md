---
name: lakaran-art-generator
description: >
  Headless procedural 2D studio for creating images, posters, infographics, motion graphics,
  rigged animations, and MP4/WebM videos with audio from `.lart` node graphs. Use whenever a user
  asks what ArtGenerator can do, or wants to author, validate, or render 2D art/video headlessly.
---

# Lakaran ArtGenerator2D — AI Agent Skill (Claude Code, Codex, Antigravity)

Use this package directly — do **not** write external FFmpeg/Python/Canvas scripts when ArtGenerator nodes already handle it.

## What ArtGenerator can do

When the user asks *"what can ArtGenerator do?"* or *"what tools are available?"*, present these capabilities clearly (grouped, concise, practical):

Headless procedural 2D studio for images, motion graphics, animation, and video with audio.

Every output is derived from a deterministic `.lart` node graph. Author graphs by code or AI, validate with zero-cost QA, and render PNGs, contact strips, or MP4/WebM videos headlessly.

### Workflow & Video Production
Event-driven scenes, multi-track NLE timelines, reusable recipes, QA checks, and headless export.
- Event-driven scenes (`on:start`, `on:end`, `on:voice-end`, `on:beat`, `on:word`) instead of manual timestamps
- Multi-track video & compound clips, transitions, smart canvas reframe, and external MP4/WebM footage
- Zero-cost QA (`feedback` checks + microgrid overlap detection) and headless PNG / contact-strip / MP4 / WebM render
- Ready-made poster, infographic, slide, filmic, and worked-example recipes in `cookbook.json`
- **Key nodes:** `video-renderer`, `scene`, `combine-scenes`, `action-chain`, `action-trigger`, `action-gate`, `video-source`, `video-trim`, `video-stack`, `video-track`, `compound-clip`, `speed-ramp`, `track-point`, `canvas-size`

### Post-Process & VFX
Compositing passes, lighting, shadows, reflections, keying, masking, and one-node VFX cards.
- Rim lighting, contact floor shadows, unified cutout silhouettes, and rippled water reflections
- Chroma-key green/blue screen removal, pixelate/blur censor, masks, mattes, blend modes, and adjustment layers
- 31 built-in one-node VFX scenes via `effect` (fire, rain, nebula, underwater, explosions, portals, beams)
- **Key nodes:** `fx`, `light`, `floor-shadow`, `water`, `silhouette`, `chroma-key`, `censor`, `mask`, `matte`, `blend`, `adjustment-layer`, `pixel-pass`, `stage-pass`, `effect`, `slash`

### Color Grading & Looks
Filmic color grading plus stackable painterly, sketch, papercut, pixel, and stage looks.
- Exposure, contrast, saturation, shadows/highlights, vignette, grain, and color ramps
- 11 stackable RGBA picture looks (`look-oil`, `look-painterly`, `look-sketch`, `look-outline`, `look-papercut`, `look-godrays`, `look-pixel`, `look-stage`, etc.)
- **Key nodes:** `color-grade`, `grade`, `color-ramp`, `look-vector`, `look-painterly`, `look-oil`, `look-metal`, `look-sketch`, `look-outline`, `look-papercut`, `look-godrays`, `look-tone`, `look-pixel`, `look-stage`

### Drawing & Shapes
Procedural vector geometry, boolean ops, bitmap textures, hand-drawn layers, and painting styles.
- Shapes (rect, ellipse, triangle, polygon, star), Bezier curves, path trimming, boolean ops, repeaters, and animated brushes
- Seeded procedural noise (Perlin, fBm, Voronoi, domain warp), patterns, gradients, stripes, and hand-painted frame layers
- 8 drawing styles (`toon`, `watercolour`, `paper-sketch`, `cutout`, `pixel-arcade`, etc.)
- **Key nodes:** `shape`, `path`, `vector-bezier`, `vector-boolean`, `vector-repeat`, `animated-brush`, `blocking`, `solid`, `gradient`, `stripes`, `noise`, `proc-noise`, `pattern`, `paint`

### Motion Graphics & Typography
Styled text, karaoke subtitles, animated vector morphs, camera choreography, and live machines.
- Rich typography (`text`, reusable `text-style`, `lettering`) and auto-timed karaoke `subtitle` pills synced to voice
- Vector path morphing, follow-path motion, 15 NLE transitions, and animated camera pan/shake/parallax
- 9 animated mechanical diagrams via `machine` (gears, engines, turbines, belts) with auto-placed labels
- **Key nodes:** `text`, `text-style`, `lettering`, `subtitle`, `transform`, `camera`, `transition`, `vector-morph`, `vector-follow-path`, `machine`

### Animation, Rigs & Simulation
Procedural timing, skeletal/IK puppets, lip-sync, crowds, cloth, rigid-body physics, and particles.
- Keyframes, curves, springs, ADSR envelopes, oscillators, and stop-motion cadence stepping
- 2D bone rigs with IK (`rig-bone`, `rig-skin`, `rig-goal`), preset motions (`rig-motion`: walk, wave, dance, talk), `mouth` lip-sync, and `crowd`
- Particle emitters/bursts with wind, vortex, turbulence, lightning, cloth simulation, mesh warp, and 2D physics
- **Key nodes:** `keyframe`, `curve`, `spring`, `envelope`, `oscillate`, `step-time`, `rig-bone`, `rig-skin`, `rig-goal`, `rig-motion`, `character`, `mouth`, `mouth-style`, `crowd`, `cloth`, `mesh`, `warp`, `emitter`, `burst`, `lightning`, `physics-world`

### Audio, Voice & AI Media
TTS speech, multi-instrument music, ambient soundscapes, audio mixing, and external AI/image hooks.
- Voice synthesis (`voice`), recorded & Nusantara acoustic instruments (`music`), ambience, sidechain ducking, EQ/filters, and beat detection
- External image/sequence sockets (`picture`, `ai-source`, `frame-sequence`) and multi-shot 2D cartoon direction (`lakaran:cartoon`)
- **Key nodes:** `voice`, `music`, `audio-ambience`, `audio-file`, `audio-duck`, `audio-filter`, `audio-beat`, `audio-track`, `picture`, `ai-source`, `frame-sequence`

## Reference files (read these, not minified `dist/`)
- **Full node/socket/param schema:** `api/catalog.json`
- **Ready-to-adapt `.lart` recipes & worked examples:** `api/cookbook.json` (start with `example-living-poster` for motion-first poster videos)
- **Detailed node authoring guide:** `api/skill.md`
- **TypeScript API signatures ("class headers"):** `dist/index.d.ts`

## Guided Editing Workflow (use Ask Mode / multiple-choice UI)

Whenever the user uploads an image or asks to make a video, follow this loop — do not jump straight to a final render:

1. **Inspect uploaded media:** Identify the original theme, palette, lighting, characters, props, text, and overlaps.
2. **Ask Mode — Description & Style:** Ask the user for the video goal/description and preferred visual style/mood (recommend choices faithful to the uploaded artwork).
3. **Generate Storyboard Strip:** Build the `.lart`, run `bin/feedback.mjs`, and render a storyboard contact sheet (`node bin/render.mjs --input project.lart --strip contact.png --frames 8 --headless`).
4. **Ask Mode — Proceed or Amend:**
   - **Amend:** Ask which area is off (cutout edges, lighting/exposure, motion, typography, pacing) → re-enter Ask Mode for that area → update and re-render the strip.
   - **Proceed:** Enter **Ask Mode — Audio** (TTS voice/language, acoustic/Nusantara/recorded music, ambience, or silent) → wire audio + subtitles → render final MP4/WebM.

## Mandatory Design Guardrails
- **No fake silhouette blobs:** Never draw dark `path`/`shape` polygons over a `picture` to fake silhouettes; use real alpha masks + `silhouette` (`unify: 1`) and `decontaminateEdge` for smooth, halo-free borders.
- **No overexposure:** Keep `exposure <= 0.65`, `brightness <= 1.35`, `glow <= 1.1`, `bloom <= 65`, and avoid stacking high-opacity additive layers over bright skies or titles.
- **Real motion, never a slideshow:** Use multi-depth parallax (`depth != 1`), subtle camera pan/drift (`zoom: 1`), `water` ripples, `emitter -> wind` particles, `cloth`, `rig-motion`, `warp`, or `animated-brush`.
- **Smooth typography:** Use eased `envelope`/`curve`/`spring` entrances — never harsh blinking boxes.
- **Quality audio:** Use acoustic/Nusantara `music` presets (`mood: 3..6`) or recorded `instrument` (`1..7`) + `audio-ambience` and fades — never raw dry default synth.

## Standard CLI workflow
1. Pick a starting recipe from `api/cookbook.json` and inspect exact params in `api/catalog.json`.
2. Author or edit a `.lart` JSON file (`format: "lart"`, default `1920x1080`, `camera.zoom = 1` unless asked).
3. Run zero-cost QA & microgrid layout check:
   ```bash
   node bin/feedback.mjs --input project.lart --fix --out project.lart --microgrid
   ```
4. Probe external MP4/WebM footage (if using `video-source`) or segment characters/text from an uploaded poster (IS-Net Anime Apache-2.0 on WASM CPU / MobileSAM Apache-2.0):
   ```bash
   # Extract characters + theme palette automatically on WASM CPU (IS-Net Anime, Apache-2.0)
   node bin/segment.mjs --input poster.png --out-dir ./layers --cache-dir .cache/vision

   # Extract individual overlapping characters or titles by box/point (MobileSAM, Apache-2.0)
   node bin/segment.mjs --input poster.png --out-dir ./layers --targets targets.json --cache-dir .cache/vision

   # Probe external video footage
   node bin/probe.mjs path/to/clip.mp4
   ```
5. Render a fast storyboard strip, single PNG frame, or full MP4/WebM video:
   ```bash
   # Storyboard contact sheet (8 frames in 1 boot)
   node bin/render.mjs --input project.lart --strip contact.png --frames 8 --headless

   # Single preview frame
   node bin/render.mjs --input project.lart --png preview.png --start 1.5 --headless

   # Full MP4/WebM + stereo audio export
   node bin/render.mjs --input project.lart --out output.mp4 --fps 24 --duration 10 --headless
   ```
