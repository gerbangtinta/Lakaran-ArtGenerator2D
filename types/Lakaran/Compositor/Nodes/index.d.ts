/**
 * Compositor nodes — layer blending, transforms, filmic camera, masking and colour grading.
 *
 * Components (Image, Text, Vector, Particle, Character) produce visual content; Compositor nodes
 * combine, frame, mask and grade those layers into the final `FramePlan`. Pure TypeScript, no GPU.
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
import { type FrameLayer } from '../plan';
import { ADJUSTMENT_EFFECT_SLOT, ADJUSTMENT_LAYER_TYPE, CANVAS_FIT_CHOICES, CANVAS_PRESET_CHOICES, CANVAS_PRESET_DIMENSIONS, CANVAS_SIZE_TYPE, CENSOR_MODE_CHOICES, CENSOR_TYPE, CHROMA_KEY_TYPE, PIXEL_PASS_TYPE, STAGE_PASS_TYPE, TRANSITION_EASING_CHOICES, TRANSITION_KIND_CHOICES, TRANSITION_ORDER, TRANSITION_TO_SLOT, TRANSITION_TYPE, VIDEO_COMPOSITOR_NODE_DEFS, applyTransition, evaluateAdjustmentLayer, evaluateCanvasSize, evaluateCensor, evaluateChromaKey, evaluatePixelPass, evaluateStagePass, evaluateTransition, resolveCanvasSize, transitionKindOf, type CanvasSizeSpec, type TransitionKind, type VideoCompositorNodeType } from './video-ops';
export { ADJUSTMENT_EFFECT_SLOT, ADJUSTMENT_LAYER_TYPE, CANVAS_FIT_CHOICES, CANVAS_PRESET_CHOICES, CANVAS_PRESET_DIMENSIONS, CANVAS_SIZE_TYPE, CENSOR_MODE_CHOICES, CENSOR_TYPE, CHROMA_KEY_TYPE, PIXEL_PASS_TYPE, STAGE_PASS_TYPE, TRANSITION_EASING_CHOICES, TRANSITION_KIND_CHOICES, TRANSITION_ORDER, TRANSITION_TO_SLOT, TRANSITION_TYPE, VIDEO_COMPOSITOR_NODE_DEFS, applyTransition, evaluateAdjustmentLayer, evaluateCanvasSize, evaluateCensor, evaluateChromaKey, evaluatePixelPass, evaluateStagePass, evaluateTransition, resolveCanvasSize, transitionKindOf, type CanvasSizeSpec, type TransitionKind, type VideoCompositorNodeType, };
export type CompositorNodeType = 'blend' | 'transform' | 'camera' | 'mask' | 'matte' | 'grade' | 'silhouette' | 'light' | 'floor-shadow' | 'water' | 'crowd' | 'color-grade' | 'fx' | VideoCompositorNodeType;
export declare const MATTE_TYPE = "matte";
export declare const SILHOUETTE_TYPE = "silhouette";
export declare const LIGHT_TYPE = "light";
export declare const FLOOR_SHADOW_TYPE = "floor-shadow";
export declare const WATER_TYPE = "water";
export declare const CROWD_TYPE = "crowd";
export declare const COLOR_GRADE_TYPE = "color-grade";
export declare const FX_TYPE = "fx";
/** Where a `matte` takes the picture that masks. */
export declare const MATTE_SLOT = "matte";
export declare const MASK_SHAPE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Rect";
}, {
    readonly value: 1;
    readonly label: "Ellipse";
}];
/** Which way a floor shadow falls: to the viewer when the light is behind the figure, away when it is in front. */
export declare const FLOOR_SHADOW_SIDE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "To the viewer";
}, {
    readonly value: 1;
    readonly label: "Away";
}];
export declare const COMPOSITOR_NODE_DEFS: Record<CompositorNodeType, NodeDef<CompositorNodeType, 'compositor'>>;
export declare function isCompositorNodeType(type: string): type is CompositorNodeType;
export declare function createCompositorNode(type: CompositorNodeType, id: string, x?: number, y?: number): GraphNode;
export interface CrowdMember {
    /** How far behind the figure's own time this one is. */
    delay: number;
    place(layers: readonly FrameLayer[]): FrameLayer[];
}
/** The people of a `crowd`, the furthest first, so that each is drawn over those behind. The same seed, the same crowd. */
export declare function crowdMembers(node: GraphNode): CrowdMember[];
/** Applies a `blend` node: overlays `over` layers onto `base` layers with the node's blend & opacity. */
export declare function evaluateBlend(node: GraphNode, base: readonly FrameLayer[], over: readonly FrameLayer[]): FrameLayer[];
/** Applies a `transform` node to every incoming layer. */
export declare function evaluateTransform(node: GraphNode, layers: readonly FrameLayer[], width?: number, height?: number): FrameLayer[];
/** Applies a filmic `camera` node (pan, zoom, roll, deterministic shake) with parallax by `layer.depth`. */
export declare function evaluateCamera(node: GraphNode, layers: readonly FrameLayer[], time: number, width: number, height: number): FrameLayer[];
/** Applies a `mask` node to every incoming layer. */
export declare function evaluateMask(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/** Applies a `matte` node: what `over` draws is the mask of every incoming layer. Nothing wired in cuts nothing. */
export declare function evaluateMatte(node: GraphNode, layers: readonly FrameLayer[], over: readonly FrameLayer[]): FrameLayer[];
/** Applies a `grade` node (brightness, contrast, saturation, hue, blur, vignette) to incoming layers. */
export declare function evaluateGrade(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/** Applies a `silhouette` node: fuses cutout parts into an overall outer silhouette with optional tint & outer-only outline. */
export declare function evaluateSilhouette(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/**
 * Applies a `light` node: key and fill on every layer, then the rim light over the figure they make and its contact
 * shadow under it. `frame` keeps the rim off the borders of the picture.
 */
export declare function evaluateLight(node: GraphNode, layers: readonly FrameLayer[], frame?: {
    width: number;
    height: number;
}): FrameLayer[];
/** Applies a `floor-shadow` node: the figure's shape, flattened and slanted about the floor line, under the figure. */
export declare function evaluateFloorShadow(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/** Applies a `water` node: the layers so far, and over them their image in the water. */
export declare function evaluateWater(node: GraphNode, layers: readonly FrameLayer[], time: number, width: number, height: number): FrameLayer[];
/** Applies a `color-grade` node (Curves, Levels, SMH, `.cube` LUT, place colour match) over the composite. */
export declare function evaluateColorGrade(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/** Applies an `fx` node (glow, grain, light rays, chromatic colour fringe, motion blur) over the composite. */
export declare function evaluateFx(node: GraphNode, layers: readonly FrameLayer[], time?: number): FrameLayer[];
