/**
 * Pure TypeScript animated GIF89a encoder (zero dependencies, deterministic).
 *
 * Designed for timeless looping animated-brush & pixel-art exports straight from RGBA pixel buffers
 * in Node, Workers, or browsers without relying on external codecs.
 */
export interface GifFrame {
    width: number;
    height: number;
    /** Straight RGBA bytes (`width * height * 4`). */
    data: Uint8ClampedArray | Uint8Array;
    /** Per-frame delay in centiseconds (1/100 s). Overrides `options.delayCs`. */
    delayCs?: number;
}
export interface GifEncodeOptions {
    /** Default frame delay in centiseconds (e.g. `12` ≈ 8.3 fps, `8` ≈ 12.5 fps). */
    delayCs?: number;
    /** Loop count (`0` = infinite loop, default `0`). */
    loop?: number;
    /** Apply 4×4 ordered Bayer dithering before 256-colour palette mapping (default `true`). */
    dither?: boolean;
}
/** Encodes one or more RGBA frames into a deterministic animated GIF89a byte buffer. */
export declare function encodeGif(frames: readonly GifFrame[], options?: GifEncodeOptions): Uint8Array;
