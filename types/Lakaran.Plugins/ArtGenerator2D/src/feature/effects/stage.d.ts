/**
 * Puts the art generator's nodes together in the units of a drawing instead of a frame's pixels: 1920 × 1080 on a
 * wide film, and the same area in any other shape. Everything drawn sleeps outside its own scene, so an effect
 * costs the rest of the film next to nothing.
 */
import type { DrawnScene, Point } from '../drawing';
import type { EffectFrame } from './types';
type Params = Record<string, number>;
declare const BLENDS: {
    readonly normal: 0;
    readonly add: 1;
    readonly multiply: 2;
    readonly screen: 3;
    readonly overlay: 4;
};
export type Blend = keyof typeof BLENDS;
/** A parameter that moves: a sine around its value, a steady run each second, or values at parts of the scene (0 to 1). */
export type Motion = {
    swing: number;
    hz: number;
    phase?: number;
} | {
    run: number;
} | {
    keys: ReadonlyArray<readonly [at: number, value: number]>;
};
export type Motions = Record<string, Motion>;
/** The part of the drawing that the frame shows. */
export interface View {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
}
export interface EmitterOptions {
    move?: Motions;
    /** Thrown out in waves, as by a blast, instead of in a steady stream. */
    burst?: boolean;
    /** Each particle wanders round its path: how far, and how many times a second. */
    sway?: readonly [amplitude: number, hz: number];
    /** Drops the particles that have faded below this, from 0 (none) to 1. */
    young?: number;
    /** The art generator's other modifiers, in the order the particles pass them. */
    through?: ReadonlyArray<readonly [modifier: 'turbulence' | 'collide' | 'tween' | 'select' | 'kill', params: Params]>;
}
export interface LayerOptions {
    name: string;
    blend?: Blend;
    opacity?: number;
    /** A pass over the whole frame for every layer that has one: to soften a group, blur it once with `finish`. */
    blur?: number;
    move?: Motions;
}
export interface PlaceOptions {
    /** How far the film's camera carries it: 0 stands still, 1 moves with the picture, more is closer. */
    depth?: number;
    rotation?: number;
    move?: Motions;
    /** Turned upside down below this height, and squeezed to this share of its own: a reflection. */
    mirror?: {
        at: number;
        share: number;
    };
}
export interface FinishOptions {
    blur?: number;
    brightness?: number;
    contrast?: number;
    saturation?: number;
    vignette?: number;
}
export interface EffectStage {
    readonly frame: EffectFrame;
    readonly view: View;
    /** Any node that draws something. Places and lengths are the drawing's; colours, angles and seconds go through as they are. */
    source(type: string, params: Params, options?: {
        move?: Motions;
        text?: string;
    }): string;
    /** A stream of round particles, with the modifiers it passes through. */
    emitter(params: Params, options?: EmitterOptions): string;
    /** An open or closed line. */
    path(points: readonly Point[], params: Params, move?: Motions): string;
    layer(source: string, options: LayerOptions): string;
    /** A still drawing written as SVG in the drawing's units, as a layer. Its offsets are from where it was drawn. */
    picture(svg: string, options: LayerOptions): string;
    /** Layers from the lowest up, as one group. */
    stack(layers: readonly string[]): string;
    place(group: string, options?: PlaceOptions): string;
    /** Colour, softness and shade for a group as a whole. The group then lies on what is below as it is, whatever its blend. */
    finish(group: string, options: FinishOptions): string;
    /** Lays a group over everything so far. */
    over(group: string, options?: {
        blend?: Blend;
        opacity?: number;
        move?: Motions;
    }): void;
    /** Colours, softens or shades everything so far, so the scene's first group has to hide what the film had before. */
    finishAll(options: FinishOptions): void;
    /**
     * A stage whose groups are pulled wider or taller when they are placed, so that round particles become flames or
     * flat banks of haze. Places are still where things land; speeds and sizes are those before the pull.
     */
    pulled(across: number, down: number): EffectStage;
    /** True where something `reach` wide around `x` can be seen. */
    sees(x: number, reach?: number): boolean;
}
/** A point of the drawing and where it stands in a frame of any shape, as shares of its width and height. */
export interface Focus {
    x: number;
    y: number;
    across: number;
    down: number;
}
export declare function openStage(frame: EffectFrame, focus?: Focus): {
    stage: EffectStage;
    close(): DrawnScene;
};
export {};
