/**
 * Procedural inked combat & soft-light VFX node (`slash`, S7).
 *
 * Emits deterministic vector `FrameOp` polygons (no bitmaps or external scripts) for:
 *   0. Inked Slash Arc  — tapered crescent blade trail with ink outline, inner highlight core & sparks.
 *   1. Impact Burst     — jagged inked starburst spikes + core flash + flying shards.
 *   2. Inked Shield     — curved ward barrier with ink rim, inner sheen & orbiting ward fragments.
 *   3. Soft Light Flare — concentric translucent bloom discs + diamond cross-glint rays.
 */
import type { FrameOp } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const SLASH_TYPE: "slash";
export declare const SLASH_KIND_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Inked Slash Arc";
}, {
    readonly value: 1;
    readonly label: "Impact Burst";
}, {
    readonly value: 2;
    readonly label: "Inked Shield";
}, {
    readonly value: 3;
    readonly label: "Soft Light Flare";
}];
export declare const SLASH_NODE_DEF: NodeDef<typeof SLASH_TYPE, 'vector'>;
export declare function evaluateSlash(node: GraphNode): FrameOp[];
