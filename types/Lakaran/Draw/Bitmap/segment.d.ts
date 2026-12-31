/**
 * Pure-TypeScript vision segmentation pre/post-processing and cutout extraction pipeline.
 *
 * Zero DOM, zero ONNX imports: prepares NCHW Float32 tensors for web-based ONNX models
 * (BiRefNet-lite MIT, MobileSAM Apache-2.0), upsamples sigmoid/logit masks back to native
 * resolution, runs `decontaminateEdge` to eliminate background colour halos, tightly crops
 * each extracted subject with exact `.lart` canvas coordinates, and builds inverted background
 * masks.
 */
import { type EdgeDecontaminateOptions } from './edge';
export interface SegmentModelInfo {
    id: 'isnet-anime' | 'mobilesam';
    title: string;
    licence: 'MIT' | 'Apache-2.0';
    commercial: true;
    inputSize: number;
    promptable: boolean;
    repo: string;
    files: readonly string[];
    notes: string;
}
/**
 * Commercial-safe web-based ONNX vision models downloaded on demand by `host/segment/`.
 * Runs on WASM CPU without requiring WebGPU; non-commercial models (e.g. RMBG CC BY-NC 4.0) are excluded.
 */
export declare const SEGMENT_MODELS: readonly SegmentModelInfo[];
export interface PreprocessOptions {
    /** Per-channel mean (in 0..1 space for `scale255: false`, or 0..255 for `scale255: true`). */
    mean?: readonly [number, number, number];
    /** Per-channel std (matching `mean` space). */
    std?: readonly [number, number, number];
    /** When true (MobileSAM), keep pixel values in 0..255 before mean/std; when false (BiRefNet), divide by 255 first. */
    scale255?: boolean;
    /** When true, pad aspect-preserving letterbox to target square instead of stretching. */
    letterbox?: boolean;
}
export interface PreprocessedTensor {
    data: Float32Array;
    dims: [1, 3, number, number];
    scaleX: number;
    scaleY: number;
    scaledWidth: number;
    scaledHeight: number;
}
/**
 * Resizes RGBA pixels with bilinear filtering and normalizes into planar NCHW `Float32Array`
 * ready for ONNX Runtime Web vision encoders.
 */
export declare function preprocessForMaskModel(rgba: Uint8ClampedArray, width: number, height: number, targetW: number, targetH: number, options?: PreprocessOptions): PreprocessedTensor;
export interface ApplyMaskOptions extends EdgeDecontaminateOptions {
    /** When true, applies sigmoid `1 / (1 + exp(-v))` to raw logits before ramping. Default true. */
    applySigmoid?: boolean;
    /** Soft lower cutoff (0..1); values below become alpha 0. Default 0.08 (preserves faint crowns/blades). */
    lowThreshold?: number;
    /** Soft upper cutoff (0..1); values above become alpha 255. Default 0.78. */
    highThreshold?: number;
    /** Valid unpadded width/height inside the mask tensor when letterboxed. */
    validMaskWidth?: number;
    validMaskHeight?: number;
    /** When true (default), runs RGB edge-aware guided filter to snap soft boundaries cleanly. */
    guidedRefine?: boolean;
    /** When true (default), drops tiny disconnected background islands (like distant ships). */
    pruneIslands?: boolean;
    /** Minimum island area ratio relative to the largest foreground island. Default 0.025. */
    minIslandRatio?: number;
}
/**
 * Upsamples a float mask/logit map to `(width, height)`, runs RGB edge-aware guided refinement,
 * applies a smooth alpha ramp, decontaminates background halos, and prunes tiny stray islands.
 */
export declare function applyAlphaMask(rgba: Uint8ClampedArray, width: number, height: number, mask: Float32Array | readonly number[], maskWidth: number, maskHeight: number, options?: ApplyMaskOptions): Uint8ClampedArray;
export interface ExtractedRegion {
    rgba: Uint8ClampedArray;
    x: number;
    y: number;
    width: number;
    height: number;
    maskCoverage: number;
}
/**
 * Applies a float mask and tightly crops to the opaque subject bounding box (with optional padding),
 * returning exact `.lart` placement coordinates `{ x, y, width, height }`.
 */
export declare function extractMaskedRegion(rgba: Uint8ClampedArray, width: number, height: number, mask: Float32Array | readonly number[], maskWidth: number, maskHeight: number, options?: ApplyMaskOptions & {
    padding?: number;
    alphaCutoff?: number;
}): ExtractedRegion;
/**
 * Unions one or more foreground alpha masks (`Uint8Array`, 0..255), optionally dilates by `dilatePx`,
 * and returns the inverted background mask (`255` = background, `0` = foreground hole).
 */
export declare function buildInvertedBackgroundMask(foregroundMasks: readonly Uint8Array[], width: number, height: number, dilatePx?: number): Uint8Array;
