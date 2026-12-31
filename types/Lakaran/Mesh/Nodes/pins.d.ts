/**
 * Free warp pins — place any number of control pins anywhere over a picture (on top of bones or
 * standalone) and deform smoothly with inverse-distance radial basis weights.
 */
import { type Bend, type FrameOp } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const WARP_PINS_TYPE = "warp-pins";
export interface WarpPin {
    x: number;
    y: number;
    dx: number;
    dy: number;
}
export declare const WARP_PINS_NODE_DEF: NodeDef<'warp-pins', 'mesh'>;
/** Parses `"x,y:dx,dy; x,y:dx,dy"` into pin records. Invalid tokens are skipped safely. */
export declare function parseWarpPins(text: string | undefined): WarpPin[];
/** Smooth inverse-distance Shepard deformation field from arbitrary pins. */
export declare function pinsBend(pins: readonly WarpPin[], falloff?: number, strength?: number): Bend;
/** Evaluates a `warp-pins` node over incoming ops. Zero-offset pins pass ops through unchanged. */
export declare function evaluateWarpPins(node: GraphNode, input: FrameOp[]): FrameOp[];
