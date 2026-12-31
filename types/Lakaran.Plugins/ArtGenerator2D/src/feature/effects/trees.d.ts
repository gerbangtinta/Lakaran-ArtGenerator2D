/** Trees, ridges and undergrowth as silhouettes: still SVG in the drawing's units, grown from a seed. */
import { type Point } from '../drawing';
type Random = () => number;
export declare const filled: (points: readonly Point[], color: number) => string;
export declare const drawn: (points: readonly Point[], color: number, width: number, more?: string) => string;
/** A wooded ridge far away, down to `floor`. `lift` raises it above `y`. */
export declare function ridge(random: Random, { from, to, y, floor, crown, lift }: {
    from: number;
    to: number;
    y: number;
    floor: number;
    crown: number;
    lift(x: number): number;
}): Point[];
/** A clump of leaves: a lumpy shape whose edge is torn at the size of a leaf. */
export declare function clump(random: Random, x: number, y: number, wide: number, high: number, leaf: number): Point[];
export interface TreeShape {
    /** The outline of the trunk, up its left side and down its right. */
    trunk: Point[];
    right: Point[];
    /** Three pen lines that each trace the whole crown, from the thick limbs to the twigs. */
    limbs: {
        points: Point[];
        width: number;
    }[];
    clumps: Point[][];
}
export interface TreeOptions {
    /** How many of the twigs still carry leaves, from 0 (burnt bare) to 1. */
    leaves?: number;
    lean?: number;
    width?: number;
    /** Where the limbs begin, as a share of the height. */
    crown?: number;
    limbs?: number;
    /** How far the limbs fan out, in radians. */
    fan?: number;
    /** Where up the trunk the lowest limb leaves it; at the top when 0. */
    lowest?: number;
}
export declare function tree(random: Random, x: number, y: number, height: number, options?: TreeOptions): TreeShape;
export declare const drawTree: ({ trunk, limbs, clumps }: TreeShape, color: number) => string;
/** Ground with grass and burnt stubs standing out of it: the outline of its top, from left to right. */
export declare function undergrowth(random: Random, { from, to, blade, step, top }: {
    from: number;
    to: number;
    blade: number;
    step: number;
    top(x: number): number;
}): Point[];
/** A fern: arching fronds with pairs of thin leaflets, one closed shape for each. */
export declare function fern(random: Random, x: number, y: number, size: number): Point[][];
export {};
