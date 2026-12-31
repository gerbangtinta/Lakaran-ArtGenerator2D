/**
 * Lifts a drawing off the paper it lies on.
 *
 * Paper is what looks like the rim of the picture, also where a printed grid or a soft shadow darkens it, as far as it can
 * be reached from the rim without crossing a line. Along the edge the paper's colour is taken out of the soft pixels.
 */
import type { Pixels } from '../brush';
export interface Lift {
    pixels: Pixels;
    /** How much of the picture was paper, 0 to 1. */
    gone: number;
}
export declare function liftPaper(pixels: Pixels): Lift;
/** Takes away one more patch, around a point: paper that the drawing closes in. Null when nothing plain lies there. */
export declare function liftSpot(pixels: Pixels, x: number, y: number): Lift | null;
