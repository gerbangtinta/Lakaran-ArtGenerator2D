/** Gears that mesh: involute teeth at the counts that are said, turning at the speeds those counts give. */
import { type Point } from '../drawing';
import type { Blueprint, Kit } from './kit';
import type { MachineFrame } from './types';
/** Half the angle a tooth fills at a distance from the middle; module 1. */
export declare function halfTooth(teeth: number, radius: number): number;
/** The outline of a gear of module 1 round (0, 0), its first tooth pointing along x. */
export declare function gearOutline(teeth: number, steps?: number): Point[];
/** How far round each gear of a row stands, so that a tooth of one is in a gap of the next. `turned` is the first one's angle; `along` the way the row runs. */
export declare function meshed(teeth: readonly number[], turned: number, along?: number): number[];
/** Turns a second of the first gear: unhurried, and slower when its teeth would go by too fast to follow. */
export declare const turnsPerSecond: (first: number, fps: number) => number;
/** The fewest and the most teeth a gear is drawn with: with fewer the teeth jam, with more they are too small to see. */
export declare const TEETH: {
    readonly fewest: 9;
    readonly most: 120;
};
/** Two gears that turn at a ratio, as near as makes no difference to the eye: not too small in the tooth, nor too many. */
export declare function pairFor(ratio: number): [number, number];
/** The windows between the spokes of a wheel. */
export declare function windows(count: number, inner: number, outer: number, spoke: number): string;
/** What every wheel has: light from the upper left, a hub on its shaft, and a mark that shows it turn. */
export declare function wheelBody(outline: string, { rim, hub, main, line }: {
    rim: number;
    hub: number;
    main: boolean;
    line: number;
}, { paints, dark }: Pick<Kit, 'paints' | 'dark'>): string;
/** An arrow round a middle, from one angle to another in degrees; 0 is up and the way round is a clock's. */
export declare function roundArrow([x, y]: Point, radius: number, from: number, to: number, color: string, width: number): string;
export declare function gears({ settings, fps }: Pick<MachineFrame, 'settings' | 'fps'>): Blueprint[];
