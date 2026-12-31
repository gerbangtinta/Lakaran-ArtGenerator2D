/**
 * Procedural vector drawing & node-driven vector animation:
 * - `trimPolyline`: exact arc-length trimming (`trimStart`, `trimEnd`, `trimOffset`) for live line drawing
 * - `vector-bezier`: smooth cubic/quadratic Bezier paths with trim-path support
 * - `vector-boolean`: union / subtract / intersect / xor over any vector shapes via `@lakaran/geometry`
 * - `vector-repeat`: linear & radial procedural vector cloner/array
 * - `vector-morph`: arc-length resampled shape morphing between two vector sources
 * - `vector-follow-path`: moves/orients layers along any vector path OR acts as a `value:*` driver
 */
import { type FrameLayer, type FrameOp, type Point } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export type ProceduralVectorNodeType = 'vector-bezier' | 'vector-boolean' | 'vector-repeat' | 'vector-morph' | 'vector-follow-path';
export declare const VECTOR_BEZIER_TYPE = "vector-bezier";
export declare const VECTOR_BOOLEAN_TYPE = "vector-boolean";
export declare const VECTOR_REPEAT_TYPE = "vector-repeat";
export declare const VECTOR_MORPH_TYPE = "vector-morph";
export declare const VECTOR_FOLLOW_PATH_TYPE = "vector-follow-path";
export declare const VECTOR_BOOL_OP_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Union";
}, {
    readonly value: 1;
    readonly label: "Subtract";
}, {
    readonly value: 2;
    readonly label: "Intersect";
}, {
    readonly value: 3;
    readonly label: "XOR";
}];
export declare const VECTOR_REPEAT_MODE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Linear";
}, {
    readonly value: 1;
    readonly label: "Radial";
}];
export declare const VECTOR_FOLLOW_CHANNEL_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "X (px)";
}, {
    readonly value: 1;
    readonly label: "Y (px)";
}, {
    readonly value: 2;
    readonly label: "Angle (deg)";
}];
export declare const PROCEDURAL_VECTOR_NODE_DEFS: Record<ProceduralVectorNodeType, NodeDef<ProceduralVectorNodeType, 'vector'>>;
/** Computes cumulative arc-length table for a polyline (optionally closed). */
export declare function polylineLengths(points: readonly Point[], closed?: boolean): number[];
/** Samples exact `(x, y, angleDeg)` at normalized arc-length fraction `u` (`0..1`) along a polyline. */
export declare function samplePolylineAt(points: readonly Point[], u: number, closed?: boolean): {
    x: number;
    y: number;
    angleDeg: number;
};
/**
 * Exact arc-length polyline trim (`trimStart`, `trimEnd`, `trimOffset` in `0..1`).
 * Animating `trimEnd` from 0 to 1 draws any path/arrow/bezier progressively.
 */
export declare function trimPolyline(points: readonly Point[], trimStart: number, trimEnd: number, trimOffset?: number, closed?: boolean): Point[];
/** Parses semicolon-separated Bezier tokens: 2 nums = line/start, 4 nums = quadratic, 6 nums = cubic. */
export declare function tessellateBezierText(raw: string | undefined, samplesPerSegment?: number): Point[];
/** Evaluates a `vector-bezier` node into a trimmed/styled `FrameOp[]`. */
export declare function evaluateVectorBezier(node: GraphNode): FrameOp[];
/** Converts any vector `FrameOp` (`rect`, `ellipse`, `path`) into closed polygon rings for boolean/morph ops. */
export declare function opsToPolygons(ops: readonly FrameOp[], ellipseSegments?: number): Point[][];
/** Evaluates `vector-boolean` using `@lakaran/geometry`'s `booleanPolygons`. */
export declare function evaluateVectorBoolean(node: GraphNode, opsA: readonly FrameOp[], opsB: readonly FrameOp[]): FrameOp[];
/** Evaluates `vector-repeat`: linear or radial procedural cloner over any vector `FrameOp[]`. */
export declare function evaluateVectorRepeat(node: GraphNode, sourceOps: readonly FrameOp[]): FrameOp[];
/** Evaluates `vector-morph`: arc-length resampled deterministic morph between vector op A and B. */
export declare function evaluateVectorMorph(node: GraphNode, opsA: readonly FrameOp[], opsB: readonly FrameOp[]): FrameOp[];
/** Samples position & tangent angle for `vector-follow-path` from an upstream vector `FrameOp[]`. */
export declare function sampleFollowPath(node: GraphNode, pathOps: readonly FrameOp[]): {
    x: number;
    y: number;
    angleDeg: number;
};
/** Applies `vector-follow-path` as a stream transform modifier over incoming layers. */
export declare function evaluateFollowPathLayers(node: GraphNode, layers: readonly FrameLayer[], pathOps: readonly FrameOp[]): FrameLayer[];
/** Evaluates `vector-follow-path` as a `value:*` socket driver (`0 = X`, `1 = Y`, `2 = Angle deg`). */
export declare function evaluateFollowPathChannel(node: GraphNode, pathOps: readonly FrameOp[]): number;
