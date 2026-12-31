/**
 * Deterministic 2D rigid-body, collision & joint physics kernel (P9).
 *
 * A frame is requested by arbitrary time (scrubbing), while physics runs strictly forward step by
 * step. This module defines the pure world specification, a zero-dependency deterministic fixed-step
 * solver (same input → identical output on the same machine across 200+ bodies for 10 s), rope/sash/
 * plume chain builders anchored to `rig-bone`, and smooth ragdoll-to-pose return blending.
 *
 * When `@dimforge/rapier2d-compat` (Apache-2.0, deterministic build) is loaded in the simulation
 * worker, `createRapierAdapter` plugs straight into `PhysicsSolverBackend` behind the exact same API.
 */
export type PhysicsBodyKind = 'dynamic' | 'kinematic' | 'fixed';
export type PhysicsColliderShape = 'circle' | 'box' | 'capsule';
export type PhysicsJointKind = 'revolute' | 'rope' | 'spring';
export interface PhysicsBodySpec {
    id: string;
    kind: PhysicsBodyKind;
    shape: PhysicsColliderShape;
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
    /** Angle in degrees. */
    angle: number;
    vx?: number;
    vy?: number;
    mass: number;
    restitution: number;
    friction: number;
    linearDamping: number;
    angularDamping: number;
    /** Optional `rig-bone` id this body follows or drives. */
    boneId?: string;
    /** 0 = follows keyed pose strictly, 1 = full limp physics, 0..1 = spring return to keyed pose. */
    ragdoll?: number;
}
export interface PhysicsJointSpec {
    id: string;
    kind: PhysicsJointKind;
    bodyA: string;
    bodyB: string;
    anchorA: {
        x: number;
        y: number;
    };
    anchorB: {
        x: number;
        y: number;
    };
    length: number;
    stiffness: number;
    damping: number;
    minAngle?: number;
    maxAngle?: number;
}
export interface KinematicPose {
    x: number;
    y: number;
    angle: number;
}
export interface PhysicsWorldSpec {
    gravityX: number;
    gravityY: number;
    /** Fixed simulation timestep in seconds (default 1/60). */
    dt: number;
    iterations: number;
    bodies: PhysicsBodySpec[];
    joints: PhysicsJointSpec[];
    /** Optional deterministic motion sampler for kinematic bodies and ragdoll pose targets. */
    kinematicAt?: (bodyId: string, time: number) => KinematicPose | null;
    /** Optional fingerprint string when `kinematicAt` is supplied so input hashing detects changes. */
    kinematicKey?: string;
}
export interface PhysicsBodyState {
    id: string;
    x: number;
    y: number;
    angle: number;
    vx: number;
    vy: number;
    shape: PhysicsColliderShape;
    width: number;
    height: number;
    radius: number;
}
export interface PhysicsStepSnapshot {
    step: number;
    time: number;
    bodies: Record<string, PhysicsBodyState>;
}
/**
 * Pluggable deterministic solver backend.
 * Implemented by the built-in pure-TS fixed-step solver and by `createRapierAdapter` for
 * `@dimforge/rapier2d-compat` WASM.
 */
export interface PhysicsSolverBackend {
    readonly name: string;
    simulate(spec: PhysicsWorldSpec, totalSteps: number): PhysicsStepSnapshot[];
}
/** Blends a keyed bone/body pose with a simulated physics pose (`ragdoll`: 0 = pose, 1 = limp). */
export declare function ragdollPoseBlend(keyed: KinematicPose, simulated: KinematicPose, ragdoll: number): KinematicPose;
/**
 * Built-in deterministic fixed-step 2D physics solver (zero external dependencies).
 * Uses strictly ordered body/joint passes with symplectic Euler integration, circle/box impulse
 * collisions, iterative PBD rope/revolute/spring constraints, and ragdoll return springs.
 */
export declare function createDeterministicSolver(): PhysicsSolverBackend;
export interface ChainOnBoneOptions {
    idPrefix: string;
    anchorX: number;
    anchorY: number;
    links: number;
    linkLength: number;
    linkRadius?: number;
    jointKind?: PhysicsJointKind;
    stiffness?: number;
    damping?: number;
    minAngle?: number;
    maxAngle?: number;
    boneId?: string;
}
/**
 * Builds a swinging multi-link chain (sash, plume, rope, hair ribbon) anchored to a kinematic
 * `rig-bone` attachment point so character movement drives secondary motion with zero hand keys.
 */
export declare function buildChainOnBone(options: ChainOnBoneOptions): {
    anchorId: string;
    bodies: PhysicsBodySpec[];
    joints: PhysicsJointSpec[];
};
