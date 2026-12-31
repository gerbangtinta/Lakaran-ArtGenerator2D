/**
 * Action-driven motion value nodes (`spring` and `envelope`) for crisp procedural vector & NLE
 * motion graphics without hand-keying bounces or enter/hold/exit curves.
 *
 * Pure analytic closed-form math: deterministic at any `t`, O(1) scrubbable, zero simulation state.
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
export type MotionNodeType = 'spring' | 'envelope';
export declare const SPRING_TYPE = "spring";
export declare const ENVELOPE_TYPE = "envelope";
export declare const MOTION_NODE_DEFS: Record<MotionNodeType, NodeDef<MotionNodeType, 'animation'>>;
/** Exact analytical solution of a damped harmonic oscillator with zero initial velocity. */
export declare function evaluateSpring(t: number, from: number, to: number, stiffness?: number, damping?: number, mass?: number): number;
/** Evaluates `spring` or `envelope` animation value nodes at `time` seconds. */
export declare function evaluateMotionNode(node: GraphNode, time: number): number;
