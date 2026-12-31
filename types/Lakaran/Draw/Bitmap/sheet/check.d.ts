/**
 * Automated sprite-sheet quality check (S2).
 *
 * Inspects a matted sheet or sliced frame sequence for recurring AI-sheet faults:
 *   - Enclosed ground pockets left opaque inside figures (suggesting exact click coordinates).
 *   - Stray neighbour fragments touching cell borders.
 *   - Feet floating above or sinking below the row floor line.
 *   - Frame-to-frame bounding-box size jumps and colour-distribution shifts.
 */
import type { Pixels } from '../brush';
import type { SheetFrame, SheetSpot } from './anim';
export type SheetIssueKind = 'enclosed-ground' | 'stray-piece' | 'floating-feet' | 'size-jump' | 'color-jump';
export interface SheetCheckIssue {
    kind: SheetIssueKind;
    severity: 'error' | 'warning';
    message: string;
    frame?: number;
    point?: SheetSpot;
    value?: number;
}
export interface EnclosedCandidate {
    x: number;
    y: number;
    area: number;
}
export interface SheetCheckReport {
    ok: boolean;
    issues: SheetCheckIssue[];
    suggestedEnclosed: EnclosedCandidate[];
}
export interface CheckSheetOptions {
    /** Expected rim ground RGB [0..255]; inferred from top border if omitted. */
    groundRgb?: readonly [number, number, number];
    /** Minimum enclosed pocket pixel area to report (default 16). */
    minPocketArea?: number;
    /** Maximum enclosed pocket pixel area as fraction of total image (default 0.15). */
    maxPocketFraction?: number;
    /** Hue/colour tolerance for matching ground colour inside opaque pixels (default 22). */
    colorTolerance?: number;
}
/** Scans a matted sprite sheet for opaque interior pockets that match the ground hue/colour. */
export declare function detectEnclosedGround(pixels: Pixels, options?: CheckSheetOptions): EnclosedCandidate[];
export interface CheckFramesOptions {
    /** Maximum allowed height/width scale ratio between consecutive frames (default 1.15). */
    maxSizeRatio?: number;
    /** Maximum allowed mean RGB channel shift [0..255] between consecutive frames (default 28). */
    maxColorDelta?: number;
    /** Maximum allowed deviation in pixels from the median frame bottom before flagging floating feet (default 8). */
    maxFloorOffsetPx?: number;
    /** Optional raw ground RGB to also scan each frame for enclosed ground pockets. */
    groundRgb?: readonly [number, number, number];
}
/** Runs S2 automated QA across a sequence of sliced frames (or raw `Pixels[]`). */
export declare function checkSheetFrames(frames: readonly (SheetFrame | Pixels)[], options?: CheckFramesOptions): SheetCheckReport;
/** Convenience entry point scanning a full sprite sheet for enclosed-ground pockets. */
export declare function checkSpriteSheet(pixels: Pixels, options?: CheckSheetOptions): SheetCheckReport;
