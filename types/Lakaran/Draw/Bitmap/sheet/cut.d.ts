/**
 * Cuts a piece out of a drawing and paints on behind it.
 *
 * Whatever lies further back runs on underneath, from its own clean paint: never from the ink of a line, never from the
 * colours of its neighbour. That is enough for the few pixels that show when a piece moves. What needs more is painted.
 */
import type { Pixels } from '../brush';
import { type Mask } from './planes';
export interface CutOptions {
    /** How far the paint runs on underneath, in pixels. */
    reach: number;
    /** The piece lies behind the rest, and runs on under it. Otherwise the rest runs on under the piece. */
    behind: boolean;
}
export interface Cut {
    piece: Pixels;
    rest: Pixels;
    /** The pixels of each that were not drawn but made up. */
    pieceMade: Mask;
    restMade: Mask;
}
/** The pixels whose middle lies within an outline, by the even-odd rule. */
export declare function withinOutline(outline: readonly {
    x: number;
    y: number;
}[], width: number, height: number): Mask;
interface Room {
    x: number;
    y: number;
    width: number;
    height: number;
}
/** Parts a drawing along a mask. Null when the mask holds nothing of it, or all of it. */
export declare function cutOut(pixels: Pixels, mask: Mask, { reach, behind }: CutOptions): Cut | null;
/** The box around what shows, a little wider, or null when nothing does. */
export declare function shownBox({ width, height, data }: Pixels): Room | null;
export {};
