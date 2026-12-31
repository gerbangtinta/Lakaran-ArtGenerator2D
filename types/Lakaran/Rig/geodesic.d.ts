/**
 * Geodesic skinning weights — measures distance strictly *along* the drawn silhouette pixels so an
 * arm hanging next to a torso never pulls the torso straight across the empty gap between them.
 * Also supports hand-painted weight brush overrides normalized cleanly across bones.
 */
import type { PosedBone } from './skeleton';
/**
 * Computes shortest path distance (in pixels) strictly through opaque mask pixels (`mask[i] > 0`)
 * from every point along `bone.rest`. Pixels separated by an empty gap receive `Infinity`.
 */
export declare function geodesicField(mask: Uint8Array, width: number, height: number, bone: Pick<PosedBone, 'rest'>): Float32Array;
export interface GeodesicWeightMap {
    width: number;
    height: number;
    boneIds: string[];
    /** Normalized weights `[0, 1]` per pixel, one `Float32Array` per bone. */
    weights: Float32Array[];
}
/**
 * Computes normalized geodesic skinning weights for every bone across the silhouette `mask`.
 * Disconnected components unreachable from a bone receive weight `0` for that bone.
 */
export declare function geodesicWeights(mask: Uint8Array, width: number, height: number, bones: readonly PosedBone[], softness?: number, firmness?: number): GeodesicWeightMap;
/**
 * Applies a soft circular hand-painted weight brush stroke for `boneIndex` and re-normalizes other
 * bones cleanly at every affected pixel inside the silhouette mask.
 */
export declare function paintWeightStroke(map: GeodesicWeightMap, mask: Uint8Array, boneIndex: number, cx: number, cy: number, radius: number, targetWeight: number, strength?: number): void;
