/**
 * NLE compositor nodes — canvas size & auto-reframe, 14 deterministic transitions, chroma-key
 * (green/blue screen), pixelate/blur censor, and adjustment layers.
 *
 * Pure TypeScript, zero GPU/DOM dependency: every transition and reframe lowers to standard
 * `FrameLayer` transforms, `LayerMask` rects/ellipses, opacity and `LayerFilter`s.
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
import { type FrameLayer, type Rgba } from '../plan';
export type VideoCompositorNodeType = 'canvas-size' | 'transition' | 'chroma-key' | 'censor' | 'adjustment-layer' | 'pixel-pass' | 'stage-pass';
export declare const CANVAS_SIZE_TYPE = "canvas-size";
export declare const TRANSITION_TYPE = "transition";
export declare const CHROMA_KEY_TYPE = "chroma-key";
export declare const CENSOR_TYPE = "censor";
export declare const ADJUSTMENT_LAYER_TYPE = "adjustment-layer";
export declare const PIXEL_PASS_TYPE = "pixel-pass";
export declare const STAGE_PASS_TYPE = "stage-pass";
export declare const TRANSITION_TO_SLOT = "to";
export declare const ADJUSTMENT_EFFECT_SLOT = "effect";
export declare const CANVAS_PRESET_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Custom";
}, {
    readonly value: 1;
    readonly label: "16:9 Full HD (1920×1080)";
}, {
    readonly value: 2;
    readonly label: "9:16 Shorts/Reels (1080×1920)";
}, {
    readonly value: 3;
    readonly label: "1:1 Square (1080×1080)";
}, {
    readonly value: 4;
    readonly label: "4:5 Portrait (1080×1350)";
}, {
    readonly value: 5;
    readonly label: "16:9 4K UHD (3840×2160)";
}];
export declare const CANVAS_PRESET_DIMENSIONS: Readonly<Record<number, {
    width: number;
    height: number;
}>>;
export declare const CANVAS_FIT_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Contain (letterbox)";
}, {
    readonly value: 1;
    readonly label: "Cover (reframe/crop)";
}, {
    readonly value: 2;
    readonly label: "Stretch";
}, {
    readonly value: 3;
    readonly label: "None (1:1 px)";
}];
export type TransitionKind = 'cut' | 'crossfade' | 'fade-black' | 'fade-white' | 'wipe-left' | 'wipe-right' | 'wipe-up' | 'wipe-down' | 'slide-left' | 'slide-right' | 'slide-up' | 'slide-down' | 'zoom-in' | 'zoom-out' | 'circle-iris';
export declare const TRANSITION_ORDER: readonly TransitionKind[];
export declare const TRANSITION_KIND_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Cut";
}, {
    readonly value: 1;
    readonly label: "Crossfade";
}, {
    readonly value: 2;
    readonly label: "Fade through black";
}, {
    readonly value: 3;
    readonly label: "Fade through white";
}, {
    readonly value: 4;
    readonly label: "Wipe left";
}, {
    readonly value: 5;
    readonly label: "Wipe right";
}, {
    readonly value: 6;
    readonly label: "Wipe up";
}, {
    readonly value: 7;
    readonly label: "Wipe down";
}, {
    readonly value: 8;
    readonly label: "Slide left";
}, {
    readonly value: 9;
    readonly label: "Slide right";
}, {
    readonly value: 10;
    readonly label: "Slide up";
}, {
    readonly value: 11;
    readonly label: "Slide down";
}, {
    readonly value: 12;
    readonly label: "Zoom in";
}, {
    readonly value: 13;
    readonly label: "Zoom out";
}, {
    readonly value: 14;
    readonly label: "Circle iris";
}];
export declare const TRANSITION_EASING_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Linear";
}, {
    readonly value: 1;
    readonly label: "Ease in-out";
}];
export declare const CENSOR_MODE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Pixelate";
}, {
    readonly value: 1;
    readonly label: "Blur";
}];
export declare const VIDEO_COMPOSITOR_NODE_DEFS: Record<VideoCompositorNodeType, NodeDef<VideoCompositorNodeType, 'compositor'>>;
export declare function transitionKindOf(value: number | TransitionKind | undefined): TransitionKind;
export interface CanvasSizeSpec {
    width: number;
    height: number;
    background: Rgba;
    fit: 'contain' | 'cover' | 'stretch' | 'none';
    focusX: number;
    focusY: number;
}
/** Resolves effective output dimensions, fit mode, focus and background for a `canvas-size` node. */
export declare function resolveCanvasSize(node: GraphNode, fallbackWidth?: number, fallbackHeight?: number): CanvasSizeSpec;
/** Reframes incoming layers from `(srcWidth, srcHeight)` into the `canvas-size` node's target frame. */
export declare function evaluateCanvasSize(node: GraphNode, layers: readonly FrameLayer[], srcWidth: number, srcHeight: number): {
    layers: FrameLayer[];
    spec: CanvasSizeSpec;
};
/**
 * Pure deterministic NLE transition between `from` and `to` layer streams at normalized `progress` (`0..1`).
 * Used directly by the `transition` node, `action-chain`, `combine-scenes`, and `scenes/picture.ts`.
 */
export declare function applyTransition(from: readonly FrameLayer[], to: readonly FrameLayer[], options: {
    kind: TransitionKind;
    progress: number;
    width: number;
    height: number;
    easing?: 'linear' | 'ease-in-out';
    nodeId?: string;
}): FrameLayer[];
/** Evaluates a `transition` node at `time` (uses explicit `progress >= 0`, or derives from `start`/`duration`). */
export declare function evaluateTransition(node: GraphNode, from: readonly FrameLayer[], to: readonly FrameLayer[], time: number, width: number, height: number): FrameLayer[];
/** Applies a `chroma-key` filter to every incoming layer. */
export declare function evaluateChromaKey(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/** Applies a `censor` (pixelate or blur) filter to every incoming layer, optionally bounded to a tracked rect. */
export declare function evaluateCensor(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/**
 * Applies an `adjustment-layer`: collects `filters` and `post` filters from the `effect` branch
 * and applies them as one composite `post` pass over every layer in `base`.
 */
export declare function evaluateAdjustmentLayer(node: GraphNode, base: readonly FrameLayer[], effectLayers: readonly FrameLayer[]): FrameLayer[];
/** Applies a live per-frame `pixel-arcade` post-pass across every layer in `layers`. */
export declare function evaluatePixelPass(node: GraphNode, layers: readonly FrameLayer[]): FrameLayer[];
/** Applies a live per-frame `stage-grade` post-pass across every layer in `layers`. */
export declare function evaluateStagePass(node: GraphNode, layers: readonly FrameLayer[], time: number): FrameLayer[];
