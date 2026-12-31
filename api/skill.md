---
name: art-generator-api
description: >
  Guide for external AI apps (Cendekia, storyboarding agents, CLI drivers) calling Lakaran's
  ArtGenerator2D / ArtEditor2D procedural studio to generate posters, infographics and slides from
  designed recipes, explanatory videos, stop-motion animations, and Higgsfield-style multi-layer
  anime shots with music and voice; to paint pictures with looks (oil, papercut, sketch, god rays); and
  to put a whole effect or a running machine in a film as one node.
license: Apache-2.0
---

# Lakaran ArtGenerator2D / ArtEditor2D — AI Integration Skill

Use this skill whenever an external AI app (such as **Cendekia**) authors `.lart` graphs, supplies
AI-generated images/frame sequences or TTS voice audio, or drives Lakaran's headless/iframe renderer.

## 0. What ArtGenerator can do

When a user asks *"what can ArtGenerator do?"* or *"what tools are available?"*, summarize these
capabilities clearly (concise, grouped by area — enough to show the real tools without dumping every
raw parameter):

<!-- capabilities: written by `npm run catalog` -->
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
<!-- /capabilities -->

## 0.5. Guided Editing Workflow & Strong Design Guardrails

Whenever a user uploads an image/media or asks to create/edit a video, **follow this interactive workflow**
(using your host's Ask Mode / multiple-choice question UI where available):

1. **Inspect uploaded media first:** Read the image/video carefully — note its exact theme, dominant
   palette, lighting direction, characters, props, text, and layer overlaps.
2. **Ask Mode — Description & Style:** Present concise multiple-choice questions asking for:
   - The **goal / story beat** (description of what should happen in the video), and
   - The **visual style / mood** (recommend options that respect the original artwork's palette and tone).
3. **Generate Storyboard first:** Build the `.lart` graph and render a storyboard contact strip
   (`--strip contact.png --frames 8`) so the user sees the real planned shots before committing to full render.
4. **Ask Mode — Proceed or Amend:**
   - **If Amend:** Ask *which specific part* needs changes (cutout/edges, lighting/exposure, motion/pacing,
     typography, composition), re-enter Ask Mode for that area, update the `.lart`, and re-render the strip.
   - **If Proceed:** Enter **Ask Mode — Audio** (narration/TTS language & engine, acoustic/recorded music
     preset, ambient soundscape, or silent/external audio) → wire audio & subtitles → render final MP4/WebM.

### Mandatory Design Guardrails (never violate these)
- **Never fake silhouettes with manual dark blobs:** Never draw crude dark `path`/`shape` polygons over a
  `picture` to mimic character silhouettes. Always use real segmented alpha masks (`scripts/segment.mjs` / `bin/segment.mjs`
  using IS-Net Anime Apache-2.0 on WASM CPU or MobileSAM Apache-2.0) passed through the `silhouette` node (`unify: 1`) and soften
  cutout borders (`decontaminateEdge`) so edges never look harsh or pasted.
- **Protect highlight headroom (no overexposure):** Keep `color-grade`/`grade` `exposure <= 0.65`,
  `brightness <= 1.35`, `fx` `glow <= 1.1`, `stage-pass` `bloom <= 65`, and never stack 3+ high-opacity
  additive (`blend: 1/2`) layers over bright skies or golden titles.
- **No static slideshows:** Every video must use real Lakaran motion — multi-depth parallax (`depth != 1`),
  subtle camera pan/drift (`zoom: 1` pinned unless asked), `water` ripples, atmospheric `emitter -> wind`
  particles, `cloth`, `rig-motion`, `warp`, or `animated-brush` (see `example-living-poster` in `cookbook.json`).
- **Smooth, eased typography:** Never flash raw un-eased bars or blinking highlights over titles; animate
  text with smooth `envelope`/`curve`/`spring` easing and palette-matched colours.
- **Cinematic audio, never dry default synth:** Pair videos with acoustic/Nusantara presets (`music` `mood: 3..6`)
  or recorded `instrument` (`1..7`) plus `audio-ambience` and smooth `fadeIn`/`fadeOut` envelopes.

## 1. Discovery endpoints

When `ArtEditor2D` is running (e.g. `http://127.0.0.1:5179`) or built into `dist/`:

| Endpoint | Purpose |
| --- | --- |
| `GET /api/catalog.json` | Machine-readable list of every node type, role, sockets, params, choices, and defaults |
| `GET /api/cookbook.json` | Ready-to-adapt `.lart` recipes (designed posters, infographics and slides with fill-in `slots`, and filmic shots, and a worked example for every family of nodes) + `postMessage` & `window.__lakaran` protocol reference |
| `GET /api/skill.md` | This portable playbook |
| `GET /sample/index.json` | Bundled sample `.lart` demos (`FilmDemo.lart`, `WaterMolecules.lart`) |
| `GET /headless.html?fps=24&duration=4&src=...` | Headless render surface for CLI / Playwright |

## 2. Everything there is, by name

Numbers, sockets and defaults of each are in `/api/catalog.json`; an example of each, wired up, is in
`/api/cookbook.json` (`style: "worked-example"` has one for each family).

<!-- names: written by `npm run catalog` -->
| Family | Nodes |
| --- | --- |
| animation | `color-ramp`, `constant`, `curve`, `envelope`, `film-progress`, `keyframe`, `math`, `oscillate`, `spring`, `step-time`, `vec-math` |
| audio | `audio-ambience`, `audio-beat`, `audio-clip`, `audio-duck`, `audio-file`, `audio-filter`, `audio-noise`, `audio-track`, `music`, `tone`, `voice` |
| bitmap | `gradient`, `noise`, `paint`, `pattern`, `proc-noise`, `solid`, `stripes` |
| card | `effect`, `machine` |
| compositor | `adjustment-layer`, `blend`, `camera`, `canvas-size`, `censor`, `chroma-key`, `color-grade`, `crowd`, `floor-shadow`, `fx`, `grade`, `light`, `mask`, `matte`, `pixel-pass`, `silhouette`, `stage-pass`, `transform`, `transition`, `water` |
| generator | `ai-source`, `frame-sequence`, `picture` |
| group | `group` |
| image | `layer`, `output` |
| look | `look-godrays`, `look-metal`, `look-oil`, `look-outline`, `look-painterly`, `look-papercut`, `look-pixel`, `look-sketch`, `look-stage`, `look-tone`, `look-vector` |
| mesh | `cloth`, `mesh`, `warp`, `warp-pins` |
| particle | `attractor`, `burst`, `collide`, `emitter`, `follow-path`, `kill`, `lightning`, `select`, `trail`, `turbulence`, `tween`, `vortex`, `wind` |
| physics | `physics-body`, `physics-joint`, `physics-world` |
| rig | `bone`, `character`, `deform`, `ik`, `rig-bone`, `rig-goal`, `rig-motion`, `rig-skin` |
| text | `lettering`, `subtitle`, `text`, `text-style` |
| vector | `animated-brush`, `blocking`, `mouth`, `mouth-style`, `path`, `shape`, `slash`, `vector-bezier`, `vector-boolean`, `vector-follow-path`, `vector-morph`, `vector-repeat` |
| video | `action-chain`, `action-gate`, `action-trigger`, `combine-scenes`, `compound-clip`, `scene`, `speed-ramp`, `track-point`, `video-clip`, `video-output`, `video-renderer`, `video-source`, `video-stack`, `video-track`, `video-trim` |

- **Effects**, the text of an `effect` node: `forest-fire`, `underwater`, `wind`, `ruins`, `dust-storm`, `clouds`, `nebula`, `particles-fire`, `particles-wind`, `particles-thunder`, `particles-water`, `particles-splash`, `particles-disintegrate`, `particles-scatter`, `particles-explosion`, `particles-smoke`, `particles-godray`, `particles-flare`, `particles-bokeh`, `particles-collide`, `particles-beam`, `particles-portal`, `particles-flashbang`, `particles-swirl`, `particles-cloud`, `particles-shot`, `particles-rain`, `particles-wobble`, `particles-underwater`, `particles-heatwave`, `particles-scifi`.
- **Machines**, the first word in the text of a `machine` node: `gears`, `belt`, `petrol-engine`, `diesel-engine`, `steam-turbine`, `gas-turbine`, `jet-engine`, `wind-turbine`, `water-turbine`.
- **Styles**, for drawings of your own and for machines: `paper-sketch`, `sketcher`, `cutout`, `watercolour`, `toon`, `flat-2d`, `pixel-arcade`, `step-by-step`.
- **Looks**, for pictures:
  - `look-vector`: Flat patches of the few colours the picture is made of, with clean edges
  - `look-painterly`: Soft dabs of a brush on paper, edges kept
  - `look-oil`: Thick strokes that follow the shapes, with ridges that catch the light
  - `look-metal`: The picture pressed into a sheet of brushed metal, tinted by its own colours
  - `look-sketch`: Pencil lines on paper, with hatching that crosses where the picture is dark
  - `look-outline`: Ink lines round the shapes, laid over the picture or on clean paper
  - `look-papercut`: A few sheets of plain paper, each cut with scissors and laid on the one before; the crunch of every cut can be set (-1 takes the crunch of all)
  - `look-godrays`: Shafts of light from a lamp through the gaps in the picture, over it or by themselves
  - `look-tone`: Leans the shadows to one colour and the lights to another, so that pictures from many places belong together
  - `look-pixel`: Coarse hard-edged pixels, ordered dithering and crisp ink borders (Games/Fighting style)
  - `look-stage`: Warm/cool stage colour grade with soft bloom, floor light pool, vignette and subtle film grain
<!-- /names -->

## 3. Node ontology (how to think when building a scene)

Always structure a `.lart` graph in four clean stages, left to right:

1. **Components** (`role: "component" | "generator"`) — visual & audio content:
   - Bitmap: `solid`, `gradient`, `stripes`, `noise`, `proc-noise` (`mode`: `0` Perlin, `1` fBm clouds, `2` Voronoi cellular, `3` Domain Warp; seeded, scrollable via `offsetX`/`offsetY`), `pattern` (`mode`: `0` Checker, `1` Grid, `2` Dots/Halftone, `3` Hex, `4` Brick, `5` Waves, `6` Rings, `7` Radial, `8` Conic)
   - Vector & Text: `shape` (`kind`: `0`=Rect, `1`=Ellipse, `2`=Triangle; `color`, `alpha`, `strokeColor`, `strokeWidth`, `rotation`, `radius` = rounded corners on an unrotated Rect, capped at half the short side — cards, tiles and pills), `blocking` (greyscale depth-shaded layout/placement proxy for rough storyboards, posters and environments — automatically tagged `proxy: true` so final renders strip it), `path` (`text` = `"x,y; x,y; …"`; stroke, fill, `dash`/`gap`, `arrowEnd`), `text` (`text` string, `x`, `y`, `size`, `color`, `align`: `0`=Left, `1`=Centre, `2`=Right, plus the style fields below), `text-style` (a reusable style; see **Text style**)

   **Text style.** Every `text` node carries the full style, and a `text-style` node carries the same
   fields plus a free font-family name in its `text` (any installed or uploaded family, e.g. `"Inter"`).
   Wire a `text-style` into a text node's `slot: "style"` and it wins for **every** style field, so one
   style drives all titles or all captions; position, content and `align` stay on the text node. Fields
   (all numeric, all animatable through `value:<param>`):
   - `font`: stock stack — `0` System UI (default), `1` Sans, `2` Serif, `3` Mono, `4` Rounded,
     `5` Condensed, `6` Display, `7` Handwritten. On a `text-style` it is the fallback behind the named family.
   - `weight` `300`–`900` (default `400`), `italic` `0`/`1`.
   - `wrap`: wrap width in px (`0` = one line; long words break). Wrapped lines follow `align`.
   - `lineHeight`: multiple of `size` (`0` = the font's own); `letterSpacing` in px.
   - `highlight` (hex) + `highlightAlpha` (`0` = off) + `highlightPadding` + `highlightRadius`: a
     rounded box behind the text — a marker highlight, a label chip or a caption pill.
   - `outline` (hex) + `outlineWidth` (`0` = off): a stroke around the glyphs.

   Left at their defaults these fields change nothing, so an older `.lart` draws exactly as before.
   - Particles & Mesh: `emitter` or `burst` (supports `emitterShape`: `0` Point, `1` Line, `2` Rect, `3` Ring, `4` Grid, `5` Spiral, `6` Vector via `slot: "shape"`, `7` Image/Pattern via `slot: "mask"`; `particleShape`: `0` Circle, `1` Square, `2` Triangle, `3` Star, `4` Streak, or custom `text` sprite asset id; multi-colour lifetime ramp `color`/`colorMid`/`colorEnd`, `spin`, `fadeIn`, and seamless `loopDuration`), `lightning` (stepped branching electric bolt with sparks and seamless `loopDuration`), and modifiers `turbulence`, `wind`, `vortex`, `attractor`, `collide`, `tween`, `select`, `kill`, each taking incoming points on `slot: "in"`; `mesh`
   - Cards: `effect` and `machine`, one node for a whole scene; see **Effects and machines as one node**
   - AI Sockets: `ai-source` (single image), `frame-sequence` (per-frame or **multi-layer** image sequence)
   - Pictures: `picture` — an existing image by asset id (its `text`), drawn in its own `x`, `y`,
     `width`, `height` box with `cropX/Y/W/H` and the **Picture style** below. Never generated. Use it
     for every figure, photo, plot or logo on a poster or slide; see **Pictures and fonts in the `.lart`**.

   **Picture style** (on `picture`, `ai-source` and `frame-sequence`; numeric, animatable through `value:<param>`;
   never part of the generation cache key, so restyling does not regenerate the picture):
   - `fit`: `0` Stretch (default: the picture or its crop is stretched to `width` × `height`),
     `1` Cover (fills the box at the picture's aspect, cropping the overflow), `2` Contain (shows all of
     it, centred). Fit works inside a `cropX/Y/W/H` crop when one is set.
   - `focusX`, `focusY` (0–1, default `0.5`): the point `Cover` keeps in view — `focusY: 0` keeps the top.
   - `shape`: `0` Rectangle, `1` Rounded (`radius` px), `2` Circle (an ellipse in a non-square box),
     `3` Arch (a semicircular top as wide as the picture).
   - `tint` (hex) + `tintAmount` (0–1, `0` = off): recolours toward one colour by luminance — `1` is a
     full monotone, so photos and figures from different sources share one palette.
   - `paint` (`example-paint` in the cookbook) shows drawings made by hand, each a picture in `assets`. Its text says from which frame each is
     seen, `"0:first, 3:second, 5:-"`, where `-` is an empty one; `fps` is how many frames go by in a second (default `12`). `after`: `0`
     holds the last one, `1` starts again after `length` frames. `x`, `y`, `width`, `height` are the box every drawing fills.
     Wire a picture into `slot: "under"` to have the drawings lie over it: put the `paint` between the `picture` and what bends it
     (`warp`, `rig-skin`), and the paint moves along. A person paints on it in the editor.
2. **Character & Animation** (`role: "character" | "animation"`) — motion, rigs & constraints:
   - `character`: binds an image or `frame-sequence` (`slot: "source"`) to a `bone` or `ik` rig (`slot: "rig"`), with clamped `angle`, stop-motion `cadence` (e.g. `8` or `12` fps), and seeded `wobble`
   - **A drawing moved by bones** (`example-puppet` in the cookbook): put a `rig-skin` between a picture (`slot: "source"`) and its layer, and wire each `rig-bone` that may move it into `slot: "bone"`, which takes any number of wires.
     - A `rig-bone` is laid over the untouched drawing with `x`, `y` (its pivot), `length` and `rest` (its direction in degrees, `0` right, `90` down), all in the drawing's own pixels. `angle` turns it from there, `moveX`/`moveY` shift it, `stretch` lengthens it; at `0, 0, 0, 1` the drawing is unchanged. Wire the bone it hangs on into `slot: "parent"`. `minAngle`/`maxAngle` hold for its own turn, with and without a goal.
     - Inverse kinematics: wire a `rig-goal` into the `slot: "goal"` of the **lower** bone of a pair, for a hand the forearm. That bone and the one it hangs on bend until its tip is on the goal's `x`, `y` (the drawing's pixels). `side` picks the way the joint bends; `blend` goes from the bones' own turns (`0`) to the goal (`1`).
     - **Ready-made movements** (`example-movement`): wire a `rig-motion` into `slot: "motion"` of the bone the whole body hangs on (the hips). `kind` is `0` breathe, `1` walk, `2` wave, `3` clap, `4` dance, `5` talk; `start`, `end` and `fade` say when, `pace` how many beats (or steps) a second. Movements go one over another by a `motion` wire from one to the next: `breathe -> walk -> wave -> hips`. Prefer these to keys on every joint.
       Bones are known by their names in English or Malay (`Left thigh`, `Right forearm`, `Head`, `Plume`, `paha kiri`) or by `part`; a leg needs a thigh and a shin, an arm an upper arm and a forearm. Set `facing` to `1` for a body drawn facing left and `2` for one seen from the front. A walk takes `steps` steps of `step` pixels (`0` fits the legs), feet on the floor do not slide; `rise` is the height of a stair (minus goes down); `travel: 0` walks on the spot for a backdrop that scrolls by `pace * step` pixels a second. Keys and goals of the bones go on working under a movement.
     - One skeleton may move many pictures, each through a `rig-skin` of its own: wire one bone for a part that is stiff, two or more for one that bends. `softness` is how many pixels a joint bends over, `firmness` how sharply bones part, `pull` how strongly one bone holds.
   - `warp` bends whatever comes into `slot: "in"` by nine handles over its box, row by row: `x0`/`y0` is the top left one, `x4`/`y4` the middle, `x8`/`y8` the bottom right, each a shift in pixels. `warp-pins` places free deformation pins anywhere (`"x,y:dx,dy; …"`) with smooth radial falloff, on top of bones or standalone. `rig-goal` also carries `fk` (`0` IK goal / `1` FK own turns).
   - Animation & math value nodes: `oscillate`, `keyframe`, `curve` (multi-keyframe `"t:v, t:v, …"` with `easing`: `0`=Linear, `1`=Ease in-out, `2`=Step hold, plus optional `cadence`), `step-time`, `constant`, `math` (chainable scalar math/trig/smoothstep/remap/noise1d), `vec-math` (2D length/angle/dot/distance/rotate/normalize/lerp), and `color-ramp` (multi-stop `"0:#rrggbb, …"` colour interpolation)
   - **Universal binding rule:** wire any animation node into `"value:<param>"` on **any** node (`layer`, `camera`, `transform`, `grade`, `bone`, `character`, `emitter`, etc.).
3. **Compositor** (`role: "compositor"`) — layer blending, parallax, camera & filmic look:
   - `layer` (wraps a component into the stream), `blend` (merges `over` stream onto base stream with `Normal`/`Add`/`Multiply`/`Screen`/`Overlay`), `transform` (sets `x/y/scale/rotation` + parallax `depth`), `camera` (pan `x/y`, `zoom`, `rotation` roll, deterministic `shake` with parallax by `depth` — **keep `zoom` fixed at `1` unless the user explicitly asks for a camera zoom; never add automatic breathing/pulsing zoom or cyclic `transform` scale pulsing**, and default video canvas to Full HD **`1920 × 1080`**), `mask` (`rect`/`ellipse`), `matte` (a mask of any shape: shows its stream only where the stream wired into `slot: "matte"` is drawn, or with `by: 1` as far as it is bright; `invert: 1` turns it inside out), `silhouette` (flattens incoming vector, rigged or painted layers into a flat greyscale silhouette pass for animation and AI fill guidance), `light` (key and fill on its layers, a **rim light** along the edge of the figure they make together — `rimAngle` is where it comes from, `0` right, `-90` above — and a soft contact shadow) and `floor-shadow` (the figure's shape laid flat on the floor: `floorY` is the line the feet stand on, `side: 0` falls to the viewer for a light behind the figure, `1` away, `lean` slants it) — **put both on the figure's own stream and join the backdrop afterwards with `blend`**, or the picture as a whole is the figure and nothing shows, `grade` (`brightness`, `contrast`, `saturation`, `hue`, `blur`, `vignette` — drawn **once** over the composite of every layer wired into it, so a vignette is one vignette and a `Multiply`/`Screen` layer inside it keeps its blend; layers stacked after the grade stay ungraded), `output` (required sink).
   - Looks: `look-*`, which paint a picture before a layer shows it; see **Looks**.
   - A layer's own `blend` (`0` Normal, `1` Add, `2` Multiply, `3` Screen, `4` Overlay) works with its own `blur` too. A `Multiply` layer of a `gradient` from white to dark is a scrim: white leaves the picture beneath alone, dark darkens it — use one to keep text readable over a photo.
4. **Audio & Video Channels** (`role: "channel"`):
   - Audio: `music` (procedural chord pad + arpeggio), `voice` (script text + `lang`: `0` Auto, `1` English `en`, `2` Malay `ms`; uses dynamic/external `SpeechProvider` or Cendekia WAV override, with procedural formant fallback), `audio-file` (imported/embedded music or SFX by asset id), `tone`, `audio-noise` (called `noise` in older files, which still open) → `audio-clip` (`slot: "source"`, with `gain`, `fadeIn`, `fadeOut`, `trimStart`, stereo `pan`) → `audio-track` (`slot: "clip"`).
   - Video: `video-clip` → `video-track` (`slot: "clip"`), and `scene` (`transition`: Cut / Crossfade / Fade Black, `overlap`) and `video-renderer` for a film told in scenes.

### Looks

A look paints a picture. Wire looks one after another between the picture and its layer, in any order:

```json
"edges": [
  { "from": "photo", "to": "oil", "slot": "source" },
  { "from": "oil", "to": "inked", "slot": "source" },
  { "from": "inked", "to": "l-photo", "slot": "source" } ]
```

- `photo` is a `picture` or an `ai-source`. The painted picture keeps its box, crop, fit and motion.
- A picture is painted **once**, before the film is drawn. To change a look over time, show two stages in two layers and
  fade between them.
- `look-godrays` with `give: 1` gives the beams alone, for a layer with `blend: 1` (Add) whose opacity moves.
- `look-papercut` cuts `sheets` (2 to 8) plain sheets of paper with scissors. `crunch` is how rough every cut is: `0` smooth,
  `1` short snips, `3` rough. `crunch1` to `crunch8` set one sheet each (`-1` takes `crunch`). `only: n` gives sheet `n`
  alone with its shadow: put each sheet in a layer of its own, with its own `transform` `depth`, and they come in one by one.
- Expect one to four seconds for a full-HD picture and look. Painted pictures are remembered until the page closes.

### Effects and machines as one node

`{ "id": "fire", "type": "effect", "text": "forest-fire", "params": { "width": 1280, "height": 720, "start": 0, "seconds": 8 } }`
is a whole forest fire. Wire what lies under it into it (no slot) and go on from it. A `machine` node is the same for a
running machine; its `text` goes on after the name with what numbers cannot say:
`gears; teeth 12 24 36; style toon; label gear-1 168 40 2.4` (part, width, height, the second it comes). Neither needs any
picture supplied. The numbers of a card and of a look are read once, so nothing can be wired into their `value:` slots.

A file with cards or looks is written as version 4, so an older reader says it cannot open it instead of leaving them out.

## 4. Pictures and fonts in the `.lart` (version 2)

A project carries its own pictures and fonts in a top-level `assets` object, so it opens anywhere with
nothing to fetch. **There is no cap** on how many, or how large. Each entry is keyed by an asset id:

```json
"assets": {
  "fig-2": {
    "kind": "image",
    "name": "figure-2.png",
    "caption": "Figure 2. Efficiency against tip-speed ratio.",
    "source": { "kind": "pdf", "title": "Wind turbine aerodynamics", "author": "Hansen", "page": 14 },
    "data": "data:image/png;base64,..."
  },
  "poster-sans": {
    "kind": "font",
    "family": "Poster Sans",
    "weight": "700",
    "data": "data:font/woff2;base64,..."
  }
}
```

- `data` is always a `data:` URL — PNG, JPEG, WebP, GIF, AVIF, BMP or SVG for a picture; WOFF2, WOFF,
  TTF or OTF (base64) for a font. A link (`https://…`) is refused: the reader skips that asset and says so.
- `source.kind` is one of `upload`, `attachment`, `pdf`, `book`, `knowledge`, `web`, `plot`, `generated`,
  `host`, `other`, with optional `title`, `ref` (DOI, URL or file name — recorded, never fetched),
  `page`, `author`, `license`. Keep the credit: print `caption` (and the source) with a `text` node.
- **How nodes name assets:** a `picture` node names one by its `text`; an `ai-source` or
  `frame-sequence` whose own node id (or `<id>:<frame>`) has an embedded picture uses it instead of
  generating; a `text-style` whose `text` matches a font's `family` draws in that face (the stock
  `font` stack stays behind it as the fallback).
- A picture the host passes at open/render time (`assets` in `lakaran:open` / `lakaran:render`) with the
  same id draws instead of the embedded one; the file keeps its own copy.
- A malformed asset is skipped with a warning and the rest of the project opens. A project with no
  assets is still written as version 1, so readers that predate assets keep opening it.

## 5. A film told in scenes (version 3)

Do not put a long film on one clock. Give each scene a node of its own, and wire the scenes with events:

```json
{ "nodes": [
    { "id": "s1", "type": "scene", "x": 0, "y": 0, "params": { "seconds": 8, "voiceEnd": 6.5, "plays": 1 }, "text": "haze:2.4, fire:4" },
    { "id": "s2", "type": "scene", "x": 0, "y": 0, "params": { "seconds": 6 } },
    { "id": "title", "type": "text", "x": 0, "y": 0, "params": {}, "text": "Haze", "refs": { "scene": "s1" } },
    { "id": "l-title", "type": "layer", "x": 0, "y": 0, "params": {}, "refs": { "scene": "s1" } },
    { "id": "film", "type": "video-renderer", "x": 0, "y": 0, "params": {} },
    { "id": "out", "type": "output", "x": 0, "y": 0, "params": {} } ],
  "edges": [
    { "from": "title", "to": "l-title", "slot": "source" }, { "from": "l-title", "to": "s1" },
    { "from": "film", "to": "s1", "slot": "on:start" },
    { "from": "s1", "to": "s2", "slot": "on:end" },
    { "from": "film", "to": "out" } ] }
```

- Every node of a scene carries `"refs": { "scene": "<scene id>" }`. Its time is **0 when the scene comes on**, so a scene
  can grow, move or play again and nothing else is edited. Wire the scene's last picture node into its `scene` node.
- **Events** are slots of the wire into the next scene: `on:end` (after `seconds`), `on:voice-end` (at `voiceEnd`), or
  `on:<name>` for a moment named in the scene's `text`. The first event that leads on wins and leaves the scene there.
- `plays` is how often a scene may be on. Wire a scene back to an earlier one for a loop; it ends when the plays are used up.
- The `video-renderer` stands in the film's stream for whichever scene is on. A node without the ref belongs to the film
  and runs on the film's clock: a backdrop, a `grade`, music (`audio-clip` with `duration` `0` lasts the whole film), a
  progress bar driven by `film-progress`.
- `duration` is worked out from the scenes when you leave it out.

## 6. Designed recipes: posters, infographics and slides

Do not lay a poster out from nothing. `GET /api/cookbook.json` lists designed recipes with
`kind: "poster" | "infographic" | "slide"` — finished layouts on a grid, with shared text styles,
embedded placeholder pictures and named **slots**:

| `id` | `style` | Canvas | What it is |
| --- | --- | --- | --- |
| `poster-conference` | `conference` | 1200 × 1700 | Research poster: gradient header, key-finding card, three columns with three figures, two stat cards, take-home card, references, footer |
| `slide-pitch-hero` | `pitch` | 1600 × 900 | Pitch-deck opener: headline, subheading, three stats, an arch-cut hero picture with a badge |
| `poster-magazine` | `magazine` | 1080 × 1350 | Magazine cover: full-bleed picture with Multiply scrims, display masthead, cover lines, serif headline, badge |
| `infographic-bento` | `bento` | 1080 × 1080 | Bento grid: title tile, square picture, two stat tiles, chart tile, three-step tile, quote and source tiles |
| `infographic-timeline` | `timeline` | 1600 × 900 | Five milestones alternating above and below an arrowed axis, each with a round picture, date, title and detail |
| `slide-figure` | `figure-slide` | 1600 × 900 | Talk slide: claim title, one large figure on a card with its caption, three numbered takeaways |

Each recipe's `slots` say what to replace and how much room it has:

```json
{ "node": "title", "kind": "text", "role": "title: the finding", "maxChars": 57, "lines": 2 }
{ "node": "fig-2", "kind": "picture", "role": "figure 2 (main result)", "asset": "fig-2", "width": 328, "height": 306, "fit": "contain" }
```

How to fill one:

1. Pick the recipe by `kind` and `style`; parse its `lart`.
2. **Text slots:** set the node's `text`. Stay within `maxChars` (it is computed from the box, the
   font size and the line count, and is conservative). Shorten, do not shrink the type. A slot whose
   words do not exist yet gets `""`, which draws nothing. Keep `\n` for one point per line.
3. **Picture slots:** replace `assets[<asset>]` with the real picture under the **same id** (and its
   `caption` and `source`), or pass it as `assets: { "<asset>": "data:…" }` at open/render time. Pick a
   picture whose aspect is near `width / height`; plots and diagrams keep `fit: "contain"`, photos
   `fit: "cover"` (move `focusX`/`focusY` to keep the subject).
4. **Restyle, do not rebuild:** every recipe drives its repeated text through `text-style` nodes
   (`ts-title`, `ts-body`, `ts-caption`, …) — change one and every run wired to it follows. Colours
   are on the `shape`, `gradient` and text nodes by id (`header`, `stat-1-card`, …).
5. Every placeholder says what it stands for (`FIG 2 PLACEHOLDER`). None may be left in a finished
   poster: a picture slot with no real picture should be removed with its card and caption.

The sample words in each slot say what belongs there; they are never a result. Never leave one in.

## 7. Multi-layer `frame-sequence` (Higgsfield-style shots)

Instead of creating separate generator nodes for every painted layer, put `|`-separated layer prompts
in a single `frame-sequence` node's `text`:

```json
{
  "id": "g-scene-seq",
  "type": "frame-sequence",
  "x": 0,
  "y": 0,
  "text": "cinematic twilight moonlit sky | deep misty anime forest | anime humanoid hero cloak",
  "params": { "fps": 12, "frames": 24, "seed": 7, "width": 960, "height": 540 }
}
```

Lakaran resolves all layers per frame inside that single node and automatically emits depth-layered
`FrameLayer`s (`depth` 0.25 → 1.0) so a downstream `camera` node creates real parallax!

## 8. Calling Lakaran from Cendekia

### Option A — Iframe `postMessage` protocol
1. Wait for `{ type: "lakaran:ready", version: 2, render: true, revise: true, speech: true, scenes: true }`.
2. Open a project (with optional pre-generated AI images & TTS WAV audio):
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:open',
     lart: JSON.stringify(lartDoc),
     assets: { 'g-hero': 'data:image/png;base64,...' },
     speech: { 'aud-voice': 'data:audio/wav;base64,...' },
   }, '*');
   ```
3. Render MP4/WebM:
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:render',
     id: 'shot-1',
     lart: JSON.stringify(lartDoc),
     fps: 24,
     duration: 4,
     assets,
     speech,
   }, '*');
   // Listen for { type: 'lakaran:rendered', id: 'shot-1', ok: true, base64, container, mime, bytes }
   ```
4. Apply an AI revision patch (one undo step; refuses user-pinned nodes):
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:revise',
     id: 'rev-1',
     patch: { nodes: [...], edges: [...], message: 'Tighter camera' },
   }, '*');
   // Listen for { type: 'lakaran:revised', id: 'rev-1', ok: true, applied: true, refused: [] }
   ```
5. Fetch the live catalog over `postMessage`:
   ```js
   iframe.contentWindow.postMessage({ type: 'lakaran:catalog', id: 'cat-1' }, '*');
   // Listen for { type: 'lakaran:catalog:result', id: 'cat-1', ok: true, catalog, cookbook }
   ```

6. Ask for an effect, a whole scene such as a forest fire (`effects` in `catalog.json` lists them, `effectRule` says how):
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:effect',
     id: 'fx-1',
     effect: 'forest-fire',
     frame: { id: 'scene-2', width: 1280, height: 720, start: 6, seconds: 8, zoom: [1, 1.045], under: 'b-scene-1',
              dark: false, colors: { ground: 0xffffff, ink: 0x111111, accent: 0x007788, second: 0xdd7722 } },
   }, '*');
   // Listen for { type: 'lakaran:effect:result', id: 'fx-1', ok: true, card, scene: { nodes, edges, tip, pictures }, ground, dark }
   ```
   Put `card`, one node, in your graph, wire what lies under it into it, and go on from it. Or take the scene laid open: add
   its nodes and edges, supply each picture as an asset under its node id, and go on from `tip`.
   Use one or two in a film: every node costs time on every frame, also while the scene is off.

7. Ask for a machine that runs, cut open, with your own labels on its parts (`machines` in `catalog.json` lists them, `machineRule` says how):
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:machine',
     id: 'mc-1',
     machine: 'steam-turbine',
     frame: { id: 'scene-3', box: { x: 83, y: 150, w: 1114, h: 431 }, unit: 1, start: 14, seconds: 8, fps: 24, under: 'b-scene-2',
              dark: false, colors: { ground: 0xffffff, ink: 0x111111, accent: 0x007788, second: 0xdd7722 },
              labels: [{ part: 'blades', width: 168, height: 40, at: 2.4 }] },
   }, '*');
   // Listen for { type: 'lakaran:machine:result', id: 'mc-1', ok: true, card, scene: { nodes, edges, tip, pictures }, labels, still }
   ```
   Lay the scene in as you would an effect, above your camera: its parts turn round points of the frame. Write each
   label's words in the box that comes back for it; the line to the part is already there. An engine also answers
   `strokes`, the second each stroke begins, so that what you write beside it can keep time with it.

8. Have your own drawing painted in a style, such as toon or watercolour (`styles` in `catalog.json` lists them, `styleRule` says how):
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:style',
     id: 'st-1',
     style: 'toon',
     request: { width: 1280, height: 720, mode: 'light', parts: ['<rect .../><text ...>...</text>'], backdrop: 7 },
   }, '*');
   // Listen for { type: 'lakaran:style:result', id: 'st-1', ok: true, font, palette, parts, backdrop, pencil }
   ```
   Ask once without `parts` for the colours and the font, draw in them, then send the parts of the drawing.

9. Have a picture painted by one look or several, for a page of your own (`looks` in `catalog.json` lists them):
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:look',
     id: 'lk-1',
     picture: 'data:image/jpeg;base64,...',
     looks: [{ type: 'look-oil', params: { brush: 9 } }, { type: 'look-outline' }],
   }, '*');
   // Listen for { type: 'lakaran:look:result', id: 'lk-1', ok: true, picture: 'data:image/webp;base64,...' }
   ```
   In a film, wire `look-*` nodes instead and send the picture as it is.

10. Have a cartoon film drawn, purely 2D (`cartoonRule` in `catalog.json` has every message). You lend the AI, Lakaran is the studio:
   ```js
   iframe.contentWindow.postMessage({
     type: 'lakaran:cartoon',
     id: 'ct-1',
     work: { work: 'make', request: 'An advert for a rose tudung bawal, morning by the sea', seconds: 25, width: 1280, height: 720 },
   }, '*');
   // While it works, answer every question it asks:
   //   { type: 'lakaran:ask', id: 'ask-1', for: 'ct-1', question: { about, system, prompt, pictures, maxTokens } }
   //   -> { type: 'lakaran:answer', id: 'ask-1', ok: true, text } or { ..., ok: false, error, late }
   // { type: 'lakaran:cartoon:step', id: 'ct-1', line } says what is being done.
   // { type: 'lakaran:cartoon:so-far', id: 'ct-1', cartoon, report } comes each time a piece is drawn; keep the cartoon.
   // { type: 'lakaran:stop', id: 'ct-1' } from you ends it.
   // Listen for { type: 'lakaran:cartoon:result', id: 'ct-1', ok: true, cartoon, report }
   ```
   There is no number of rounds to set: it looks, corrects and takes back what got worse until every shot has 9 of 10 or
   two tries in a row bring no gain. `report.stills` are the shots as SVG for the person to see; send
   `{ work: 'redraw', cartoon, shot, of: 'character' | 'place', note }` with what they want otherwise. Then film each shot:
   ```js
   iframe.contentWindow.postMessage({ type: 'lakaran:shot', id: 'sh-1', cartoon, shot: 0, frame: { id: 'scene-1', seconds: 4.2, fadeIn: 0.5 } }, '*');
   // Listen for { type: 'lakaran:shot:result', id: 'sh-1', ok: true, scene: { nodes, edges, tip, assets } }
   ```
   Set `refs: { scene: 'scene-1' }` on its nodes, wire `tip` into the `scene` node of that id, supply `assets` by id, and lay
   your captions over `tip` first if you have any.

### Option B — Direct host / Playwright (`window.__lakaran`)
- `window.__lakaran.registerProvider(sourceProvider)`
- `window.__lakaran.registerSpeechProvider(speechProvider)`
- `await window.__lakaran.open(lart, { assets, speech })`
- `await window.__lakaran.render({ lart, fps, duration, width, height, assets, speech })`
- `window.__lakaran.revise(patch)`
- `window.__lakaran.catalog()` / `window.__lakaran.cookbook()` / `window.__lakaran.effect(id, frame)` / `window.__lakaran.machine(id, frame)` / `window.__lakaran.style(id, request)` / `await window.__lakaran.look(picture, looks)` / `await window.__lakaran.cartoon(work, { ask })` / `await window.__lakaran.shot(cartoon, shot, frame)`

## 9. Rules & common pitfalls
- Always include an `output` node (`type: "output"`).
- Set `x: 0, y: 0` on generated nodes if you want Lakaran's column-before Auto-Sort to arrange them automatically on open.
- Colours in node `params` are 24-bit numeric hex integers (e.g. `3718648` for `#38bdf8`), not CSS strings.
- Never put AI model keys or network calls inside Lakaran; Cendekia generates assets/speech and passes them in via `SourceProvider`, `SpeechProvider`, or `assets`/`speech` maps — or embeds pictures and fonts in the `.lart` itself.
- Place a figure with a `picture` node in its own box, not an `ai-source` stretched to the canvas: give
  it `fit: 1` (Cover) and a `focusY` to keep the part that matters, or `fit: 2` (Contain) to show it all.
- Start a poster, infographic or slide from a designed recipe in `/api/cookbook.json` and fill its
  `slots`; keep each text within `maxChars`, and every picture under its slot's asset id.
