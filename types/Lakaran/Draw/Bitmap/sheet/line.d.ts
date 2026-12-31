/** Finds the drawn line, so that a cut can follow it. */
import type { Pixels } from '../brush';
interface Point {
    x: number;
    y: number;
}
/** How much each pixel looks like a drawn line, 0 to 1: darker than what lies around it, or where one colour meets another. */
export declare function lineOf(pixels: Pixels): Float32Array;
export interface Tracer {
    /** The point of a line closest to one that was pressed, or the point itself when none is near. */
    onto(point: Point): Point;
    /** The way from one point to another along the line between them. The first point is left out. */
    along(from: Point, to: Point): Point[];
}
export declare function createTracer(pixels: Pixels): Tracer;
export {};
