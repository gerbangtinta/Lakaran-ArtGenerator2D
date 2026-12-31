/**
 * Silhouette pass — turns vector, rigged bone/skin, and painted bitmap layers into a flat greyscale
 * silhouette with exact alpha and zero framing drift, ready for Stage 2 animation review or Stage 4
 * generative fill conditioning.
 */
import { type FrameLayer, type FrameOp, type FramePlan, type Rgba } from './plan';
/** Clamps a 0..255 greyscale shade into a flat opaque/alpha-preserving `Rgba`. */
export declare function greyRgba(shade: number, alpha?: number): Rgba;
/** Resolves a silhouette colour: uses 24-bit `colorHex` when positive, otherwise greyscale `shade`. */
export declare function silhouetteColor(shade: number, colorHex?: number, alpha?: number): Rgba;
/** Converts a single `FrameOp` to its flat silhouette equivalent. */
export declare function silhouetteOp(op: FrameOp, color: Rgba): FrameOp;
/** Flattens every op in `layers` into a flat silhouette pass (greyscale or tinted). */
export declare function silhouetteLayers(layers: readonly FrameLayer[], shade?: number, alpha?: number, colorHex?: number): FrameLayer[];
export interface UnifiedSilhouetteOptions {
    shade?: number;
    alpha?: number;
    /** Optional 24-bit hex tint colour; `0` keeps neutral greyscale `shade`. */
    color?: number;
    /** When true (default), multi-part cutout streams merge into one overall outer silhouette matte. */
    unify?: boolean;
    /** Optional overall outer-edge outline width in pixels (extracted strictly on the merged outer contour). */
    outlineWidth?: number;
    /** 24-bit hex colour for the overall outer outline. */
    outlineColor?: number;
    /** Opacity of the overall outer outline (`0..1`). */
    outlineOpacity?: number;
}
/**
 * Evaluates a `silhouette` pass over single-layer or multi-part cutout figures.
 *
 * When `unify` is true and either multiple cutout parts enter or an outer `outlineWidth` is requested,
 * all cutout parts (body, head, arms, legs) are fused into ONE unified overall outer silhouette matte
 * before any outline or downstream `light` runs — eliminating internal arm-over-torso seams.
 */
export declare function unifiedSilhouetteLayers(nodeId: string, layers: readonly FrameLayer[], options?: UnifiedSilhouetteOptions): FrameLayer[];
export interface SilhouettePlanOptions {
    /** Greyscale shade (0..255) for silhouettes; default 255 (white matte) or 32 (dark charcoal). */
    shade?: number;
    /** Background greyscale shade (0..255); default 0 (black matte). */
    background?: number;
    /** Whether to include `proxy` blocking layers; default false so only character/subject layers remain. */
    includeProxy?: boolean;
}
/** Converts an entire `FramePlan` into a clean greyscale silhouette pass (default white-on-black matte). */
export declare function toSilhouettePlan(plan: FramePlan, options?: SilhouettePlanOptions): FramePlan;
