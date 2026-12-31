/** What the sheet tools share: distances to a mask, what hangs together in one, and a blur. */
import type { Pixels } from '../brush';
export type Mask = Uint8Array;
/** For every pixel the nearest one that is set (its index, or -1 when none is), and how far off it is. */
export declare function nearest(mask: Mask, width: number, height: number): {
    at: Int32Array;
    far: Float32Array;
};
export declare const where: (length: number, fits: (i: number) => boolean) => Mask;
/** A mask made larger all round. */
export declare function grown(mask: Mask, width: number, height: number, by: number): Mask;
/** A mask without what is thinner than twice `by`. */
export declare function opened(mask: Mask, width: number, height: number, by: number): Mask;
/** The pieces of a mask that hang together: each pixel's piece from 1 on, and how many pixels each has. */
export declare function pieces(mask: Mask, width: number, height: number): {
    of: Int32Array;
    sizes: number[];
};
/** Three running means, close to a Gaussian. */
export declare function blurred(plane: Float32Array, width: number, height: number, sigma: number): Float32Array;
/** How bright each pixel is, 0 to 1, by its strongest colour, so that a dark red is not taken for ink. What is see-through is bright. */
export declare function brightness({ data }: Pixels): Float32Array;
/** The size a drawing's lines are thought to have, against a figure a thousand pixels tall. */
export declare const scaleOf: ({ width, height }: Pixels) => number;
