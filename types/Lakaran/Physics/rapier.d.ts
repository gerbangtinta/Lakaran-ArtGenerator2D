/**
 * Official `@dimforge/rapier2d-compat` (Apache-2.0, deterministic WASM build) adapter (P9).
 *
 * Keeps `@lakaran/physics` strictly pure and offline-testable without bundling the 12 MB WASM binary
 * into the default bundle, while allowing the simulation worker or CLI host to load the deterministic
 * `@dimforge/rapier2d-compat` 0.21.0 module dynamically and pass it straight into `createRapierAdapter`.
 */
import type { PhysicsSolverBackend } from './world';
/** Minimal structural surface of `@dimforge/rapier2d-compat` 0.21.0 needed by the adapter. */
export interface RapierBodyLike {
    translation(): {
        x: number;
        y: number;
    };
    rotation(): number;
    linvel(): {
        x: number;
        y: number;
    };
    setNextKinematicTranslation?(t: {
        x: number;
        y: number;
    }): void;
    setNextKinematicRotation?(angleRad: number): void;
    setLinvel?(v: {
        x: number;
        y: number;
    }, wake: boolean): void;
}
export interface RapierBodyDescLike {
    setTranslation(x: number, y: number): RapierBodyDescLike;
    setRotation?(angleRad: number): RapierBodyDescLike;
    setLinearDamping?(d: number): RapierBodyDescLike;
    setAngularDamping?(d: number): RapierBodyDescLike;
}
export interface RapierColliderDescLike {
    setRestitution?(r: number): RapierColliderDescLike;
    setFriction?(f: number): RapierColliderDescLike;
    setMass?(m: number): RapierColliderDescLike;
}
export interface RapierWorldLike {
    integrationParameters?: {
        dt: number;
    };
    createRigidBody(desc: RapierBodyDescLike): RapierBodyLike;
    createCollider(desc: RapierColliderDescLike, body: RapierBodyLike): unknown;
    createImpulseJoint?(jointData: unknown, bodyA: RapierBodyLike, bodyB: RapierBodyLike, wake: boolean): unknown;
    step(): void;
    free?(): void;
}
export interface Rapier2dCompatLike {
    World: new (gravity: {
        x: number;
        y: number;
    }) => RapierWorldLike;
    RigidBodyDesc: {
        dynamic(): RapierBodyDescLike;
        fixed(): RapierBodyDescLike;
        kinematicPositionBased(): RapierBodyDescLike;
    };
    ColliderDesc: {
        ball(radius: number): RapierColliderDescLike;
        cuboid(hx: number, hy: number): RapierColliderDescLike;
        capsule?(halfHeight: number, radius: number): RapierColliderDescLike;
    };
    JointData?: {
        revolute?(anchor1: {
            x: number;
            y: number;
        }, anchor2: {
            x: number;
            y: number;
        }): unknown;
        rope?(length: number, anchor1: {
            x: number;
            y: number;
        }, anchor2: {
            x: number;
            y: number;
        }): unknown;
        spring?(restLength: number, stiffness: number, damping: number, anchor1: {
            x: number;
            y: number;
        }, anchor2: {
            x: number;
            y: number;
        }): unknown;
    };
}
/**
 * Wraps an initialised `@dimforge/rapier2d-compat` instance into a `PhysicsSolverBackend` so
 * `bakePhysicsWorld` runs on Rapier WASM in deterministic fixed-step order.
 */
export declare function createRapierAdapter(RAPIER: Rapier2dCompatLike): PhysicsSolverBackend;
/**
 * Lazily loads and initialises the embedded `@dimforge/rapier2d-compat` 0.21.0 deterministic WASM
 * physics engine on demand, returning a ready `PhysicsSolverBackend`. Uses dynamic `import()` so
 * Vite splits the ~1.28 MB gzipped WASM chunk out of the initial page load until physics runs.
 */
export declare function loadRapier2d(): Promise<PhysicsSolverBackend>;
