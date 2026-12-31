/**
 * One-button cutout & rig assembler + editable correction draft (P4).
 *
 * Pure model logic with no DOM: takes a `CutoutResult` (from a dynamic-CDN finder model, a script,
 * or a manual template), holds an editable correction draft (move joints, redraw outlines, rename,
 * reorder, join or split parts), and commits the entire hip-rooted bone tree, anatomical joint
 * limits, IK/FK goals, and skinned picture layers into the project graph as ONE undo step.
 *
 * Fingers rule: only hands with `visibleFingers > 0` receive individual finger bones; a closed hand
 * (`visibleFingers === 0` or omitted) stays one piece with one controller, and uncertainty about
 * fingers never stops the other body parts from rigging.
 */
import type { CutoutJoint, CutoutPart, CutoutResult, JointRole } from '@lakaran/generator';
import type { LartAsset } from '../project/schema';
import type { Store } from './store';
/**
 * Anatomical default turn limits (degrees) per joint role, for a body that faces right: a knee bends the shin back and an
 * elbow the forearm ahead, the ways the goals below bend them. Turns are clockwise.
 */
export declare const JOINT_LIMITS: Record<JointRole, readonly [min: number, max: number]>;
export interface CutoutDraft {
    width: number;
    height: number;
    parts: CutoutPart[];
    joints: CutoutJoint[];
    sourceModelId?: string;
    warnings: string[];
}
export interface CommittedRig {
    boneIds: string[];
    goalIds: string[];
    skinIds: string[];
    layerIds: string[];
    warnings: string[];
}
/** Creates an immutable correction draft from a finder's `CutoutResult` before anything is kept. */
export declare function createCutoutDraft(result: CutoutResult): CutoutDraft;
/** Correction: move a joint pivot in sheet pixels. */
export declare function moveDraftJoint(draft: CutoutDraft, jointId: string, x: number, y: number): CutoutDraft;
/** Correction: rename a detected part. */
export declare function renameDraftPart(draft: CutoutDraft, partId: string, name: string): CutoutDraft;
/** Correction: change front-to-back draw order of a part. */
export declare function reorderDraftPart(draft: CutoutDraft, partId: string, zOrder: number): CutoutDraft;
/** Correction: replace a part's polygon outline. */
export declare function redrawDraftPartOutline(draft: CutoutDraft, partId: string, outline: readonly {
    x: number;
    y: number;
}[]): CutoutDraft;
/** Correction: merge `mergeId` into `keepId` (uniting their controlling joints). */
export declare function joinDraftParts(draft: CutoutDraft, keepId: string, mergeId: string): CutoutDraft;
/** Correction: split one part into two named parts with separate outlines. */
export declare function splitDraftPart(draft: CutoutDraft, partId: string, first: {
    id: string;
    name: string;
    outline: readonly {
        x: number;
        y: number;
    }[];
    jointIds?: readonly string[];
}, second: {
    id: string;
    name: string;
    outline: readonly {
        x: number;
        y: number;
    }[];
    jointIds?: readonly string[];
}): CutoutDraft;
/**
 * Commits an approved `CutoutDraft` into `store` as ONE undo step:
 * - Creates a hip-rooted `rig-bone` skeleton with anatomical limits.
 * - Creates finger bones ONLY for hands with `visibleFingers > 0`; a closed hand stays one piece with one controller.
 * - Wires IK/FK `rig-goal` controllers onto elbows/wrists (lower arms) and knees/ankles (lower legs).
 * - Creates `picture -> rig-skin -> layer` for every part in back-to-front `zOrder`.
 */
export declare function commitCutoutRig(store: Store, draft: CutoutDraft, partAssets: Readonly<Record<string, {
    assetId: string;
    asset?: LartAsset;
}>>, prefix?: string): CommittedRig;
