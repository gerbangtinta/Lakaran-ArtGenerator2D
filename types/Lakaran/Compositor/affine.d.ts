/**
 * One 2D affine map, as the six numbers `[a, b, c, d, e, f]`: x' = a·x + c·y + e, y' = b·x + d·y + f.
 *
 * A layer's transform is a pivot, a scale, a turn and a shift. A transform laid on a transform is worked out here as
 * maps and written back as one transform, so a turn round an elbow followed by a turn round a shoulder keeps both pivots.
 */
import type { LayerTransform, Point } from './plan';
export type Affine = readonly [number, number, number, number, number, number];
export declare const IDENTITY: Affine;
/** `first`, and then `then` over what it gave. */
export declare function follow(first: Affine, then: Affine): Affine;
export declare function applyAffine([a, b, c, d, e, f]: Affine, { x, y }: Point): Point;
/** The map that undoes this one, or null when it flattens everything onto a line. */
export declare function inverted([a, b, c, d, e, f]: Affine): Affine | null;
/** What a layer's transform does to a point of the layer. */
export declare function affineOf(tx: LayerTransform): Affine;
/** The same map as a transform round this anchor. */
export declare function transformFrom(map: Affine, anchorX: number, anchorY: number): LayerTransform;
/** Lays `add` on a transform that is there already. */
export declare function combineTransform(base: LayerTransform | undefined, add: LayerTransform): LayerTransform;
