/**
 * The art generator's own particle presets, each as a scene of its own: the preset's numbers as its menu has them, on
 * a dark ground in the preset's tone, with a soft light behind the particles.
 */
import type { EffectStage } from './stage';
export interface ParticlePreset {
    id: string;
    label: string;
    /** The preset as the art generator's menu has it, made for a picture 960 wide. */
    params: Readonly<{
        color: number;
        gravity: number;
        speed: number;
        spread: number;
        size: number;
        sizeEnd: number;
        lifetime: number;
        angle?: number;
        drag?: number;
        count?: number;
    }>;
    /** Where it starts, as shares of the frame: one point, or this many spots spread over an area. The middle when left out. */
    from?: readonly [across: number, down: number];
    to?: readonly [across: number, down: number];
    spots?: number;
    /** Big particles that would add up to plain white: fewer of them, seen through, one over the other. */
    haze?: number;
}
export declare const PARTICLE_PRESETS: readonly ParticlePreset[];
export declare const presetGround: (preset: ParticlePreset) => number;
export declare function drawParticles(stage: EffectStage, preset: ParticlePreset): void;
