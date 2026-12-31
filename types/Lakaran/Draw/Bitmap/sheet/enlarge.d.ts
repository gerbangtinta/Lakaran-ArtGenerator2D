/**
 * Makes a drawing twice as large and keeps its lines thin.
 *
 * Every new pixel is first mixed smoothly from the old ones. Then the edges, which that leaves twice as soft, are pulled
 * together: each pixel close to an edge takes its colour from a little further away from it, on its own side.
 */
import type { Pixels } from '../brush';
export declare function doubled({ width, height, data }: Pixels): Pixels;
