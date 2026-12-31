/**
 * Pure 2D procedural noise and pattern generators — deterministic, seeded, zero DOM.
 *
 * Used both for pure-logic kernel tests and by `@lakaran/gpu` to paint crisp procedural textures
 * without shipping any heavy external noise/texture runtime.
 */
import type { ProceduralNoiseMode, ProceduralPatternMode, Rgba } from '@lakaran/compositor';
/** 2D seeded gradient (Perlin-style) noise in `[0, 1]`. */
export declare function perlin2D(x: number, y: number, seed: number): number;
/** Multi-octave fractal Brownian motion (fBm) noise in `[0, 1]`. */
export declare function fbm2D(x: number, y: number, seed: number, octaves?: number, lacunarity?: number, gain?: number): number;
/** Seeded 2D Worley / Voronoi cellular distance field in `[0, 1]`. */
export declare function voronoi2D(x: number, y: number, seed: number): number;
/** Domain-warped fBm in `[0, 1]` (organic marble / cloud / energy fields). */
export declare function domainWarp2D(x: number, y: number, seed: number, warp?: number, octaves?: number, lacunarity?: number, gain?: number): number;
export interface ProceduralNoiseParams {
    mode: ProceduralNoiseMode;
    seed: number;
    scale: number;
    octaves: number;
    lacunarity: number;
    gain: number;
    warp: number;
    contrast: number;
    offsetX: number;
    offsetY: number;
}
/** Evaluates a procedural noise field at pixel `(px, py)` in `[0, 1]`. */
export declare function sampleProceduralNoise(px: number, py: number, params: ProceduralNoiseParams): number;
export interface ProceduralPatternParams {
    mode: ProceduralPatternMode;
    width: number;
    height: number;
    scale: number;
    thickness: number;
    angle: number;
    offsetX: number;
    offsetY: number;
}
/** Evaluates a 2D procedural geometric pattern at pixel `(px, py)` in `[0, 1]`. */
export declare function sampleProceduralPattern(px: number, py: number, params: ProceduralPatternParams): number;
/** Paints a procedural noise op into an RGBA byte buffer (`width * height * 4`). */
export declare function paintProceduralNoiseRgba(width: number, height: number, from: Rgba, to: Rgba, params: ProceduralNoiseParams): Uint8ClampedArray;
/** Paints a procedural 2D pattern op into an RGBA byte buffer (`width * height * 4`). */
export declare function paintProceduralPatternRgba(width: number, height: number, primary: Rgba, secondary: Rgba, params: Omit<ProceduralPatternParams, 'width' | 'height'>): Uint8ClampedArray;
