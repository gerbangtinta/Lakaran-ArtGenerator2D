/**
 * Filmic colour grading & scene matching (P8): Curves, Levels, Shadows/Midtones/Highlights (SMH),
 * standard Adobe `.cube` 3D/1D LUT parsing + trilinear sampling, and character-to-place matching.
 *
 * Pure TypeScript, zero GPU or DOM dependency — deterministic in unit tests and mirrored by the GPU
 * filter lowering in `@lakaran/gpu`.
 */
import type { Rect, Rgba } from './plan';
export interface CubeLut {
    title: string;
    size: number;
    dimension: 1 | 3;
    domainMin: [number, number, number];
    domainMax: [number, number, number];
    /** Packed RGB floats `[r0, g0, b0, ...]` in `[0, 1]`. */
    table: Float32Array;
}
/**
 * Parses a standard `.cube` 1D or 3D LUT text payload.
 * Returns `null` if the payload is blank or invalid.
 */
export declare function parseCubeLut(raw: string | undefined): CubeLut | null;
/** Samples a parsed `.cube` LUT using exact linear (1D) or trilinear (3D) interpolation. */
export declare function sampleCubeLut(lut: CubeLut, rIn: number, gIn: number, bIn: number): [number, number, number];
/** Levels transform: maps `[inBlack, inWhite]` with midtone `gamma` onto `[outBlack, outWhite]`. */
export declare function applyLevels(x: number, inBlack?: number, inWhite?: number, gamma?: number, outBlack?: number, outWhite?: number): number;
/**
 * Smooth 3-band tone curve (shadows lift/crush at 0.25, midtones at 0.5, highlights at 0.75).
 * Zero offsets leave the signal bit-identical.
 */
export declare function applyToneCurve(x: number, shadows?: number, midtones?: number, highlights?: number): number;
/** Shadows / Midtones / Highlights colour-wheel grading. */
export declare function applySmh(r: number, g: number, b: number, shadowColor: Rgba, midtoneColor: Rgba, highlightColor: Rgba, strength: number): [number, number, number];
export interface PlaceColorStats {
    mean: Rgba;
    shadow: Rgba;
    highlight: Rgba;
    luminance: number;
}
/** Measures the dominant ambient, shadow and highlight palette of a background place RGBA buffer. */
export declare function analyzePlacePalette(pixels: Uint8ClampedArray): PlaceColorStats;
export interface ColorGradeInput {
    inBlack?: number;
    inWhite?: number;
    gamma?: number;
    outBlack?: number;
    outWhite?: number;
    curveShadows?: number;
    curveMidtones?: number;
    curveHighlights?: number;
    shadowColor?: Rgba;
    midtoneColor?: Rgba;
    highlightColor?: Rgba;
    smhStrength?: number;
    lut?: CubeLut | null;
    matchColor?: Rgba;
    matchStrength?: number;
}
/** Grades an RGBA buffer with Levels, Curves, SMH, `.cube` LUT, and optional place colour match. */
export declare function gradeRgba(pixels: Uint8ClampedArray, params: ColorGradeInput): Uint8ClampedArray;
/**
 * Matches a character RGBA buffer to a background place RGBA buffer by computing the place's
 * shadow/highlight/ambient statistics and applying balanced SMH + ambient harmonisation.
 */
export declare function matchCharacterToPlace(characterPixels: Uint8ClampedArray, placePixels: Uint8ClampedArray, strength?: number): {
    pixels: Uint8ClampedArray;
    palette: PlaceColorStats;
};
export interface ChromaKeyOptions {
    keyColor: Rgba;
    /** Chroma distance radius within which pixels become fully transparent (0..1). */
    similarity: number;
    /** Feather width beyond `similarity` for soft alpha edges (0..1). */
    smoothness: number;
    /** Despill strength (0..1) removing key-colour reflection on foreground edges. */
    spill: number;
}
/**
 * Pure deterministic Cb/Cr chroma keyer (green/blue screen) with edge feathering and spill
 * suppression. Works offline in unit tests and as the CPU reference oracle.
 */
export declare function applyChromaKeyRgba(pixels: Uint8ClampedArray, width: number, height: number, options: ChromaKeyOptions): Uint8ClampedArray;
/**
 * Pure deterministic pixelation/mosaic censor over the whole RGBA buffer or a bounded `rect`.
 */
export declare function applyPixelateRgba(pixels: Uint8ClampedArray, width: number, height: number, blockSize: number, rect?: Rect): Uint8ClampedArray;
