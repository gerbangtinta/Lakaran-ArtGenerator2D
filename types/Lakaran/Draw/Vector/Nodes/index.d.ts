/**
 * Vector generators.
 *
 * A shape is points, not a picture: one node evaluates to plan operations, so the same vocabulary feeds
 * the renderer, an export and (later) a mesh. Colours are numeric hex, sizes are pixels, and every value
 * is a number a wire can drive.
 */
import type { FrameOp, Point } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
import { BLOCKING_NODE_DEF, BLOCKING_ROLE_CHOICES, BLOCKING_SHAPE_CHOICES, BLOCKING_TYPE, evaluateBlocking } from './blocking';
import { SLASH_KIND_CHOICES, SLASH_NODE_DEF, SLASH_TYPE, evaluateSlash } from './slash';
import { ANIMATED_BRUSH_MODE_CHOICES, ANIMATED_BRUSH_NODE_DEF, ANIMATED_BRUSH_PRESET_CHOICES, ANIMATED_BRUSH_TYPE, animateBrushOps, animatedBrushOptionsOf, brushLoopPhase, displaceBrushPoint, evaluateAnimatedBrush, type AnimatedBrushMode, type AnimatedBrushOptions, type AnimatedBrushPreset } from './animated-brush';
import { PROCEDURAL_VECTOR_NODE_DEFS, VECTOR_BEZIER_TYPE, VECTOR_BOOLEAN_TYPE, VECTOR_BOOL_OP_CHOICES, VECTOR_FOLLOW_CHANNEL_CHOICES, VECTOR_FOLLOW_PATH_TYPE, VECTOR_MORPH_TYPE, VECTOR_REPEAT_MODE_CHOICES, VECTOR_REPEAT_TYPE, evaluateFollowPathChannel, evaluateFollowPathLayers, evaluateVectorBezier, evaluateVectorBoolean, evaluateVectorMorph, evaluateVectorRepeat, opsToPolygons, polylineLengths, sampleFollowPath, samplePolylineAt, tessellateBezierText, trimPolyline, type ProceduralVectorNodeType } from './procedural';
export { BLOCKING_NODE_DEF, BLOCKING_ROLE_CHOICES, BLOCKING_SHAPE_CHOICES, BLOCKING_TYPE, SLASH_KIND_CHOICES, SLASH_NODE_DEF, SLASH_TYPE, ANIMATED_BRUSH_MODE_CHOICES, ANIMATED_BRUSH_NODE_DEF, ANIMATED_BRUSH_PRESET_CHOICES, ANIMATED_BRUSH_TYPE, animateBrushOps, animatedBrushOptionsOf, brushLoopPhase, displaceBrushPoint, evaluateAnimatedBrush, type AnimatedBrushMode, type AnimatedBrushOptions, type AnimatedBrushPreset, PROCEDURAL_VECTOR_NODE_DEFS, VECTOR_BEZIER_TYPE, VECTOR_BOOLEAN_TYPE, VECTOR_BOOL_OP_CHOICES, VECTOR_FOLLOW_CHANNEL_CHOICES, VECTOR_FOLLOW_PATH_TYPE, VECTOR_MORPH_TYPE, VECTOR_REPEAT_MODE_CHOICES, VECTOR_REPEAT_TYPE, evaluateBlocking, evaluateSlash, evaluateFollowPathChannel, evaluateFollowPathLayers, evaluateVectorBezier, evaluateVectorBoolean, evaluateVectorMorph, evaluateVectorRepeat, opsToPolygons, polylineLengths, sampleFollowPath, samplePolylineAt, tessellateBezierText, trimPolyline, type ProceduralVectorNodeType, };
export * from './mouth';
export type VectorNodeType = 'shape' | 'path' | 'blocking' | 'slash' | 'mouth' | 'mouth-style' | typeof ANIMATED_BRUSH_TYPE | ProceduralVectorNodeType;
export declare const SHAPE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Rectangle";
}, {
    readonly value: 1;
    readonly label: "Ellipse";
}, {
    readonly value: 2;
    readonly label: "Triangle";
}, {
    readonly value: 3;
    readonly label: "Polygon";
}, {
    readonly value: 4;
    readonly label: "Star";
}];
export declare const PATH_CLOSED_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Open";
}, {
    readonly value: 1;
    readonly label: "Closed";
}];
export declare const VECTOR_NODE_DEFS: Record<VectorNodeType, NodeDef<VectorNodeType, 'vector'>>;
/** Parses `"x,y; x,y; ..."` into finite 2D points. */
export declare function parsePathPoints(raw: string | undefined): Point[];
/** Rotates a point set about the rect's centre. */
export declare function rotatePoints(points: Point[], cx: number, cy: number, degrees: number): Point[];
export declare function evaluateVector(node: GraphNode, time?: number): FrameOp[];
export declare function createVectorNode(type: VectorNodeType, id: string, x?: number, y?: number): GraphNode;
export declare function isVectorNodeType(type: string): type is VectorNodeType;
