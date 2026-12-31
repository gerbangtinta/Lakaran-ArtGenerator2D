/**
 * Path C · Ink-guided figure-to-parts cutout for idle rigs (`segmentTerritories`, `cutParts`).
 *
 * Pure TypeScript port of `AGENTS/cutout/cutout.py` Path C: shrinks rough outlines to cores,
 * floods light pixels first so seams snap onto drawn dark ink lines, mirrors cloth patterns behind
 * passing hands, and bounds under-fill strictly around joints.
 */
import type { Pixels } from '../brush';
import type { SheetSpot } from './anim';
import { type Mask } from './planes';
export interface PartJoint {
    x: number;
    y: number;
    radius: number;
}
export interface PartSpec {
    name: string;
    /** One or more rough outlines in unit coordinates (front to back order). */
    outline: readonly (readonly SheetSpot[])[];
    joints?: readonly PartJoint[];
    hand?: boolean;
    /** Hand/foreground part names that only pass in front without needing under-fill. */
    passes?: readonly string[];
    /** Part lies behind all others (e.g. back of coat) and may grow under any foreground part. */
    whole?: boolean;
}
export interface CutPartResult {
    name: string;
    pixels: Pixels;
    /** Mask of pixels synthesized under front parts or mirrored behind hands. */
    made: Mask;
}
/**
 * Segments a matted figure into part labels (1..N, front to back) where rough outlines snap
 * cleanly onto the drawn dark ink lines between parts.
 */
export declare function segmentTerritories(pixels: Pixels, partPolys: readonly (readonly (readonly SheetSpot[])[])[], density?: number): Int32Array;
/**
 * Cuts a matted figure into back-to-front rigged part images with ink-aligned boundaries,
 * mirrored cloth behind hands, and joint-bounded under-fill.
 */
export declare function cutParts(pixels: Pixels, parts: readonly PartSpec[], options?: {
    density?: number;
    hands?: Readonly<Record<string, Mask>>;
    under?: number;
}): CutPartResult[];
