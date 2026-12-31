/**
 * Timeline, sequence, curve editing, saved character poses, blink/mouth drawing swaps, and lazy
 * per-scene asset loading (P6).
 *
 * Pure model actions and selectors behind `feature/timeline/index.ts` — no DOM.
 */
import type { ImageGraph } from '@lakaran/image';
import type { Store } from '../compose/store';
export type SceneTransition = 'cut' | 'crossfade' | 'fade-black';
/** Appends a new `scene` block wired onto `video-renderer` (or chained via `on:end` after the last scene). */
export declare function addSceneBlock(store: Store, options?: {
    id?: string;
    seconds?: number;
    transition?: SceneTransition;
    overlap?: number;
}): string;
/** Updates a scene block's length, transition kind, and/or overlap duration. */
export declare function updateSceneBlock(store: Store, sceneId: string, changes: {
    seconds?: number;
    transition?: SceneTransition;
    overlap?: number;
}): boolean;
/** Inserts or updates a keyframe on a `curve` node at `time` (within `tolerance` seconds). */
export declare function upsertCurveKey(store: Store, curveNodeId: string, time: number, value: number, tolerance?: number): boolean;
/** Drags an existing keyframe on a `curve` node from `oldTime` to `newTime` (and optional `newValue`). */
export declare function moveCurveKey(store: Store, curveNodeId: string, oldTime: number, newTime: number, newValue?: number, tolerance?: number): boolean;
/** Removes a keyframe at `time` from a `curve` node. */
export declare function removeCurveKey(store: Store, curveNodeId: string, time: number, tolerance?: number): boolean;
export interface SavedPose {
    name: string;
    bones: Record<string, {
        angle: number;
        moveX: number;
        moveY: number;
        stretch: number;
    }>;
    goals: Record<string, {
        x: number;
        y: number;
        blend: number;
        fk: number;
    }>;
}
/** Captures every `rig-bone` and `rig-goal` pose parameter from a graph as a reusable `SavedPose`. */
export declare function capturePose(graph: ImageGraph, name: string): SavedPose;
/** Smoothly blends two saved poses (`t = 0` gives `a`, `t = 1` gives `b`). */
export declare function blendPoses(a: SavedPose, b: SavedPose, t: number, name?: string): SavedPose;
/** Applies a saved pose directly to matching bones and goals in `store` as one undo step. */
export declare function applyPose(store: Store, pose: SavedPose): void;
/** Generates a deterministic `"frame:asset, …"` schedule for a `paint` eye-blink swap layer. */
export declare function buildBlinkDrawingTrack(options: {
    duration: number;
    fps?: number;
    openAsset: string;
    closedAsset: string;
    blinkEvery?: number;
    shutFrames?: number;
}): string;
export interface MouthCue {
    /** Time in seconds when this mouth shape begins. */
    time: number;
    /** Asset id for the mouth drawing (e.g. `mouth-ah`, `mouth-oo`, `mouth-closed`). */
    asset: string;
}
/** Turns timed lip-sync mouth cues into a `"frame:asset, …"` string for a `paint` node. */
export declare function buildMouthSwapTrack(cues: readonly MouthCue[], fps?: number, restAsset?: string): string;
/**
 * Returns the exact set of asset ids needed to render `sceneId` (nodes tagged `refs.scene === sceneId`
 * plus global film nodes with no scene ref), enabling scene-by-scene lazy texture loading.
 */
export declare function assetsNeededForScene(graph: ImageGraph, sceneId: string | null): string[];
/** Computes which assets to load and unload when transitioning from `fromSceneId` to `toSceneId`. */
export declare function sceneAssetDiff(graph: ImageGraph, fromSceneId: string | null, toSceneId: string | null): {
    load: string[];
    unload: string[];
};
