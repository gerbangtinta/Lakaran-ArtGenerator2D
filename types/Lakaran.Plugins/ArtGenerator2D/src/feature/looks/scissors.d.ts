/**
 * Cutting a shape out of a sheet: round the shape once, in snips as long and as rough as the hand is crunchy.
 *
 * A shape comes in as the points that belong to it and goes out as how much of each point the cut sheet covers.
 */
import { type Plane } from './pixels';
export interface Cut {
    /** 0 cuts in one smooth line, 1 in short straight snips, 3 in rough ones that leave jags. */
    crunch: number;
    /** Pieces and holes smaller than this are not worth cutting. */
    least: number;
    /** Pixels to a unit. */
    unit: number;
    seed: number;
}
/** Cuts the shape out. What reaches the border of the picture goes on past it, so no cut is seen there. */
export declare function cutOut(shape: (x: number, y: number) => boolean, w: number, h: number, { crunch, least, unit, seed }: Cut): Plane;
