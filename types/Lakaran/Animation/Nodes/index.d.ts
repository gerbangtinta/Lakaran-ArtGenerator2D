/**
 * Time, as data.
 *
 * An animation node is a **value source**: given a time in seconds it returns a number, and any
 * parameter in any domain can bind to it. Nothing here mutates over time — the same `t` always gives
 * the same value, which is what lets a scrub, a bake and an export agree.
 *
 * Supports smooth motion (`oscillate`, `keyframe`, multi-key `curve`) as well as stepped stop-motion
 * and anime-style cadence (`step` easing and `step-time` posterisation).
 */
import { type GraphNode, type IdGraph, type NodeDef } from '@lakaran/graph';
import { isEvalContext, normalizeEvalContext, type EvalContext, type EvalInputSnapshot, type InputActionState, type TimeOrContext } from './context';
import { MATH_NODE_DEFS, MATH_OP_CHOICES, noise1D, parseColorStops, RAMP_LOOP_CHOICES, sampleColorRamp, sampleColorRampRgb, VEC_MATH_OP_CHOICES, type ColorStop, type MathNodeType } from './math';
import { ENVELOPE_TYPE, MOTION_NODE_DEFS, SPRING_TYPE, evaluateMotionNode, evaluateSpring, type MotionNodeType } from './motion';
export { ENVELOPE_TYPE, MATH_NODE_DEFS, MATH_OP_CHOICES, MOTION_NODE_DEFS, SPRING_TYPE, evaluateMotionNode, evaluateSpring, isEvalContext, noise1D, normalizeEvalContext, parseColorStops, RAMP_LOOP_CHOICES, sampleColorRamp, sampleColorRampRgb, VEC_MATH_OP_CHOICES, type ColorStop, type EvalContext, type EvalInputSnapshot, type InputActionState, type MathNodeType, type MotionNodeType, type TimeOrContext, };
export type AnimationNodeType = 'oscillate' | 'keyframe' | 'curve' | 'step-time' | 'constant' | 'film-progress' | MathNodeType | MotionNodeType;
export declare const FILM_PROGRESS_TYPE = "film-progress";
export type Easing = 'linear' | 'ease-in-out' | 'step';
export declare const EASING_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Linear";
}, {
    readonly value: 1;
    readonly label: "Ease in-out";
}, {
    readonly value: 2;
    readonly label: "Step (hold)";
}];
export declare const ANIMATION_NODE_DEFS: Record<AnimationNodeType, NodeDef<AnimationNodeType, 'animation'>>;
export declare function isAnimationNodeType(type: string): type is AnimationNodeType;
/** Quantizes time to a fixed frame cadence (`fps <= 0` leaves time continuous). */
export declare function posterizeTime(time: number, fps: number): number;
export interface KeyPoint {
    time: number;
    value: number;
}
/** Parses `"t:v, t:v, …"` into sorted keyframe points. Invalid entries are ignored safely. */
export declare function parseCurveKeys(text: string | undefined): KeyPoint[];
/**
 * The node's value at `time` seconds. `keyframe` and `curve` hold their end values outside the range,
 * so a bound parameter never jumps to zero before the first key or after the last.
 */
export declare function evaluateAnimation(node: GraphNode, timeOrCtx: TimeOrContext): number;
/** A value node with every default filled in. */
export declare function createAnimationNode(type: AnimationNodeType, id: string, x?: number, y?: number): GraphNode;
/** The wire slot a node uses to bind one of its parameters to a value node. */
export declare function motionSlot(param: string): string;
/** Reads the bound parameter's name back out of a slot, or null when the wire is not a binding. */
export declare function boundParam(slot: string | undefined): string | null;
/** Evaluates a value node in graph context, resolving any upstream `value:*` wires safely. */
export declare function evaluateValueNode(graph: IdGraph<GraphNode>, node: GraphNode, timeOrCtx: TimeOrContext): number;
/**
 * Evaluates every `value:<param>` wire targeting `node` at `time` or `EvalContext` (including
 * chained math, vector, colour-ramp, and game-graph value nodes via `ctx.resolveValue`, guarded
 * against cycles) and returns a copy of `node` with those bound parameters substituted.
 */
export declare function applyValueBindings(graph: IdGraph<GraphNode>, node: GraphNode, timeOrCtx: TimeOrContext): GraphNode;
