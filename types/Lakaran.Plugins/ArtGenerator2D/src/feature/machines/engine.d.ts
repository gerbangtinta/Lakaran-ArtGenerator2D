/** A four-stroke piston engine, cut open: the piston, the rod and the crank move as one, and each stroke begins when it is named. */
import type { Blueprint } from './kit';
import type { MachineFrame } from './types';
/** Where the pin in the piston stands above the crank's middle, for an angle in degrees from the top. */
export declare function pinAbove(degrees: number): number;
/** How far the rod leans, in degrees, so that its lower end stays on the crank. */
export declare const rodLean: (degrees: number) => number;
/** The four strokes as the voice names them, in seconds from the scene's start. Null when they are not four in order. */
type Told = readonly [number, number, number, number];
export declare const told: (strokes?: readonly number[]) => Told | null;
/**
 * When every stroke begins, from the first that is named to the end of the scene. The fourth lasts to that end where it is
 * not far, for the voice is still with it; else as long as the others did, and then the engine runs on.
 */
export declare function strokesOver(seconds: number, strokes: Told | null): number[];
/** The crank's angle over the scene: 0 when the intake begins and 180 more for each stroke, whose times are given or even. */
export declare function crankOver(seconds: number, strokes: Told | null): (at: number) => number;
export declare function engine({ settings, seconds }: Pick<MachineFrame, 'settings' | 'seconds'>, diesel: boolean): Blueprint[];
export {};
