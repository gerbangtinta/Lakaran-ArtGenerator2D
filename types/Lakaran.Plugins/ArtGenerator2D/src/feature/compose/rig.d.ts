/**
 * Bones and warps on the picture: what there is to take hold of, and what pulling it does.
 *
 * The model works in the film's pixels. It knows no screen and no pointer: a surface shows the handles where `handlesAt`
 * says they are, and tells `pullHandle` where one was pulled to.
 */
import { type Point } from '@lakaran/compositor';
import { MOTION_KINDS } from '@lakaran/rig';
import type { ComposeState, Store } from './store';
export interface BoneHandle {
    id: string;
    name: string;
    /** Where its two ends are on the film. */
    pivot: Point;
    tip: Point;
    /** A goal decides how it is turned, so its own turn shows only as far as the goal lets it. */
    held: boolean;
}
export interface PointHandle {
    id: string;
    at: Point;
}
/** Everything to take hold of on the picture the selected node belongs to. */
export interface Handles {
    bones: BoneHandle[];
    goals: PointHandle[];
    /** The nine points of a warp, row by row, or none. */
    warp: {
        id: string;
        points: Point[];
    } | null;
}
export type Grip = {
    kind: 'pivot' | 'tip';
    id: string;
} | {
    kind: 'goal';
    id: string;
} | {
    kind: 'warp';
    id: string;
    point: number;
};
export declare const canBePosed: (type: string) => boolean;
export declare function handlesAt(state: ComposeState): Handles | null;
/** Pulls a handle to a point of the film. Pulls with the same `drag` are one step to undo. */
export declare function pullHandle(store: Store, grip: Grip, to: Point, drag: string): void;
/** Sets a key at the playhead for the whole pose of a node, and from then on every pull sets one. */
export declare function keyPose(store: Store, id: string): void;
/**
 * Adds a bone. On a bone, the new one hangs on it and starts at its tip. On a layer, its picture is bound to a first
 * bone of its own, or to one more.
 */
export declare function addBone(store: Store, id: string): string | null;
/**
 * Gives the body the selected layer or bone belongs to a ready-made movement that starts at the playhead. One it has
 * already goes on under the new one.
 */
export declare function addMovement(store: Store, kind: (typeof MOTION_KINDS)[number]): string | null;
/** Gives a bone a goal at its tip: from then on it, and the bone it hangs on, reach for that point. */
export declare function addGoal(store: Store, id: string): string | null;
/** Puts a warp over what a layer shows. On a picture with bones it lies under them, so the change goes along with the pose. */
export declare function addWarp(store: Store, layerId: string): string | null;
/** Shows the bones as they were laid over the drawing, so that they can be laid better, or goes back to the pose. */
export declare function layBones(store: Store, laying: boolean): void;
