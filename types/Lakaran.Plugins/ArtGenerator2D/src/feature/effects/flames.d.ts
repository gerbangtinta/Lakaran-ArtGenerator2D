/**
 * Fire made of particles. Many dim dots add up on black, dark noise rises through them, and the whole is softened
 * and then hardened until flames with edges stand there. Everything else is laid over it afterwards.
 */
import { type Point } from '../drawing';
import type { EffectStage } from './stage';
/** A row of jets that burn together. Speeds are those of the finished flame. */
export interface FireBed {
    name: string;
    jets: readonly Point[];
    seed: number;
    /** How far a jet may stand from its place, across and down. */
    loose: Point;
    /** The lowest and the highest jet, as a share of the speed. */
    tall: readonly [low: number, high: number];
    /** How many times taller than wide a dot is drawn. */
    pull: number;
    /** How bright one dot is, from 0 to 1. Where many meet they may reach 1, but not pass it. */
    heat: number;
    count: number;
    lifetime: number;
    speed: number;
    spread: number;
    /** Degrees off the vertical, positive to the right. */
    lean: number;
    rise: number;
    drag: number;
    size: number;
    sizeEnd: number;
    sway: readonly [amplitude: number, hz: number];
}
/** A dim orange: red reaches full light first, then green, then blue, which is how a flame turns yellow and white. */
export declare const heat: (light: number, green?: number, blue?: number) => number;
/** `count` places in a row. */
export declare const row: (from: number, to: number, y: number, count: number) => Point[];
/** Lights a bed; with `water` it also burns upside down in the water that begins there. */
export declare function burn(stage: EffectStage, bed: FireBed, { depth, water }: {
    depth: number;
    water?: number;
}): void;
/** The black the fire is lit on. */
export declare function darkness(stage: EffectStage): void;
/** Turns everything burnt so far into flames. */
export declare function kindle(stage: EffectStage, { depth, water }: {
    depth: number;
    water?: number;
}): void;
/** Low flames in grass or litter: small enough to be drawn as they are, over what is already there. */
export declare function grassFire(stage: EffectStage, { from, to, y, tufts, seed, depth }: {
    from: number;
    to: number;
    y: number;
    tufts: number;
    seed: number;
    depth: number;
}): void;
export interface SparkSource {
    name: string;
    x: number;
    y: number;
    seed: number;
    count: number;
    size: number;
    color: number;
    depth: number;
    speed?: number;
    angle?: number;
    spread?: number;
    opacity?: number;
}
/** Sparks that climb away from a fire and drift. */
export declare function sparks(stage: EffectStage, { name, x, y, seed, count, size, color, depth, speed, angle, spread, opacity }: SparkSource): void;
