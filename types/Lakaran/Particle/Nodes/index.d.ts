/**
 * The points domain.
 *
 * An emitter is evaluated **at a time**, not stepped from zero: each particle's age is a function of
 * `t`, its seed and its index, so a scrub to 3.2 s costs the same as a scrub to 0.1 s and always shows
 * the same field. Supports emitter shapes (point, line, rect, ring, grid, spiral, vector shape, image
 * or procedural pattern mask), custom primitives/sprites, multi-colour over lifetime, forces (wind,
 * vortex, attractor, lightning), and exact seamless looping (`loopDuration`).
 */
import type { FrameOp, ParticlePointOp } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
import { EMITTER_SHAPE_CHOICES, hash32, PARTICLE_SHAPE_CHOICES, PARTICLE_SHAPES } from './shapes';
import { PARTICLE_TEXTURE_IDS, SOFT_PARTICLE_TEXTURES, generateSoftParticleTexture, type ParticleTextureId, type SoftParticleTexture } from './textures';
export { EMITTER_SHAPE_CHOICES, PARTICLE_SHAPE_CHOICES, PARTICLE_SHAPES, PARTICLE_TEXTURE_IDS, SOFT_PARTICLE_TEXTURES, generateSoftParticleTexture, hash32, type ParticleTextureId, type SoftParticleTexture, };
export type ParticleNodeType = 'emitter' | 'burst' | 'turbulence' | 'wind' | 'vortex' | 'attractor' | 'collide' | 'trail' | 'tween' | 'select' | 'kill' | 'lightning' | 'follow-path';
/** The defaults here are the ones `evaluateParticleNode` falls back on, so a node without a value draws the same. */
export declare const PARTICLE_NODE_DEFS: Record<ParticleNodeType, NodeDef<ParticleNodeType, 'particle'>>;
export type ParticlePoint = ParticlePointOp;
/** Resolves an input socket: `in` for modifiers (optionally at `atTime` for trails), `shape`/`mask` for emitters, `bodies` for physics collision. */
export type ParticleInput = (slot: string, atTime?: number) => FrameOp[] | null;
/** Every particle's state at `time`, derived from the seed and the index alone. */
export declare function sampleEmitter(node: GraphNode, time: number, input?: ParticleInput): ParticlePoint[];
export declare function evaluateParticles(node: GraphNode, time?: number, input?: ParticleInput): FrameOp[];
export declare function createParticleNode(type: ParticleNodeType, id: string, x?: number, y?: number): GraphNode;
export declare function isParticleNodeType(type: string): type is ParticleNodeType;
/**
 * Evaluates any particle node. Emitters and lightning create ops; modifiers transform the points
 * arriving on `in`, so a chain is `emitter → wind → vortex → collide → layer.source`.
 */
export declare function evaluateParticleNode(node: GraphNode, time: number, input?: ParticleInput): FrameOp[];
/** Applies every parameter a preset overrides, without mutating the definition. */
export declare function tuneParticle(node: GraphNode, params: Record<string, number>): GraphNode;
export interface ParticleCheckpoint {
    frame: number;
    time: number;
    points: ParticlePoint[];
}
/**
 * Bakes a simulation timeline into evenly spaced checkpoints. Scrubbing reads the nearest one; export
 * steps forward and encodes, so neither has to replay from zero. Pure, so a bake is reproducible.
 */
export declare function bakeEmitter(node: GraphNode, options?: {
    fps?: number;
    duration?: number;
}): ParticleCheckpoint[];
