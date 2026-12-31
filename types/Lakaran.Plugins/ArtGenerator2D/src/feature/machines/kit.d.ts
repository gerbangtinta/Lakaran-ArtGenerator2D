/**
 * What the machines are put together from: parts that turn, slide or run past a window, and things that flow.
 * A part keeps its shape; what moves is a value over time, which one of the art generator's own nodes carries.
 */
import { type DrawnScene, type Point } from '../drawing';
import type { Placed, Standing } from './layout';
import { type Paints } from './paints';
import type { Box, MachineFrame, Outline, Track } from './types';
export declare const valueAt: (track: Track, at: number) => number;
/** The same values, without the points that a straight line between their neighbours passes within `by` of. */
export declare function thin(track: Track, by: number): Track;
/** Where a part is, over the scene: in units of the machine, in degrees, and as shares of its size. */
export interface Way {
    x: number | Track;
    y: number | Track;
    degrees?: Track;
    tall?: Track;
}
/** Dashes on a line. They end round, so each looks a line's width longer than it is. */
export interface Dashes {
    color: string;
    width: number;
    dash?: number;
    gap?: number;
    closed?: boolean;
}
/** A stream of round particles that fade as they go. Angles are degrees round from the right, downwards first. */
export interface Stream {
    at: Point;
    count: number;
    lifetime: number;
    speed: number;
    angle: number;
    spread: number;
    gravity?: number;
    drag?: number;
    size: number;
    sizeEnd: number;
    color: string;
    /** Adds up to light, as fire does. */
    light?: boolean;
    /** What it cannot leave. */
    within?: Box;
}
export interface Kit {
    readonly seconds: number;
    readonly fps: number;
    readonly dark: boolean;
    readonly paints: Paints;
    /** A value as it changes through the scene, true to within `by`. */
    over(value: (at: number) => number, by?: number): Track;
    /** A drawing that stands still, in the machine's units. */
    still(name: string, svg: string, box: Box, shown?: Track): void;
    /** A drawing round (0, 0) that is carried about, and may turn or be foreshortened as it goes. */
    slide(name: string, svg: string, box: Box, way: Way): void;
    /** A drawing round (0, 0) that turns in its place. */
    wheel(name: string, svg: string, at: Point, reach: number, degrees: Track): void;
    /**
     * A drum that turns, seen from the side: marks every `pitch` units on a body of one colour run past a window at
     * `speed` units a second, down when its shaft lies and to the right when it stands. Each mark is drawn from (0, 0)
     * across a lying shaft.
     */
    drum(name: string, window: Box, look: {
        shaft: 'lies' | 'stands';
        body: string;
        pitch: number;
        mark: string;
        round?: number;
    }, speed: number): void;
    /** Dashes that run along a line. */
    flow(name: string, points: readonly Point[], look: Dashes, speed: number, shown?: Track): void;
    stream(name: string, stream: Stream): void;
    /** A gas or a liquid that fills a box from its top down to a level. */
    fill(name: string, box: Box, color: string, way: {
        h?: Track;
        shown?: Track;
    }): void;
    /** A soft light. */
    glow(name: string, at: Point, reach: number, color: string, shown?: Track): void;
}
/** A machine that can be drawn at any size: its outline, and what is drawn in it from the back to the front. */
export interface Blueprint extends Outline {
    /** How far a part that moves is from where its label points, over the scene: the line of the label stays on it. */
    follow?: Readonly<Record<string, (at: number) => Point>>;
    strokes?: readonly number[];
    draw(kit: Kit): void;
}
export interface OpenKit {
    kit: Kit;
    /** The line from a label to its part. It comes with the label, and follows a part that moves. */
    lead(label: Placed, comes: number, follow?: (at: number) => Point): void;
    close(): {
        scene: DrawnScene;
        still(at: number): string;
    };
}
export declare function openKit(frame: MachineFrame, { scale, left, top }: Standing): OpenKit;
