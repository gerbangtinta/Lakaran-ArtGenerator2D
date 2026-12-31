/**
 * Pure math, 2D vector, and colour-ramp value evaluators.
 *
 * Every node returns a finite number so any parameter in any domain — emitter angles, turbulence,
 * colours, camera offsets, procedural scales — can be driven and chained deterministically.
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
export type MathNodeType = 'math' | 'vec-math' | 'color-ramp';
export declare const MATH_OP_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Add";
}, {
    readonly value: 1;
    readonly label: "Subtract";
}, {
    readonly value: 2;
    readonly label: "Multiply";
}, {
    readonly value: 3;
    readonly label: "Divide";
}, {
    readonly value: 4;
    readonly label: "Min";
}, {
    readonly value: 5;
    readonly label: "Max";
}, {
    readonly value: 6;
    readonly label: "Power";
}, {
    readonly value: 7;
    readonly label: "Modulo";
}, {
    readonly value: 8;
    readonly label: "Sine";
}, {
    readonly value: 9;
    readonly label: "Cosine";
}, {
    readonly value: 10;
    readonly label: "Abs";
}, {
    readonly value: 11;
    readonly label: "Clamp";
}, {
    readonly value: 12;
    readonly label: "Mix";
}, {
    readonly value: 13;
    readonly label: "Smoothstep";
}, {
    readonly value: 14;
    readonly label: "Remap";
}, {
    readonly value: 15;
    readonly label: "Noise 1D";
}];
export declare const VEC_MATH_OP_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Length";
}, {
    readonly value: 1;
    readonly label: "Angle (deg)";
}, {
    readonly value: 2;
    readonly label: "Dot";
}, {
    readonly value: 3;
    readonly label: "Distance";
}, {
    readonly value: 4;
    readonly label: "Rotate X";
}, {
    readonly value: 5;
    readonly label: "Rotate Y";
}, {
    readonly value: 6;
    readonly label: "Normalize X";
}, {
    readonly value: 7;
    readonly label: "Normalize Y";
}, {
    readonly value: 8;
    readonly label: "Lerp X";
}, {
    readonly value: 9;
    readonly label: "Lerp Y";
}];
export declare const RAMP_LOOP_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Clamp";
}, {
    readonly value: 1;
    readonly label: "Wrap";
}];
export declare const MATH_NODE_DEFS: Record<MathNodeType, NodeDef<MathNodeType, 'animation'>>;
export interface ColorStop {
    t: number;
    r: number;
    g: number;
    b: number;
}
/** Smooth seeded 1D value noise in `[0, 1]`. */
export declare function noise1D(x: number, seed: number): number;
/** Parses `"0:#ff4500, 0.5:#fbbf24, 1:#ffffff"` into sorted RGB colour stops. */
export declare function parseColorStops(text: string | undefined): ColorStop[];
/** Evaluates a colour ramp at `t`, returning interpolated RGB bytes (0..255). */
export declare function sampleColorRampRgb(text: string | undefined, t: number, loop?: boolean): {
    r: number;
    g: number;
    b: number;
};
/** Evaluates a colour ramp at `t`, returning a packed 24-bit hex number (`0xRRGGBB`). */
export declare function sampleColorRamp(text: string | undefined, t: number, loop?: boolean): number;
export declare function evaluateMathNode(node: GraphNode): number;
