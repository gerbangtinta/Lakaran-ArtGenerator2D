/**
 * Rig — a pivot with a direction.
 *
 * A bone is a scene node with a transform, so it is also what a game will animate. Its angle is
 * **clamped** by the node itself: that clamp is the first animation constraint, and it is the reason an
 * over-rotated pose renders a held angle instead of tearing.
 *
 * `rig-bone`, `rig-goal` and `rig-skin` are a skeleton that moves a drawing: bones hang on one another, a goal pulls a
 * pair of them, and a skin binds a picture to them. The arithmetic is in `../skeleton`.
 */
import type { Bend, FrameOp, LayerTransform, Point } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
import { type PosedBone } from '../skeleton';
export type RigNodeType = 'bone' | 'ik' | 'deform' | 'character' | 'rig-bone' | 'rig-goal' | 'rig-skin' | 'rig-motion';
export declare const RIG_BONE_TYPE = "rig-bone";
export declare const RIG_GOAL_TYPE = "rig-goal";
export declare const RIG_SKIN_TYPE = "rig-skin";
export declare const RIG_MOTION_TYPE = "rig-motion";
/** The movement of the body that hangs on a `rig-bone`; on a `rig-motion`, the one that goes on under it. */
export declare const MOTION_SLOT = "motion";
/** The bone a `rig-bone` hangs on. */
export declare const PARENT_SLOT = "parent";
/** The goal that pulls a `rig-bone` and the one it hangs on. */
export declare const GOAL_SLOT = "goal";
/** The bones of a `rig-skin`. The one input of a rig that takes several wires. */
export declare const BONE_SLOT = "bone";
export declare const RIG_NODE_DEFS: Record<RigNodeType, NodeDef<RigNodeType, 'rig'>>;
/** The angle actually used: clamped between the node's own limits, in degrees. */
export declare function clampedAngle(node: GraphNode, extra?: number): number;
/** The bone's four corners: pivot end narrow, tip end at the bone's width. */
export declare function bonePath(node: GraphNode, extraDegrees?: number): Point[];
export declare function evaluateRig(node: GraphNode, extraDegrees?: number): FrameOp[];
/** The skinning weight of a point: 1 at the pivot, 0 at the radius, smooth in between. */
export declare function skinWeight(point: {
    x: number;
    y: number;
}, node: GraphNode): number;
/** Rotates every point of the incoming shape around the pivot, weighted by distance. */
export declare function evaluateDeform(node: GraphNode, input: FrameOp[]): FrameOp[];
/** The way a `rig-skin` bends with its bones. */
export declare function skinBend(node: GraphNode, bones: readonly PosedBone[]): Bend;
/** Bends what a `rig-skin` is given by its bones. With no bone it is left as it lies. */
export declare function evaluateSkin(node: GraphNode, bones: readonly PosedBone[], input: FrameOp[]): FrameOp[];
export interface IkSolution {
    root: {
        x: number;
        y: number;
    };
    elbow: {
        x: number;
        y: number;
    };
    target: {
        x: number;
        y: number;
    };
    /** True when the target was farther than the limb can reach, so it was pulled to the limit. */
    clamped: boolean;
}
/** Two-link IK: the elbow is the intersection of the two circles around root and target. */
export declare function solveIk(node: GraphNode): IkSolution | null;
export declare function createRigNode(type: RigNodeType, id: string, x?: number, y?: number): GraphNode;
export interface CharacterPose {
    /** Quantized time used to sample the character's image sequence or source. */
    sampleTime: number;
    /** Layer transform derived from the character's clamped pose, rig constraint, and stop-motion wobble. */
    transform: LayerTransform;
}
/**
 * Computes a character's pose and sample time:
 * - quantizes time when `cadence > 0` (e.g. 8 fps stop-motion or 12 fps anime on 2s),
 * - clamps rotation between `[minAngle, maxAngle]`, incorporating an attached `bone` or `ik` rig,
 * - adds deterministic per-step wobble jitter when `wobble > 0`.
 */
export declare function evaluateCharacterPose(node: GraphNode, time: number, rig?: GraphNode): CharacterPose;
export declare function isRigNodeType(type: string): type is RigNodeType;
