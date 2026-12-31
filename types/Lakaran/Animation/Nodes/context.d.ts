/**
 * Pure evaluation context for unified time-, input-, event-, and state-driven animation nodes.
 *
 * Offline film rendering passes a plain `time: number` and behaves identically to before.
 * Live games pass an `EvalContext` carrying fixed-step `dt`, action-mapped input snapshots,
 * one-frame event pulses, numeric state variables, optional seeded RNG, and an optional
 * `resolveValue` hook so `@lakaran/game-graph` can plug game-logic nodes into the exact same
 * `value:*` sockets without reversing the package dependency direction.
 */
import type { GraphNode } from '@lakaran/graph';
export interface InputActionState {
    pressed: boolean;
    held: boolean;
    released: boolean;
    value: number;
}
export interface EvalInputSnapshot {
    actions: Readonly<Record<string, InputActionState>>;
    axes: Readonly<Record<string, number>>;
    pointer?: {
        x: number;
        y: number;
        down: boolean;
    };
}
export interface EvalContext {
    time: number;
    dt?: number;
    tick?: number;
    input?: EvalInputSnapshot;
    events?: ReadonlySet<string>;
    eventPayloads?: Readonly<Record<string, number>>;
    state?: Readonly<Record<string, number>>;
    /** Optional seeded RNG returning a float in [0, 1). Never use Math.random(). */
    rng?: () => number;
    /**
     * Optional domain hook allowing `@lakaran/game-graph` (or any host) to evaluate custom
     * value nodes (input-action, event-pulse, state-var, rng-roll, timer) inside `applyValueBindings`.
     */
    resolveValue?: (node: GraphNode, ctx: EvalContext) => number | undefined;
}
export type TimeOrContext = number | EvalContext;
export declare function normalizeEvalContext(timeOrCtx: TimeOrContext): EvalContext;
export declare function isEvalContext(timeOrCtx: TimeOrContext): timeOrCtx is EvalContext;
