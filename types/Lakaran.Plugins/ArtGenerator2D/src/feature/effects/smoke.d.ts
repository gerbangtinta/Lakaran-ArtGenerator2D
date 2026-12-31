/** Smoke and haze made of particles. */
import type { EffectStage } from './stage';
/** One reading of a puff: the same particles in another tone, smaller and nearer the light, so that a flat dot looks round. */
export interface SmokeTone {
    color: number;
    /** Share of the puff's size. */
    size: number;
    /** Where it lies on the puff, in shares of its size: down is towards a fire below. */
    across: number;
    down: number;
    opacity: number;
}
export interface SmokeBank {
    name: string;
    from: number;
    to: number;
    y: number;
    loose: readonly [across: number, down: number];
    columns: number;
    seed: number;
    count: number;
    lifetime: number;
    speed: number;
    angle: number;
    spread: number;
    rise: number;
    drag: number;
    size: number;
    sizeEnd: number;
    sway: readonly [amplitude: number, hz: number];
    tones: readonly SmokeTone[];
    blur: number;
    depth: number;
    opacity: number;
}
export declare function smoke(stage: EffectStage, bank: SmokeBank): void;
export interface HazeBank {
    name: string;
    /** The height it lies at, and how thick one drift of it is. */
    y: number;
    size: number;
    /** Its height as a share of its width. */
    flat: number;
    drifts: number;
    count: number;
    seed: number;
    speed: number;
    color: number;
    blur: number;
    depth: number;
    opacity: number;
    /** Where it lies; the whole frame when left out. */
    from?: number;
    to?: number;
}
/** A low bank of haze that slides sideways. */
export declare function haze(stage: EffectStage, bank: HazeBank): void;
