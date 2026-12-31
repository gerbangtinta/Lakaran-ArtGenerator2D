/**
 * Physics domain nodes (P9) — Law 3: `Physics/Nodes/` owns all physics node definitions.
 *
 * - `physics-world`: gravity, fixed-step rate, duration and optional saved bake JSON.
 * - `physics-body`: rigid body (dynamic / kinematic / fixed; circle / box / capsule) with ragdoll
 *   blend and deterministic baked motion, emitting both drawn ops and colliders for P10 particles.
 * - `physics-joint`: revolute / rope / spring multi-link chain (sashes, plumes, ropes) anchored to
 *   a point or moving `rig-bone`, simulated once and scrubbed by time with zero hand-placed keys.
 */
import { type FrameOp } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
import type { PosedBone } from '@lakaran/rig';
import { PhysicsBakeCache, type PhysicsBake } from '../bake';
import { type PhysicsBodyState, type PhysicsSolverBackend } from '../world';
export type PhysicsNodeType = 'physics-world' | 'physics-body' | 'physics-joint';
export declare const PHYSICS_WORLD_TYPE = "physics-world";
export declare const PHYSICS_BODY_TYPE = "physics-body";
export declare const PHYSICS_JOINT_TYPE = "physics-joint";
export declare const BODY_KIND_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Dynamic";
}, {
    readonly value: 1;
    readonly label: "Kinematic";
}, {
    readonly value: 2;
    readonly label: "Fixed";
}];
export declare const BODY_SHAPE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Circle";
}, {
    readonly value: 1;
    readonly label: "Box";
}, {
    readonly value: 2;
    readonly label: "Capsule";
}];
export declare const JOINT_KIND_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Revolute";
}, {
    readonly value: 1;
    readonly label: "Rope";
}, {
    readonly value: 2;
    readonly label: "Spring";
}];
export declare const PHYSICS_NODE_DEFS: Record<PhysicsNodeType, NodeDef<PhysicsNodeType, 'physics'>>;
export declare function isPhysicsNodeType(type: string): type is PhysicsNodeType;
export declare function createPhysicsNode(type: PhysicsNodeType, id: string, x?: number, y?: number): GraphNode;
export interface PhysicsEvalContext {
    world?: GraphNode;
    bone?: PosedBone;
    boneAt?: (time: number) => {
        x: number;
        y: number;
        angle: number;
    } | null;
    backend?: PhysicsSolverBackend;
    cache?: PhysicsBakeCache;
}
/** Evaluates a `physics-body` or `physics-joint` at `time`, returning both its baked states and drawn ops. */
export declare function evaluatePhysicsState(node: GraphNode, time: number, context?: PhysicsEvalContext): {
    states: PhysicsBodyState[];
    ops: FrameOp[];
    bake?: PhysicsBake;
};
/** Evaluates any physics node to drawable `FrameOp[]` at `time`. */
export declare function evaluatePhysicsNode(node: GraphNode, time: number, context?: PhysicsEvalContext): FrameOp[];
