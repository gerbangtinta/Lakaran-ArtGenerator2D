/**
 * Pure-TypeScript cutout edge softening, background-halo decontamination, and theme palette extraction.
 *
 * Used after character/object segmentation so extracted layers sit naturally inside a scene
 * without harsh "pasted-on" borders or background colour fringes, and so downstream lighting,
 * particles, and colour grading inherit the original artwork's true palette.
 */
export interface EdgeDecontaminateOptions {
    /** Radius (in pixels, 0..6) to pull clean interior RGB colours into semi-transparent boundary pixels. Default 2. */
    decontaminateRadius?: number;
    /** Softness (0..1) applied to outer boundary alpha so cutouts avoid razor-harsh edges. Default 0.45. */
    feather?: number;
    /** Optional scene ambient tint (`0xrrggbb`) subtly blended into the outermost translucent fringe. */
    ambientTint?: number;
    /** Blend factor (0..0.35) for `ambientTint` on boundary pixels. Default 0. */
    ambientStrength?: number;
}
export interface EdgeDecontaminateResult {
    rgba: Uint8ClampedArray;
    edgePixelsTouched: number;
}
export interface PaletteOptions {
    /** Number of dominant palette swatches to return. Default 5. */
    count?: number;
    /** Minimum RGB Euclidean distance between distinct swatches. Default 42. */
    minDistance?: number;
}
export interface ExtractedPalette {
    dominant: number[];
    darkest: number;
    brightest: number;
    accent: number;
    averageLuminance: number;
}
/**
 * Removes background colour fringe ("halo") from semi-transparent cutout edges and optionally
 * feathers the outermost 1 px alpha boundary so extracted layers blend smoothly into scenes.
 * Solid interior pixels (`alpha === 255` with all opaque 4-neighbours) are never altered.
 */
export declare function decontaminateEdge(rgba: Uint8ClampedArray, width: number, height: number, options?: EdgeDecontaminateOptions): EdgeDecontaminateResult;
/**
 * Extracts a deterministic theme palette (dominant, darkest, brightest, accent, and average luminance)
 * from any RGBA image so lighting, particles, and grading match the original artwork's mood.
 */
export declare function extractPalette(rgba: Uint8ClampedArray, width: number, height: number, options?: PaletteOptions): ExtractedPalette;
export interface GuidedRefineOptions {
    /** Local window radius in pixels (2..12). Default 5. */
    radius?: number;
    /** Regularization epsilon (smaller snaps tighter to RGB ink edges). Default 0.0025. */
    eps?: number;
    /** Contrast boost around 0.5 after guided smoothing so faint crowns/blades recover cleanly. Default 1.25. */
    edgeContrast?: number;
}
/**
 * Edge-aware Guided Image Filter (He et al.) in O(N) pure TypeScript.
 * Uses the original RGB image luminance as guide `I` to snap uncertain boundary alpha (`0.03..0.97`)
 * smoothly onto true illustrated ink/object edges while leaving solid interior and clear BG untouched.
 */
export declare function guidedRefineAlpha(rgba: Uint8ClampedArray, width: number, height: number, rawProb: Float32Array, options?: GuidedRefineOptions): Float32Array;
/**
 * Removes small disconnected foreground islands (e.g. distant background ships or stray specks)
 * using 4-connected component analysis. Keeps every component whose area is at least
 * `minAreaRatio` of the largest component (and >= `minPixels`).
 */
export declare function pruneSmallIslands(rgba: Uint8ClampedArray, width: number, height: number, options?: {
    alphaCutoff?: number;
    minAreaRatio?: number;
    minPixels?: number;
}): {
    rgba: Uint8ClampedArray;
    removedIslands: number;
    removedPixels: number;
};
