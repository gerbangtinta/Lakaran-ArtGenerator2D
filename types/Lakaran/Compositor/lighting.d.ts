/**
 * Feature-following 2.5D three-point lighting (P8): Key, Fill, Rim light, shape/normal maps, and
 * soft grounded contact shadows.
 *
 * Designed directly from the user's review of the intro: light follows the features and bevel
 * contours of the character (via alpha-distance bevel + internal luminance feature gradients or an
 * explicit painted shape map) — never splitting a face into a flat light half and dark half.
 */
import type { Rgba } from './plan';
export interface ShapeNormalMap {
    width: number;
    height: number;
    /** Packed `(nx, ny, nz)` unit vectors per pixel, 3 floats per pixel. */
    normals: Float32Array;
    /** Normalised edge proximity `[0, 1]` where `1` is the silhouette rim and `0` is deep interior. */
    rimWeight: Float32Array;
}
export interface ThreePointLightParams {
    /** Key light azimuth in degrees (0 = right, -90 = top, 180 = left, 90 = bottom). */
    keyAngle: number;
    /** Key light elevation above the 2D plane in degrees (`15..85`, default `48`). */
    keyElevation: number;
    keyColor: Rgba;
    keyIntensity: number;
    fillColor: Rgba;
    fillIntensity: number;
    /** Rim light azimuth in degrees (typically opposite key). */
    rimAngle: number;
    rimColor: Rgba;
    rimIntensity: number;
    /** Rim thickness in normalized bevel units (`0.05..1`, default `0.35`). */
    rimWidth: number;
    ambient: number;
    /** Bevel & facial-feature relief strength (`0..2`, default `1`). */
    contour: number;
    /** Soft contact shadow offset & opacity. */
    shadowX: number;
    shadowY: number;
    shadowBlur: number;
    shadowOpacity: number;
}
/**
 * Derives a smooth 2.5D feature-following normal map from an RGBA layer.
 * - Alpha bevel distance creates organic curved volume around the body/head silhouette.
 * - Internal luminance relief (Sobel gradient of smooth luma) lets light wrap around facial
 *   features (cheeks, nose bridge, folds) instead of applying a flat half-plane split.
 */
export declare function buildShapeNormalMap(pixels: Uint8ClampedArray, width: number, height: number, bevelRadius?: number, featureWeight?: number): ShapeNormalMap;
/**
 * Relights an RGBA character/layer buffer with wrapped Key, opposite Fill, edge-following Rim
 * light, and a soft grounded contact shadow.
 */
export declare function relightRgba(pixels: Uint8ClampedArray, width: number, height: number, params: ThreePointLightParams, shapeMap?: ShapeNormalMap): Uint8ClampedArray;
