/**
 * Non-destructive timeless animated brush (`animated-brush`).
 *
 * Sits on a stream downstream of any vector, raster, or pixel layer and brings its strokes/pictures
 * to life as a seamless procedural loop (`wobble`, `wire`, `windy`, `swirl`) in either `vector`
 * (smooth crisp strokes) or `pixel` (coarse pixel-snapped + stepped cadence) preset, while leaving
 * the original layer untouched for editing.
 */
import type { FrameLayer, FrameOp, Point } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const ANIMATED_BRUSH_TYPE: "animated-brush";
export declare const ANIMATED_BRUSH_MODE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Wobble";
}, {
    readonly value: 1;
    readonly label: "Wire";
}, {
    readonly value: 2;
    readonly label: "Windy";
}, {
    readonly value: 3;
    readonly label: "Swirl";
}];
export declare const ANIMATED_BRUSH_PRESET_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Vector";
}, {
    readonly value: 1;
    readonly label: "Pixel";
}];
export type AnimatedBrushMode = 'wobble' | 'wire' | 'windy' | 'swirl';
export type AnimatedBrushPreset = 'vector' | 'pixel';
export interface AnimatedBrushOptions {
    mode: AnimatedBrushMode;
    preset: AnimatedBrushPreset;
    amount: number;
    frequency: number;
    speed: number;
    loopDuration: number;
    pixelSize: number;
    seed: number;
}
export declare const ANIMATED_BRUSH_NODE_DEF: NodeDef<typeof ANIMATED_BRUSH_TYPE, 'vector'>;
/** Wraps `time` into a seamless [0, 2π * cycles) phase; in Pixel preset, quantizes to 8 fps steps. */
export declare function brushLoopPhase(time: number, loopDuration: number, speed: number, preset: AnimatedBrushPreset): number;
/** Displaces one point deterministically according to the selected brush mode. */
export declare function displaceBrushPoint(x: number, y: number, cx: number, cy: number, phase: number, opts: AnimatedBrushOptions): Point;
/** Applies the animated brush deformation to a list of FrameOps without mutating the input ops. */
export declare function animateBrushOps(ops: readonly FrameOp[], time: number, opts: AnimatedBrushOptions): FrameOp[];
export declare function animatedBrushOptionsOf(node: GraphNode): AnimatedBrushOptions;
/** Evaluates an `animated-brush` stream modifier non-destructively over incoming layers. */
export declare function evaluateAnimatedBrush(node: GraphNode, layers: readonly FrameLayer[], time: number): FrameLayer[];
