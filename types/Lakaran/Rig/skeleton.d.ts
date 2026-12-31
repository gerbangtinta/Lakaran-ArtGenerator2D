/**
 * A skeleton: bones that hang on one another, posed.
 *
 * Every bone is described where it lies in the untouched drawing: a pivot, a length and a direction. A pose turns it
 * round that pivot, away from there, and what hangs on it goes along. So a drawing with no pose is the drawing itself.
 *
 * Forward: each bone turns by its own angle. Inverse: a goal wired to a bone turns that bone and the one it hangs on
 * until the tip is on the goal. A goal's blend goes from the one to the other, and a bone's limits hold for both.
 */
import type { Point } from '@lakaran/compositor';
import type { GraphNode } from '@lakaran/graph';
/** One bone in its pose. Angles are in degrees, turned from where the bone lies in the drawing. */
export interface PosedBone {
    id: string;
    /** In the untouched drawing. */
    rest: {
        x: number;
        y: number;
        length: number;
        angle: number;
    };
    /** Where the pivot is now. */
    pivot: Point;
    /** Where the far end is now. */
    tip: Point;
    /** How far it is turned in all, with what it hangs on. */
    turn: number;
    /** How far it is turned against what it hangs on. */
    bend: number;
    /** Its length now, as a part of its length in the drawing. */
    stretch: number;
    /** How strongly it holds what lies near it. */
    pull: number;
}
export type Skeleton = ReadonlyMap<string, PosedBone>;
/** A bone and what is wired to it, with every value wire already read. */
export interface BoneInput {
    node: GraphNode;
    parent?: string;
    goal?: GraphNode;
    /** The movements of the body that hangs on this bone, the first one first. Read by `poseMoving` only. */
    motions?: readonly GraphNode[];
}
export declare function num(node: GraphNode, id: string, fallback: number): number;
/** Where a point of the untouched drawing goes when it is fixed to this bone. */
export declare function onBone(bone: PosedBone, point: Point): Point;
/**
 * Poses every bone. A bone whose parents go round in a circle hangs on nothing, so a loop in the wiring is a wrong pose
 * and never a hang.
 */
export declare function poseSkeleton(inputs: readonly BoneInput[]): Skeleton;
/** How a picture is bound to its bones. */
export interface Binding {
    /** Pixels over which a joint bends: small is a hinge, large is a hose. */
    softness: number;
    /** How quickly a bone lets go of what is farther from it than from another. */
    firmness: number;
}
/** What part of a point's move each bone makes. The parts add up to 1. */
export declare function weightsAt(bones: readonly PosedBone[], point: Point, { softness, firmness }: Binding): number[];
/**
 * Where a point of the drawing goes when several bones hold it.
 *
 * Turns are mixed as turns and not as straight lines between the ends (dual quaternions, in the plane), so an elbow
 * bent far keeps its thickness instead of pinching like a drinking straw.
 */
export declare function skinned(bones: readonly PosedBone[], point: Point, binding: Binding): Point;
