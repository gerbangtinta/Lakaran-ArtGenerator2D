/**
 * Bending what a layer draws: every operation goes through one function from point to point.
 *
 * A picture is bent as a grid laid over its box. The renderer stretches the picture over the grid; here it is only
 * numbers, so a pose is tested without a GPU.
 */
import type { FrameOp, ImageMesh, Point, Rect } from './plan';
export type Bend = (x: number, y: number) => Point;
/** The most cells a side of a grid may have. */
export declare const MOST_CELLS = 128;
/** A grid over a box, untouched: `detail` cells along the longer side, near square. */
export declare function gridOver(rect: Rect, detail: number): ImageMesh;
/** Where a point of the flat picture, given from 0 to 1 on each side, lies on a bent grid. */
export declare function onGrid({ cols, rows, points }: ImageMesh, u: number, v: number): Point;
/**
 * Bends every operation. A picture, a shape, a line and points follow the bend; words and generated fills (gradient,
 * stripes, noise) have nothing to bend them by and are carried along by their middle.
 */
export declare function bendOps(ops: readonly FrameOp[], bend: Bend, detail: number): FrameOp[];
/** The box round everything that has a place, or null when nothing has. */
export declare function boundsOf(ops: readonly FrameOp[]): Rect | null;
