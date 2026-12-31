/**
 * Pure TypeScript image-processing primitives for sprite-sheet cutting and repair.
 *
 * Implements the exact building blocks required by the cutout algorithms (true separable Gaussian
 * blur, sliding min/max filters, Sobel gradients, bilinear sampling, BOX/BICUBIC/LANCZOS resampling,
 * 8-connected components, and constrained 4-connected morphological ops) with zero DOM/canvas usage
 * so pixel math is deterministic across browsers and preserves RGB under transparent pixels.
 */
import type { Pixels } from '../brush';
import type { Mask } from './planes';
export type ResizeMethod = 'box' | 'bicubic' | 'lanczos';
export declare function smoothstep(v: number, lo: number, hi: number): number;
/** True separable Gaussian blur that remains accurate for small sigmas (e.g. 0.35, 0.45, 0.7). */
export declare function gaussianBlur(plane: Float32Array, width: number, height: number, sigma: number): Float32Array;
/** Separable square local minimum filter of side `size` (matches `scipy.ndimage.minimum_filter`). */
export declare function minFilter(plane: Float32Array, width: number, height: number, size: number): Float32Array;
/** Separable square local maximum filter of side `size` (matches `scipy.ndimage.maximum_filter`). */
export declare function maxFilter(plane: Float32Array, width: number, height: number, size: number): Float32Array;
/** 3x3 Sobel horizontal and vertical gradients (clamped borders). */
export declare function sobel(plane: Float32Array, width: number, height: number): {
    gx: Float32Array;
    gy: Float32Array;
};
/** Clamped-edge bilinear sample at floating coordinates `(x, y)`. */
export declare function sampleBilinear(plane: Float32Array, width: number, height: number, x: number, y: number): number;
/**
 * Pure TypeScript separable plane resampler matching Pillow's BOX, BICUBIC, and LANCZOS filters.
 * Preserves channel values independently of alpha (never uses an HTML canvas).
 */
export declare function resizePlane(plane: Float32Array, srcW: number, srcH: number, dstW: number, dstH: number, method: ResizeMethod): Float32Array;
/** 8-connected component labeling (1-indexed; 0 is background). */
export declare function pieces8(mask: Mask, width: number, height: number): {
    of: Int32Array;
    sizes: number[];
};
/** 4-connected diamond binary dilation, optionally constrained to `constrainMask`. */
export declare function dilate4(mask: Mask, width: number, height: number, iterations: number, constrainMask?: Mask): Mask;
/** 4-connected diamond binary erosion. */
export declare function erode4(mask: Mask, width: number, height: number, iterations: number): Mask;
/** Extracts 4 float [0..1] RGBA planes from `Pixels`. */
export declare function splitRgbaPlanes(pixels: Pixels): [Float32Array, Float32Array, Float32Array, Float32Array];
/** Packs 4 float [0..1] RGBA planes back into clamped `Pixels`. */
export declare function joinRgbaPlanes(r: Float32Array, g: Float32Array, b: Float32Array, a: Float32Array, width: number, height: number): Pixels;
/** BT.601 full-range RGB [0..1] -> YCbCr [0..1] matching Pillow's `convert('YCbCr')`. */
export declare function rgbPlanesToYCbCr(r: Float32Array, g: Float32Array, b: Float32Array): [Float32Array, Float32Array, Float32Array];
