/** Still shapes the scenes share, as SVG in the drawing's units. */
import { type Point } from '../drawing';
import type { View } from './stage';
type Random = () => number;
/** A soft light that fades from its middle outwards, like the edge of a wave. */
export declare function glow(id: string, x: number, y: number, wide: number, high: number, color: number, light: number): string;
/** A band of sky or water from one height to another. */
export declare const band: (id: string, { left, right }: {
    left: number;
    right: number;
}, from: number, to: number, above: number, below: number) => string;
/** Softens what is drawn inside it. Blurred once, when the picture is made, so it costs a frame nothing. */
export declare const soft: (id: string, blur: number, body: string) => string;
/** The sky from the top of the frame to its foot, through any number of colours. */
export declare function sky({ left, right, top, bottom }: View, ...colors: readonly number[]): string;
/** Rolling land across the frame, down past its foot. */
export declare function land(random: Random, { left, right, bottom }: View, y: number, swell: number, step: number): Point[];
export interface CloudShape {
    x: number;
    y: number;
    wide: number;
    high: number;
}
/**
 * Heaped clouds: the same balls in every tone, each lighter one smaller and nearer the light, their edges stirred by
 * noise so that they billow.
 */
export declare function clouds(random: Random, shapes: readonly CloudShape[], tones: readonly number[], { light, edge, blur }?: {
    light?: Point | undefined;
    edge?: number | undefined;
    blur?: number | undefined;
}): string;
/** Shafts of light that fall from above and fade before they land. */
export declare function shafts(random: Random, { from, to, y, long, lean, count, color, light }: {
    from: number;
    to: number;
    y: number;
    long: number;
    lean: number;
    count: number;
    color: number;
    light: number;
}): string;
/** A bend from one point to another. */
export declare const curve: (from: Point, bend: Point, to: Point, steps?: number) => Point[];
export {};
