/**
 * Path B · Grid sprite-sheet to animation frames (`liftGrey`, `cutSheetFrames`, `compareLiftMethods`).
 *
 * Pure TypeScript port of `AGENTS/cutout/cutout.py` Path B: hue/brightness soft-grey ground &
 * cast-shadow removal, user-clicked enclosed ground pockets, neighbour-blade stripping, one uniform
 * scale across the sheet, one shared floor line per row, and flexible frame ordering.
 */
import type { Pixels } from '../brush';
export interface SheetSpot {
    x: number;
    y: number;
}
export interface SheetRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface LiftGreyOptions {
    /** User-picked points inside enclosed ground pockets (e.g. between arm and torso), in sheet pixels. */
    enclosed?: readonly SheetSpot[];
    /** Minimum foreground component pixel area kept after cleanup (default 400; scales down for small test sheets). */
    minComponentSize?: number;
    /** Opening disc radius in pixels (default 4.3). */
    openRadius?: number;
}
export interface LiftGreyResult {
    pixels: Pixels;
    /** Fraction of pixels classified as lifted ground, 0..1. */
    gone: number;
    /** Detected rim ground RGB [0..1]. */
    keyRgb: readonly [number, number, number];
}
/**
 * Removes soft-grey ground and cast shadows while preserving the figure's drawn ink and hue.
 * Shadows share the ground's hue with lower brightness; `enclosed` points remove trapped ground pockets.
 */
export declare function liftGrey(pixels: Pixels, options?: LiftGreyOptions): LiftGreyResult;
export interface CutSheetFramesOptions {
    /** Number of columns in the sprite grid (default 4). */
    cols?: number;
    /** Number of rows in the sprite grid (default 2). */
    rows?: number;
    /** Uniform scale factor applied across the whole sheet (frame px / sheet px). */
    scale: number;
    /** Horizontal anchor of the character inside each cell, in sheet pixels. */
    middle?: number;
    /** Optional cell playback order; cells may be omitted, reordered, or repeated. */
    order?: readonly number[];
    /** Target density for crispness & unit floor coordinates (default 2). */
    density?: number;
    /** Whether to apply `crispEdges` to resized frames (default true). */
    crisp?: boolean;
}
export interface SheetFrame {
    cellIndex: number;
    pixels: Pixels;
    /** Floor anchor point `(x, y)` in units (shared row floor, never per-frame). */
    floorPoint: SheetSpot;
}
export interface CutSheetFramesResult {
    frames: SheetFrame[];
    /** Shared lowest-foot Y coordinate in sheet-cell pixels for each row. */
    rowFloors: number[];
    scale: number;
}
/**
 * Slices a matted grid sheet into animation frames with one shared scale, one shared floor line
 * per row, neighbour-blade removal along left/right cell edges, and flexible frame ordering.
 */
export declare function cutSheetFrames(rgba: Pixels, options: CutSheetFramesOptions): CutSheetFramesResult;
export interface LiftComparison {
    paperGone: number;
    greyGone: number;
    paperOpaqueCount: number;
    greyOpaqueCount: number;
    /** Fraction of enclosed points cleared (alpha < 32) by `liftPaper` vs `liftGrey`. */
    paperEnclosedCleared: number;
    greyEnclosedCleared: number;
}
/** Side-by-side comparison helper benchmarking existing `liftPaper` against Path B `liftGrey`. */
export declare function compareLiftMethods(pixels: Pixels, enclosed?: readonly SheetSpot[]): LiftComparison;
