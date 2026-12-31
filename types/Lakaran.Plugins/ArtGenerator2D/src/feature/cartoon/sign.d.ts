/** The large words on a shot: where the picture has room for them, and in colours that read on any drawing. */
import type { Cartoon, CartoonShot } from './types';
export interface Sign {
    lines: string[];
    /** The middle of the lines, and the top of the first. */
    x: number;
    y: number;
    size: number;
    ink: string;
    edge: string;
}
export declare function signOf({ sign, view, x, toX, height }: CartoonShot, { palette }: Pick<Cartoon, 'palette'>, stage: {
    w: number;
    h: number;
}): Sign | null;
