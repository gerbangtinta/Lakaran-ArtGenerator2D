/**
 * The brush of a style: SVG filters put around the shapes of a drawing. The words are drawn over them and left sharp,
 * and nothing moves, so a drawing in any style says what it said and takes the same room.
 */
import type { DrawingStyle, StyleMode } from './catalog';
export interface Canvas {
    width: number;
    height: number;
    mode: StyleMode;
    /** One design pixel, for a canvas that is a piece of a larger one. */
    unit?: number;
}
/** One design pixel: the shorter side of a wide canvas is 720 of them, of a tall one 600. */
export declare const unitOf: ({ width, height, unit }: Canvas) => number;
/** A drawing as the style's brush paints it. */
export declare function paintWith(style: DrawingStyle, svg: string, canvas: Canvas): string;
