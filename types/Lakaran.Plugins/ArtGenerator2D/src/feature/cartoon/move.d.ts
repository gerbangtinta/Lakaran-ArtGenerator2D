/** How a cartoon moves, as the numbers of the art generator's own nodes. Everything is a flat shift, turn or change of drawing. */
import { type Piece } from './pieces';
import type { CartoonShot } from './types';
interface Wave {
    base: number;
    amplitude: number;
    frequency: number;
    phase: number;
}
/** A piece's own movement. A wave has its own node; `x` can be a line instead. */
export interface Swing {
    rotation?: Wave;
    x?: Wave | string;
    y?: Wave;
}
/**
 * The art generator turns a layer round the middle of the frame, as its camera does. A small turn round a hinge is the
 * same turn round the middle with a shift in step with it.
 */
export declare function swingOf({ motion: { with: leader, move, amount, pivot } }: Pick<Piece, 'motion'>, film: {
    width: number;
    height: number;
}, seconds: number): Swing;
export declare const WALK_FPS: number;
export declare const LOOP_FPS = 6;
/** The whole character: it breathes where it stands, and goes where it walks. */
export declare function gaitOf(shot: CartoonShot, film: {
    width: number;
    height: number;
}, seconds: number): {
    x: string | null;
    y: Wave;
};
/** When the eyes are shut, on a clock that starts with the shot. */
export declare function blinks(shotId: string, seconds: number): number[];
/** The opacity of a pair of eyes, stepped: 1 while it is the pair to be seen. */
export declare function blinkKeys(eyes: 'open' | 'closed', times: readonly number[]): string;
/** Drawings shown once: they fill most of the shot, and the last of them stays. */
export declare function onceThrough(frames: readonly string[], seconds: number): {
    fps: number;
    frames: string[];
};
/** The camera, from the first frame of a shot to its last. Static (`hold`) stays locked at zoom 1 with no breathing. */
export declare function cameraOf({ camera }: CartoonShot, { width, height }: {
    width: number;
    height: number;
}, seconds: number): {
    zoom: string;
    x: string;
    y: string;
};
export {};
