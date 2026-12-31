/** Where a machine stands in its room, and where its labels stand around it: as large as it can be with all of them clear. */
import type { Point } from '../drawing';
import type { Box, LabelPlace, LabelRequest, Outline } from './types';
export interface Placed extends LabelPlace {
    /** From the edge of the label to the part it names. */
    line: readonly [from: Point, to: Point];
}
export interface Standing {
    /** Pixels of the film for one unit of the machine, and where its upper left corner lies. */
    scale: number;
    left: number;
    top: number;
    labels: Placed[];
}
/** One label in a row, or the line of a label further out that has to pass between the others. */
export interface Item {
    want: number;
    size: number;
    /** How little it gives way. */
    weight: number;
}
/** The middles of a row of items that may not touch, each as near to where it wants to be as the others let it. */
export declare function spread(items: readonly Item[], low: number, high: number): number[] | null;
export declare const meets: (one: Box, two: Box, gap?: number) => boolean;
/** Whether a line passes through a box. */
export declare function crosses([[x0, y0], [x1, y1]]: readonly [Point, Point], box: Box): boolean;
/** Places a machine and the labels of the parts it has. A label that finds no room at all is left out, the last one first. */
export declare function standIn(outline: Outline, box: Box, unit: number, requests: readonly LabelRequest[]): Standing;
