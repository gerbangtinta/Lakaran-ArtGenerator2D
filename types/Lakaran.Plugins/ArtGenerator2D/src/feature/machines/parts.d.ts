/** What several machines have: blades, shafts, and the generator that a turbine turns. Everything here turns round a shaft that lies, unless it says otherwise. */
import type { Kit } from './kit';
import type { Box } from './types';
/** As fast as marks this far apart may run past without seeming to stand still or go back. */
export declare const runOf: (kit: Kit, pitch: number) => number;
/** How far a wall is from the axis at a place along it. */
export type Half = readonly [x: number, half: number];
/** The outline of something round, seen from the side: the same above its axis and below. `extra` is laid on all round. */
export declare function shellOf(profile: readonly Half[], axis: number, extra?: number): string;
/** The walls alone, open at both ends: one above the axis and one below. */
export declare const wallsOf: (profile: readonly Half[], axis: number, thick: number) => string;
/** A blade seen from its tip: round in front, thin behind. It turns what flows past to the lower side, or with -1 to the upper. */
export declare const blade: (w: number, lean: 1 | -1, fill: string, edge: string) => string;
/** The distance between two blades of a row. */
export declare const BLADES = 20;
/** A ring of blades that stands still, cut through above and below the shaft. */
export declare function guides(kit: Kit, name: string, { x, axis, w, from, to }: {
    x: number;
    axis: number;
    w: number;
    from: number;
    to: number;
}): void;
/** A row of blades that turns with the shaft. */
export declare function runner(kit: Kit, name: string, { x, axis, w, to }: {
    x: number;
    axis: number;
    w: number;
    to: number;
}, color: string): void;
/** Teeth, magnets or bars on a drum: every `pitch` units one that takes `share` of it. */
export declare const bars: (across: number, pitch: number, share: number, color: string, edge: string) => string;
/** Coils that stand still round magnets that turn. With an upright shaft the coils are to the left and the right. */
export declare function generator(kit: Kit, name: string, box: Box, shaft?: 'lies' | 'stands'): void;
/** A bearing the shaft runs in. */
export declare const bearing: (kit: Kit, x: number, axis: number, half?: number) => string;
export declare const rod: (kit: Kit, box: Box, share?: number) => string;
