/**
 * `paint`: drawings made by hand, one after another, on the film's own clock.
 *
 * Each drawing is a picture by asset id. The node's text says from which frame on each is seen, so a drawing that is held
 * costs nothing and there is no most. What is wired to `under` is drawn below them, and is painted over.
 */
import { type FrameOp } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const PAINT_TYPE = "paint";
/** The socket of what is painted over. */
export declare const UNDER_SLOT = "under";
export interface Drawing {
    /** The frame it is first seen on, counted at the node's own `fps`. */
    frame: number;
    /** The picture it is, or null for an empty frame. */
    asset: string | null;
}
export declare const PAINT_NODE_DEF: NodeDef<typeof PAINT_TYPE, 'bitmap'>;
/** Reads `0:walk-1, 2:walk-2, 4:-`: sorted, one drawing to a frame, what cannot be read left out. */
export declare function parseDrawings(text: string | undefined): Drawing[];
export declare const writeDrawings: (drawings: readonly Drawing[]) => string;
export declare const paintRate: (node: GraphNode) => number;
/** How many frames go by before the drawings start again: as set, or the last held as long as the one before it. */
export declare function paintLength(node: GraphNode, drawings: readonly Drawing[]): number;
/** Which frame of the drawings a time falls on. */
export declare function paintFrame(node: GraphNode, time: number, drawings?: readonly Drawing[]): number;
/** Where in the list the drawing seen on a frame is, or -1 before the first. */
export declare function drawingOn(drawings: readonly Drawing[], frame: number): number;
/** Numbers an editor adds to show the drawings before and after faintly. They are never saved and never exported. */
export declare const ONION_BEFORE = "onionBefore";
export declare const ONION_AFTER = "onionAfter";
export declare function evaluatePaint(node: GraphNode, time: number, under: readonly FrameOp[]): FrameOp[];
