/**
 * Cutting-table & paint repair tools (S4 / formerly paused P3b):
 *   - `patternFill`: material-constrained PatchMatch / patch-offset fill with smooth fallback.
 *   - `healStroke`: repair brush that fills a painted mask from surrounding clean paint.
 *   - `cloneStroke`: clone stamp copying from an explicit source origin along a brush stroke.
 *   - `outlineStroke`: even dark-ink outline brush matching local border tones or an explicit ink colour.
 *
 * All four functions are pure, deterministic, leave untouched pixels unmodified, and return a `made`
 * mask so leak checks continue to track every synthesized pixel.
 */
import { type Brush, type Pixels, type Touch } from '../brush';
import { type Mask } from './planes';
export interface RepairResult {
    pixels: Pixels;
    /** Mask of pixels written/synthesized by this tool (1 = modified, 0 = untouched). */
    made: Mask;
}
export interface PatternFillOptions {
    /** Optional explicit source mask restricting where patches may be sampled from. */
    sourceMask?: Mask;
    /** Patch half-size (default 3 => 7x7 patches). */
    patchRadius?: number;
    /** Maximum distance from hole to search for candidate patches (default 48 px). */
    searchRadius?: number;
    /** Deterministic PRNG seed (default 1337). */
    seed?: number;
    /** Minimum clean source pixels required; returns null below this threshold so callers fall back to smooth fill. */
    minSourcePixels?: number;
}
/**
 * Deterministic pattern-aware inpainting using material-constrained border priority + patch matching.
 * Returns `null` when too little clean source paint exists so callers can fall back to smooth fill.
 */
export declare function patternFill(pixels: Pixels, holeMask: Mask, options?: PatternFillOptions): RepairResult | null;
/** Smooth fallback fill spreading nearest clean paint blurred into `holeMask`. */
export declare function smoothHoleFill(pixels: Pixels, holeMask: Mask): RepairResult;
/** Rasterizes a brush stroke into a binary mask. */
export declare function strokeToMask(width: number, height: number, touches: readonly Touch[], brush: Brush): Mask;
export interface HealStrokeOptions extends PatternFillOptions {
    brush: Brush;
    mode?: 'pattern' | 'smooth';
}
export interface HealStrokeResult extends RepairResult {
    fallbackUsed: boolean;
}
/** Repair / healing brush: paints a hole mask and fills it from surrounding clean paint. */
export declare function healStroke(pixels: Pixels, touches: readonly Touch[], options: HealStrokeOptions): HealStrokeResult;
export interface CloneStrokeOptions {
    brush: Brush;
    source: {
        x: number;
        y: number;
    };
    dest: {
        x: number;
        y: number;
    };
    opacity?: number;
    hardness?: number;
}
/** Clone stamp: copies pixels shifted by `(source - dest)` along a brush stroke into a fresh copy. */
export declare function cloneStroke(pixels: Pixels, touches: readonly Touch[], options: CloneStrokeOptions): RepairResult;
export interface OutlineStrokeOptions {
    brush: Brush;
    /** Optional explicit ink RGB [0..255]; when omitted, derives darkest tone from bordered opaque paint. */
    inkColor?: readonly [number, number, number];
    /** Only paint along the figure silhouette edge (`true`) or paint freely everywhere along stroke (`false`, default). */
    edgeOnly?: boolean;
    /** Opacity 0..1 (default 1). */
    opacity?: number;
}
/**
 * Even dark-ink outline brush for repairing broken lines or reinforcing silhouettes on the cutting
 * table and in Paint mode.
 */
export declare function outlineStroke(pixels: Pixels, touches: readonly Touch[], options: OutlineStrokeOptions): RepairResult;
/**
 * Pluggable inpainting backend contract (Slice E).
 * Allows pure-TS `patternFillPyramid` or an on-demand ONNX Web backend (e.g. LaMa Apache-2.0)
 * or external `ai-source` handoff behind one clean interface.
 */
export type InpaintBackend = (pixels: Pixels, holeMask: Mask) => Promise<RepairResult>;
/**
 * Multi-scale coarse-to-fine Content-Aware Fill (`patternFill` v2, Slice E).
 * Initializes large holes from a downsampled `patternFill` pass, refines at full resolution,
 * and applies feathered boundary seam blending so repaired areas integrate cleanly.
 * Pure TypeScript, 0 MB, deterministic.
 */
export declare function patternFillPyramid(pixels: Pixels, holeMask: Mask, options?: PatternFillOptions & {
    seamFeather?: number;
}): RepairResult | null;
