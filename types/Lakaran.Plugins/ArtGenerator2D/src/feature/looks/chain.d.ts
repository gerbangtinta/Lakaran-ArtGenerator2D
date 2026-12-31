/**
 * Looks in a graph: a picture, one look after another, and the layer that shows the last.
 *
 * Painting takes seconds and a frame has milliseconds, so a chain is painted once, before the film is drawn. For the
 * drawing it is a picture like any other: `withLooks` puts one in the place of each chain, under an asset id of its own.
 * The host paints what `paintingsOf` lists and hands it to the surface under those ids.
 */
import type { ImageGraph } from '@lakaran/image';
import { type LookStep } from './paint';
/** One picture to paint. */
export interface Painting {
    /** The asset id the drawing asks for: one for each chain, whatever its looks are set to. */
    asset: string;
    /** The asset id of the picture it is painted from. */
    from: string;
    /** The looks, the first to be painted first. */
    steps: readonly LookStep[];
}
/** The graph with a painted picture in the place of each chain of looks. One without looks is its own. */
export declare const withLooks: (graph: ImageGraph) => ImageGraph;
/** Every picture the graph needs painted. */
export declare const paintingsOf: (graph: ImageGraph) => readonly Painting[];
/** Paints one picture and gives the URL of the result. A host does this off the main thread. */
export type Painter = (picture: string, steps: readonly LookStep[]) => Promise<string>;
export interface PaintedPictures {
    /** Asset id to URL, for the surface. */
    assets: Map<string, string>;
    painted: number;
    /** The pictures that could not be painted. Each is shown as it was. */
    plain: string[];
}
/** Paints everything the graph needs from the pictures at hand. */
export declare function resolveLooks(graph: ImageGraph, pictures: ReadonlyMap<string, string>, paint: Painter): Promise<PaintedPictures>;
