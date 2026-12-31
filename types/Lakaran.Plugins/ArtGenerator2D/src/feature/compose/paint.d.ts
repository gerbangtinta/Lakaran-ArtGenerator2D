/**
 * Painting on the picture: where a paint node stands, which drawing is seen, and where on it a point of the film lies.
 *
 * The model holds no pixels. A surface paints, and hands over each drawing as the PNG it has become.
 */
import { type Point } from '@lakaran/compositor';
import { type Drawing } from '@lakaran/draw-bitmap';
import { type GraphNode } from '@lakaran/graph';
import { type ImageGraph } from '@lakaran/image';
import type { ComposeState, Store } from './store';
/** The paint node a node is, or that is on the layer it belongs to. */
export declare function paintedLayer(state: ComposeState, id?: string | null): GraphNode | null;
/** What is painted on now. */
export interface Painted {
    id: string;
    drawings: readonly Drawing[];
    /** The drawing that is seen, counted from 0, or -1 before the first. */
    at: number;
    /** Its picture, or null when there is nothing on this frame yet. */
    asset: string | null;
    frame: number;
    fps: number;
    /** The box the drawing fills, in pixels of what the layer shows. */
    width: number;
    height: number;
    /** The picture that is painted over, when it is one, with the part of it that is shown. */
    under: {
        asset: string;
        crop: {
            x: number;
            y: number;
            width: number;
            height: number;
        } | null;
    } | null;
}
export declare function paintOf(state: ComposeState): Painted | null;
/**
 * Lays paint over what a layer shows: under its bones and warps, so that it moves with them, and over its looks.
 * With `copy`, a PNG of the picture, the copy is painted on instead.
 */
export declare function addPaint(store: Store, layerId: string, copy?: string): string | null;
/** A new layer on top of the film with nothing on it but paint. */
export declare function addPaintLayer(store: Store, name?: string): string | null;
/** How long the drawings of a film without scenes last, in seconds. */
export declare function drawnSeconds(graph: ImageGraph): number;
/** Gives the frame at the playhead the drawing it does not have yet. Its asset id comes back. */
export declare function drawHere(store: Store, data: string): string | null;
/** Puts what a drawing has become in the place of what it was. */
export declare function setDrawing(store: Store, asset: string, data: string): void;
/**
 * Puts a drawing after the one that is seen and goes there: an empty one, or a copy to change. Later ones move on.
 * Where the last one is still held, the new one begins at the playhead.
 */
export declare function newDrawing(store: Store, copy: boolean): boolean;
/** Holds the drawing that is seen for more frames, or fewer. It keeps at least one. */
export declare function holdDrawing(store: Store, by: number): void;
/** Takes the drawing that is seen away. Later ones move up. */
export declare function removeDrawing(store: Store): void;
/** When each drawing of the layer that is painted on is seen, in seconds of the film, or null when none is. */
export declare function drawingRows(state: ComposeState): {
    start: number;
    duration: number;
    empty: boolean;
}[] | null;
/** Moves the playhead to where a drawing begins. */
export declare function goToDrawing(store: Store, index: number): void;
export declare function setOnion(store: Store, onion: boolean): void;
/** The film with the drawings around the one that is painted showing faintly. */
export declare function withOnion(state: ComposeState): ImageGraph;
export interface PaintPlace {
    /** Where a point of the film lies on the drawing, 0 to 1 across and down. `near` is where the last one lay. */
    at(point: Point, near?: Point | null): Point;
    /** How many pixels of the film one pixel of the drawing's box covers. */
    scale: number;
}
/** The way from the film to the drawing at the playhead, through the layer's moves and back through its bones. */
export declare function placeOn(state: ComposeState): PaintPlace | null;
