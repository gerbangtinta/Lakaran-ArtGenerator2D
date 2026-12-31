/**
 * Ready-made movements for a skeleton: breathe, walk, wave, clap, dance, talk.
 *
 * A movement is worked out from the time alone and laid over the pose the bones already have, so keys, goals and value
 * wires go on working under it. It changes what the solver in `./skeleton` is given and never the solver.
 *
 * Feet are the fixed points. Every leg gets a goal where its foot already stands, so the body can rise, sink and sway
 * over them, and in a walk a foot that is down keeps to one spot of the floor until its next step. Nothing else moves in
 * time with the feet: the back, the head, the arms, the hands and what hangs loose each follow a little later.
 */
import type { GraphNode } from '@lakaran/graph';
import { type BoneInput, type Skeleton } from './skeleton';
export declare const MOTION_KINDS: readonly ["breathe", "walk", "wave", "clap", "dance", "talk"];
export type MotionKind = (typeof MOTION_KINDS)[number];
/** What a bone is on a body, in the order of the `part` choices. The first means: read it from the name. */
export declare const BODY_PARTS: readonly ["name", "hips", "spine", "neck", "head", "upper-arm", "forearm", "hand", "thigh", "shin", "foot", "loose", "none"];
export type BodyPart = (typeof BODY_PARTS)[number];
/** What a bone is on the body: what it was told, or what its name says. */
export declare function bodyPartOf(node: GraphNode, hangs: boolean): BodyPart;
/** Where a walk is at a number of steps. Distances are along the floor in the way the body faces. */
export interface WalkPlan {
    /** All the steps, or Infinity. The last one closes up beside the foot that stands. */
    steps: number;
    /** From one footprint to the next. */
    length: number;
}
/** How far the body has gone. It gathers speed over the first step and loses it over the last. */
export declare function walkedTo(at: number, { steps, length }: WalkPlan): number;
export interface FootFall {
    /** How far the foot is from where it stood at first. */
    at: number;
    /** The number of footprints it is on, for stairs. */
    print: number;
    /** 0 to 1 on its way through the air, or null while it is down. */
    air: number | null;
    /** 1 while the feet are under the body as in a walk, 0 as they stood before it and stand after it. */
    gathered: number;
}
/** Where a foot is: `foot` 0 takes the first step, 1 the second. A foot that is down does not move at all. */
export declare function footAt(at: number, foot: number, { steps, length }: WalkPlan): FootFall;
/** Poses every bone at a time, with the movements that are wired to the bones the bodies hang on. */
export declare function poseMoving(inputs: readonly BoneInput[], time: number): Skeleton;
