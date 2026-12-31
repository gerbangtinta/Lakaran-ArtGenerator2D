/** Reads the drawing in a model's answer: flat layers of plain SVG shapes, and nothing that could load, run or break. */
import { type Drawing } from './types';
/** An answer longer than this is no drawing for one shot, and every drawing is kept in the film's file. */
export declare const MOST_CHARS = 90000;
/** The drawing cannot be used, and why, in words for the person and for the artist. */
export declare class DrawingError extends Error {
}
/**
 * The drawing in an answer. `size` is what was asked for; `prefix` sets its ids apart from those of other drawings.
 * Throws a `DrawingError` for an answer that holds no whole drawing: a broken one is asked for again, never patched up.
 */
export declare function readDrawing(answer: string, size: {
    w: number;
    h: number;
}, prefix: string): Drawing;
/** The drawing as its artist would write it, to be shown to one who corrects it. */
export declare function drawingSource({ w, h, defs, layers }: Drawing): string;
/** A drawing with the layers of a correction in place of those of the same name; the rest is left as it was. */
export declare function correctDrawing(drawing: Drawing, answer: string, prefix: string): Drawing;
