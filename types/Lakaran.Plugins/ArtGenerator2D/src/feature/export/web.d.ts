/**
 * Static web-folder & AVIF/WebP/PNG image export helpers (S3).
 *
 * Uses native browser `OffscreenCanvas.convertToBlob({ type: 'image/avif' })` when available and
 * honestly falls back to `image/webp` or `image/png`, reporting the actual MIME format used.
 */
export interface WebRgbaImage {
    width: number;
    height: number;
    data: Uint8ClampedArray;
}
export interface WebAtlasFrame {
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    pivotX?: number;
    pivotY?: number;
    duration?: number;
}
export interface WebAtlasMeta {
    width: number;
    height: number;
    frames: Record<string, WebAtlasFrame>;
}
export type WebImageMime = 'image/avif' | 'image/webp' | 'image/png';
export interface EncodedWebImage {
    mime: WebImageMime;
    ext: 'avif' | 'webp' | 'png';
    bytes: Uint8Array;
    /** True when the requested format fell back to a more widely supported format. */
    fallbackUsed: boolean;
}
export type WebImageEncoder = (image: WebRgbaImage, preferred?: WebImageMime, quality?: number) => Promise<EncodedWebImage>;
export declare function extForMime(mime: WebImageMime): 'avif' | 'webp' | 'png';
/**
 * Creates a zero-dependency browser image encoder that prefers AVIF via `OffscreenCanvas.convertToBlob`
 * and honestly falls back to WebP then PNG when AVIF encoding is unavailable on the host browser.
 */
export declare function createBrowserWebImageEncoder(): WebImageEncoder;
export interface StaticWebExportInput {
    title: string;
    /** Optional packed atlases to emit under `assets/`. */
    atlases?: ReadonlyArray<{
        id: string;
        image: WebRgbaImage;
        meta: WebAtlasMeta;
    }>;
    /** Extra text/binary files to include in the folder (e.g. `app.js`, `project.lart`). */
    extraFiles?: Readonly<Record<string, string | Uint8Array>>;
    /** Preferred image format (default `'image/avif'`). */
    preferredImageMime?: WebImageMime;
    quality?: number;
    /** Optional mobile Home Screen / PWA manifest metadata. */
    shortName?: string;
    themeColor?: string;
    backgroundColor?: string;
}
export interface StaticWebExportResult {
    files: Record<string, string | Uint8Array>;
    /** Actual MIME format used per atlas asset id (honest reporting). */
    imageFormats: Record<string, {
        mime: WebImageMime;
        fallbackUsed: boolean;
        byteSize: number;
    }>;
    totalBytes: number;
}
/** Builds a self-contained static web folder (HTML + manifest + atlas JSON + AVIF/WebP/PNG images). */
export declare function buildStaticWebFolder(input: StaticWebExportInput, encoder: WebImageEncoder): Promise<StaticWebExportResult>;
