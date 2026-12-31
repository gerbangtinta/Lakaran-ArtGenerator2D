/**
 * Taking a drawing apart: which picture of a layer can be cut, and what becomes of the film when it was.
 *
 * The model holds no pixels. A surface cuts, and hands over the pictures that came of it.
 */
import type { ComposeState, Store } from './store';
export interface Box {
    x: number;
    y: number;
    width: number;
    height: number;
}
/** What lies on the cutting table: a picture, paint, or paint over a picture. */
export interface Cuttable {
    layer: string;
    name: string;
    /** The picture's asset, with the part of it that is shown. */
    picture: {
        asset: string;
        crop: Box | null;
    } | null;
    /** The drawing that is painted over it, or that stands alone. */
    paint: string | null;
    /** The box it fills, in pixels of what the layer shows, and whether the picture keeps its own shape within. */
    box: Box;
    contained: boolean;
}
/** What of the selected layer can be cut, or the sentence that says why nothing can. */
export declare function cuttableOf(state: ComposeState): Cuttable | string;
/** One picture that came off the table. */
export interface CutPicture {
    /** A PNG. */
    data: string;
    /** The box it fills, in pixels of what the layer shows. */
    box: Box;
    /** A PNG that covers what was not drawn but made up, if anything was. */
    made?: string | undefined;
}
export interface CutPiece extends CutPicture {
    name: string;
    /** Under the layer it was cut from, or over it. */
    behind: boolean;
}
/**
 * Puts what came off the table back into the film: the layer shows `rest`, and a cut piece gets a layer of its own right
 * over or under it, with the same looks, bones, warps and motion, so that both go on moving together.
 */
export declare function putBack(store: Store, rest: CutPicture, piece: CutPiece | null, message: string): string | null;
/** The pictures with parts that were made up, each with the PNG that covers those. */
export declare const madeOf: (state: ComposeState) => ReadonlyMap<string, string>;
