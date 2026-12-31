/**
 * Mesh — a layer as a triangulated grid that can be deformed.
 *
 * Triangulation is computed here and rendered as filled triangle paths, so the mesh exists without a
 * renderer-specific mesh API. Displacement is seeded and time-driven: a wobble is the same mesh read at
 * a different `t`, which keeps a scrub and an export identical.
 */
import type { Bend, FrameOp, Point, Rect } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
import { CLOTH_NODE_DEF, CLOTH_PIN_CHOICES, CLOTH_TYPE, clothBend, evaluateCloth } from './cloth';
import { evaluateWarpPins, parseWarpPins, pinsBend, WARP_PINS_NODE_DEF, WARP_PINS_TYPE, type WarpPin } from './pins';
export { CLOTH_NODE_DEF, CLOTH_PIN_CHOICES, CLOTH_TYPE, clothBend, evaluateCloth, evaluateWarpPins, parseWarpPins, pinsBend, WARP_PINS_NODE_DEF, WARP_PINS_TYPE, type WarpPin, };
export type MeshNodeType = 'mesh' | 'warp' | 'warp-pins' | 'cloth';
export declare const WARP_TYPE = "warp";
/** The nine handles of a `warp`, row by row: handle `n` is moved by the numbers `xn` and `yn`. */
export declare const WARP_HANDLES: readonly ["Top left", "Top", "Top right", "Left", "Middle", "Right", "Bottom left", "Bottom", "Bottom right"];
export declare const MESH_NODE_DEFS: Record<MeshNodeType, NodeDef<MeshNodeType, 'mesh'>>;
/** The grid's vertices at `time`, row-major. */
export declare function meshVertices(node: GraphNode, time?: number): Point[];
/** Two triangles per cell, as index triples into the vertex array. */
export declare function meshTriangles(cols: number, rows: number): [number, number, number][];
export declare function evaluateMesh(node: GraphNode, time?: number): FrameOp[];
/** Where the nine handles of a warp are, moved, over what it bends. Null when that has no size. */
export declare function warpHandles(node: GraphNode, input: readonly FrameOp[]): {
    box: Rect;
    handles: Point[];
} | null;
/** The way a warp bends: smooth, and through every handle. */
export declare function warpBend({ box, handles }: {
    box: Rect;
    handles: readonly Point[];
}): Bend;
/** Bends what comes in so that it goes through every handle. */
export declare function evaluateWarp(node: GraphNode, input: FrameOp[]): FrameOp[];
export declare function createMeshNode(id: string, x?: number, y?: number, type?: MeshNodeType): GraphNode;
export declare function isMeshNodeType(type: string): type is MeshNodeType;
