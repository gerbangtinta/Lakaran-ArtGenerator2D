/**
 * Bitmap generators — the first art vocabulary.
 *
 * A bitmap node is a **source**: it produces draw operations, never a picture. The compositor and the
 * renderer decide what those operations become. Every random value comes from a seed in the node, so a
 * plan is reproducible and an export is repeatable.
 */
import { type FrameOp, type ProceduralNoiseMode, type ProceduralPatternMode } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export type BitmapNodeType = 'solid' | 'gradient' | 'stripes' | 'noise' | 'proc-noise' | 'pattern';
export declare const PROC_NOISE_MODES: readonly ProceduralNoiseMode[];
export declare const PROC_NOISE_MODE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Perlin";
}, {
    readonly value: 1;
    readonly label: "fBm (Clouds)";
}, {
    readonly value: 2;
    readonly label: "Voronoi (Cells)";
}, {
    readonly value: 3;
    readonly label: "Domain Warp";
}];
export declare const PATTERN_MODES: readonly ProceduralPatternMode[];
export declare const PATTERN_MODE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Checker";
}, {
    readonly value: 1;
    readonly label: "Grid";
}, {
    readonly value: 2;
    readonly label: "Dots / Halftone";
}, {
    readonly value: 3;
    readonly label: "Hex Tiles";
}, {
    readonly value: 4;
    readonly label: "Brick";
}, {
    readonly value: 5;
    readonly label: "Waves";
}, {
    readonly value: 6;
    readonly label: "Rings";
}, {
    readonly value: 7;
    readonly label: "Radial";
}, {
    readonly value: 8;
    readonly label: "Conic";
}];
export declare const BITMAP_NODE_DEFS: Record<BitmapNodeType, NodeDef<BitmapNodeType, 'bitmap'>>;
/** Deterministic 32-bit hash — the same formula in TypeScript and in the shader. */
export declare function hash32(value: number): number;
/** A number in [0, 1) from a seed and a lattice point, with no global state. */
export declare function noiseAt(seed: number, x: number, y: number): number;
/** A bitmap source's value: the operations it contributes to its layer. */
export interface BitmapValue {
    ops: FrameOp[];
}
export declare function isBitmapNodeType(type: string): type is BitmapNodeType;
/**
 * Evaluates a bitmap source. `time` is accepted and unused today, because a bitmap is the first
 * generator that must stay time-invariant — the compositor culls it from the per-frame loop.
 */
export declare function evaluateBitmap(node: GraphNode, time?: number): BitmapValue;
/** A fresh bitmap source with every default filled in. */
export declare function createBitmapNode(type: BitmapNodeType, id: string, x?: number, y?: number): GraphNode;
