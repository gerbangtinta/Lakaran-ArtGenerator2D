/**
 * Pure particle shape sampling, multi-colour ramps, seamless loop timing, and lightning bolt fields.
 *
 * Every function is deterministic in `(seed, index, time)` and runs without a GPU or DOM.
 */
import { type FrameOp, type ParticleShape, type Point, type Rgba } from '@lakaran/compositor';
export declare const EMITTER_SHAPE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Point";
}, {
    readonly value: 1;
    readonly label: "Line";
}, {
    readonly value: 2;
    readonly label: "Rect";
}, {
    readonly value: 3;
    readonly label: "Ring";
}, {
    readonly value: 4;
    readonly label: "Grid";
}, {
    readonly value: 5;
    readonly label: "Spiral";
}, {
    readonly value: 6;
    readonly label: "Vector (Shape)";
}, {
    readonly value: 7;
    readonly label: "Image / Pattern (Mask)";
}];
export declare const PARTICLE_SHAPES: readonly ParticleShape[];
export declare const PARTICLE_SHAPE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Circle";
}, {
    readonly value: 1;
    readonly label: "Square";
}, {
    readonly value: 2;
    readonly label: "Triangle";
}, {
    readonly value: 3;
    readonly label: "Star";
}, {
    readonly value: 4;
    readonly label: "Streak";
}];
export declare function hash32(value: number): number;
export declare function unit(seed: number, index: number, salt: number): number;
/**
 * Snaps a particle's raw lifetime to an exact integer divisor of `loopDuration` when seamless looping
 * is active (`loopDuration > 0`), guaranteeing `age(0) === age(loopDuration)` for every particle.
 */
export declare function loopedLifetime(rawLife: number, loopDuration: number): number;
/** Interpolates between start, optional mid, and optional end RGB colours across life progress `t ∈ [0, 1]`. */
export declare function colorOverLife(base: Rgba, midHex: number, endHex: number, t: number): Rgba;
/** Alpha envelope over particle life: optional smooth fade-in followed by linear fade-out. */
export declare function alphaOverLife(t: number, fadeIn: number): number;
export interface SpawnShapeOptions {
    shape: number;
    ox: number;
    oy: number;
    width: number;
    height: number;
    radius: number;
    count: number;
    seed: number;
    index: number;
    vectorOps: readonly FrameOp[] | null;
    maskOps: readonly FrameOp[] | null;
}
/** Computes a deterministic spawn origin for particle `index` under the chosen emitter shape. */
export declare function spawnOriginFor(opts: SpawnShapeOptions): Point;
export interface LightningOptions {
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
    segments: number;
    branches: number;
    jitter: number;
    thickness: number;
    color: Rgba;
    coreColor: Rgba;
    stepFps: number;
    seed: number;
    loopDuration: number;
    time: number;
}
/**
 * Generates deterministic stepped lightning bolts (outer glow + bright core paths + sparks).
 * When `loopDuration > 0`, the discrete tick wraps cleanly so `t = 0` and `t = loopDuration` match.
 */
export declare function buildLightningOps(opts: LightningOptions): FrameOp[];
