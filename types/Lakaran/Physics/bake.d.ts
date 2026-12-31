/**
 * Bake-once, read-by-time physics caching & serialization (P9).
 *
 * Physics is sequential; scrubbing asks for arbitrary timestamps. `bakePhysicsWorld` simulates once
 * in fixed steps, keys the bake by a content hash of every input (`physicsInputHash`), re-bakes only
 * when an input changes, and `sampleBakedPhysics` reads/interpolates any frame in O(1).
 */
import { type PhysicsBodyState, type PhysicsSolverBackend, type PhysicsStepSnapshot, type PhysicsWorldSpec } from './world';
export interface PhysicsBake {
    version: 1;
    hash: string;
    backend: string;
    fps: number;
    duration: number;
    frames: PhysicsStepSnapshot[];
}
export interface BakePhysicsOptions {
    fps?: number;
    duration?: number;
    backend?: PhysicsSolverBackend;
    cache?: PhysicsBakeCache;
}
/** Deterministic FNV-1a hash of the complete physics input spec so bakes invalidate on any edit. */
export declare function physicsInputHash(spec: PhysicsWorldSpec, duration: number, fps: number, backendName?: string): string;
/** Bounded LRU bake cache so repeated scrubs cost zero simulation steps. */
export declare class PhysicsBakeCache {
    private readonly store;
    private readonly cap;
    private hitsCount;
    private missesCount;
    constructor(maxEntries?: number);
    get size(): number;
    get hits(): number;
    get misses(): number;
    get(hash: string): PhysicsBake | undefined;
    set(bake: PhysicsBake): void;
    clear(): void;
}
/**
 * Bakes a physics world deterministically across `[0, duration]` at fixed steps and stores one
 * checkpoint per output frame. Re-uses a cached bake automatically when `physicsInputHash` matches.
 */
export declare function bakePhysicsWorld(spec: PhysicsWorldSpec, options?: BakePhysicsOptions): PhysicsBake;
/** Reads and interpolates a baked physics simulation at any arbitrary timestamp in O(1). */
export declare function sampleBakedPhysics(bake: PhysicsBake, time: number): Record<string, PhysicsBodyState>;
export declare function serializePhysicsBake(bake: PhysicsBake): string;
export declare function deserializePhysicsBake(raw: string | undefined): PhysicsBake | null;
