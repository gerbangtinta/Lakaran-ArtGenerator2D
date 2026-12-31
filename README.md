# Lakaran ArtGenerator2D

A headless 2D studio for generating **posters, infographics, motion graphics, rigged animations, and MP4/WebM videos with audio** — built to be driven by **Claude Code, Codex, and Antigravity** (no GUI editor needed).

## What you can make

- **Video & Workflows** — Event-driven multi-scene videos, transitions, and storyboard previews.
- **Post-Process & VFX** — Lighting, rim light, floor shadows, water reflections, chroma-key, and built-in VFX scenes.
- **Color Grading & Looks** — Filmic color grading plus painterly, oil, sketch, papercut, pixel-arcade, and stage looks.
- **Drawing & Shapes** — Vector shapes, Bezier paths, procedural textures, and hand-painted layers.
- **Motion Graphics** — Styled typography, karaoke subtitles, animated camera, and live mechanical diagrams.
- **Animation & Rigs** — Keyframes, springs, 2D bone/IK puppets, lip-sync mouths, particles, cloth, and physics.
- **Audio & Voice** — Built-in/ONNX text-to-speech, music & Nusantara instruments, ambience, and stereo mixing.

## Quick start

```bash
git clone https://github.com/gerbangtinta/Lakaran-ArtGenerator2D.git
cd Lakaran-ArtGenerator2D
npm install
npx playwright install chromium
```

## Using with Claude Code, Codex, or Antigravity

Just open or load this repo in your AI coding agent — it auto-discovers `CLAUDE.md`, `AGENTS.md`, and `SKILL.md`.

Try asking your agent:
- *"What can ArtGenerator do?"*
- *"Create a 10-second motion graphic video about solar energy and render a preview."*
- *"Design a clean infographic poster from the cookbook and export it as PNG."*

## CLI commands (optional)

```bash
# Check & auto-fix a .lart project
node bin/feedback.mjs --input project.lart --fix --out project.lart --microgrid

# Render a preview frame
node bin/render.mjs --input project.lart --png preview.png --start 1.0 --headless

# Export full MP4/WebM video with audio
node bin/render.mjs --input project.lart --out output.mp4 --fps 24 --duration 10 --headless
```

## Files

- `api/cookbook.json` & `api/catalog.json` — Ready-made templates and full node reference.
- `dist/index.d.ts` — Clean TypeScript API headers.
- `THIRD-PARTY-NOTICES.md` & `LICENSES/` — Third-party attributions and licences.
