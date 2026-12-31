/**
 * The image channel.
 *
 * Components (Bitmap, Vector, Text, Particle, Mesh, Rig/Character, Generator) supply visual ops;
 * Compositor nodes (`layer`, `blend`, `transform`, `camera`, `mask`, `matte`, `grade`) combine, frame, mask
 * and grade them into a derived `FramePlan`. Any numeric parameter on any node can be driven by an
 * Animation node through a `value:<param>` wire.
 */
import { type Bend, type FrameLayer, type FrameOp, type FramePlan, type ImageStyle, type Rgba } from '@lakaran/compositor';
import { warpHandles } from '@lakaran/mesh';
import { type PosedBone } from '@lakaran/rig';
import { type GraphNode, type NodeDef } from '@lakaran/graph';
export type ImageNodeType = 'layer' | 'output';
export declare const IMAGE_OUTPUT_TYPE: ImageNodeType;
export declare const BLEND_CHOICES: readonly {
    value: number;
    label: string;
}[];
export declare const IMAGE_NODE_DEFS: Record<ImageNodeType, NodeDef<ImageNodeType, 'image'>>;
/**
 * The picture style of a generator or picture node (`fit`, `focusX/Y`, `shape`, `radius`, `tint`,
 * `tintAmount`).
 * Only a field that differs from its default is set, so a node with none of them draws as before.
 */
export declare function imageStyleOf(node: GraphNode): ImageStyle;
export interface ImageGraph {
    nodes: GraphNode[];
    edges: {
        from: string;
        to: string;
        slot?: string;
    }[];
}
export interface ImageOptions {
    width: number;
    height: number;
    background?: Rgba;
    time?: number;
    /** When false, greyscale `blocking` proxy layers are stripped from the plan (final render mode). */
    includeProxy?: boolean;
}
/** Every component family a layer may plug in, in one place. Modifiers resolve their own input. */
export declare function sourceOps(source: GraphNode, time: number, resolve?: (from: GraphNode, slot: string) => GraphNode | undefined, bind?: (node: GraphNode, t: number) => GraphNode, bones?: (skin: GraphNode, t: number) => PosedBone[]): FrameOp[] | null;
/** What a node draws at a time, before any layer takes it. */
export declare const opsAt: (graph: ImageGraph, node: GraphNode, time: number) => FrameOp[] | null;
/** Where the nine handles of a `warp` are at a time, in the pixels of what it bends. */
export declare function warpAt(graph: ImageGraph, rawNode: GraphNode, time: number): ReturnType<typeof warpHandles>;
/** How a node bends what comes into it at a time, for one that bends: a skin on its bones, or a warp. */
export declare function bendAt(graph: ImageGraph, rawNode: GraphNode, time: number): Bend | null;
/** A layer node wired into the stream, resolved to a plan layer. */
export declare function layerOf(graph: ImageGraph, rawNode: GraphNode, time?: number): FrameLayer | null;
/** A layer node wired into the stream, resolved to one or more plan layers. */
export declare function layersOf(graph: ImageGraph, rawNode: GraphNode, time?: number): FrameLayer[];
/** Every layer node reachable from the output, bottom first (including through compositor nodes). */
export declare function streamLayers(graph: ImageGraph): GraphNode[];
/** Evaluates the channel into the plan the renderer consumes. */
export declare function evaluateImage(wired: ImageGraph, options: ImageOptions): FramePlan;
/** A blank image graph: nothing but the sink, ready for the first layer. */
export declare function emptyImageGraph(): ImageGraph;
/** A layer node with every default filled in. */
export declare function createLayerNode(id: string, name?: string, x?: number, y?: number): GraphNode;
