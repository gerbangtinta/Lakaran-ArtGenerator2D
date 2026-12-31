/**
 * The stills of a cartoon on the few pictures that one question can carry: a host takes about four, and a model sees each
 * at about a megapixel. Two shots share a sheet, so a face is large enough to be judged.
 */
import type { CartoonSheet } from './types';
/** The strip over a shot that says its number. */
export declare const STRIP = 28;
/** The band at the foot of a sheet that carries its code. */
export declare const FOOT = 34;
/** The sheets for these shots, in order. `seed` keeps their codes apart from those of the last look. */
export declare function sheetsFor(shots: readonly number[], film: {
    width: number;
    height: number;
}, seed: number): CartoonSheet[];
/** True when the codes were read off the sheets. One letter of each may be misread. */
export declare function sawSheets(sheets: ReadonlyArray<{
    code: string;
}>, codes: readonly string[]): boolean;
