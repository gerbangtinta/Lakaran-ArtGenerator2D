/**
 * Path A · Flat green/magenta key pose sheet extraction & shared edge polish (`crispEdges`, `inkedOutline`).
 *
 * Pure TypeScript port of `AGENTS/cutout/cutout.py` Path A: YCbCr light-guided edges, 3-scale
 * trust-weighted chroma spill suppression, 8-connected figure splitting, edge advection, and
 * uniform dark-ink outlining.
 */
import type { Pixels } from '../brush';
import type { SheetRect } from './anim';
import { type Mask } from './planes';
/** Draws soft edges together by advecting pixels slightly away from nearby luminance edges. */
export declare function crispEdges(pixels: Pixels, density?: number, rounds?: number): Pixels;
/** Lays one even dark ink line around the figure in the darkest shade of what it borders. */
export declare function inkedOutline(pixels: Pixels, density?: number, wide?: number): Pixels;
/** Coarse colour-key cutout sufficient to locate separate figures on a flat green or magenta sheet. */
export declare function coarseKey(pixels: Pixels, choke?: readonly [number, number]): Pixels;
export interface SplitFigure {
    mask: Mask;
    box: SheetRect;
}
/** Extracts the `count` largest 8-connected figures in reading order, attaching nearby loose details. */
export declare function splitFigures(rgba: Pixels, count?: number, rows?: number): SplitFigure[];
export interface LiftKeyOptions {
    density?: number;
    count?: number;
    rows?: number;
    choke?: readonly [number, number];
    /** Apply `crispEdges` + `inkedOutline` polish to each cut figure (default true). */
    polish?: boolean;
}
export interface KeyedFigure {
    pixels: Pixels;
    box: SheetRect;
}
/**
 * Full Path A flat-key sheet extraction: YCbCr light-guided fine edges, trust-weighted spill
 * suppression, component splitting, crisp edge sharpening, and uniform ink outlining.
 */
export declare function liftKey(pixels: Pixels, options?: LiftKeyOptions): KeyedFigure[];
