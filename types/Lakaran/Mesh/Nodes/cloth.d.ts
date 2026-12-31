/**
 * Procedural `cloth` mesh node (S7).
 *
 * Animates a pinned cloth, shawl, cape, banner, or hair layer deterministically at any `time`
 * with zero per-frame history: every vertex offset is an analytic travelling wind wave plus
 * seeded gust harmonics and gravity sag, anchored smoothly to zero along the chosen pinned edge.
 *
 * Works both as a stream modifier (`picture -> cloth -> layer`, producing a bent `ImageMesh`)
 * and standalone (producing a triangulated waving cloth mesh when no picture is wired to `in`).
 */
import type { Bend, FrameOp, Rect } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const CLOTH_TYPE: "cloth";
export declare const CLOTH_PIN_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Top edge";
}, {
    readonly value: 1;
    readonly label: "Left edge";
}, {
    readonly value: 2;
    readonly label: "Right edge";
}, {
    readonly value: 3;
    readonly label: "Bottom edge";
}];
export declare const CLOTH_NODE_DEF: NodeDef<typeof CLOTH_TYPE, 'mesh'>;
/** Deterministic cloth displacement field over `box` at `time`, pinned cleanly to zero on `pinEdge`. */
export declare function clothBend(node: GraphNode, box: Rect, time?: number): Bend;
/** Evaluates a `cloth` node either over upstream ops (`picture`, `shape`, etc.) or as a standalone mesh. */
export declare function evaluateCloth(node: GraphNode, input: readonly FrameOp[] | null, time?: number): FrameOp[];
