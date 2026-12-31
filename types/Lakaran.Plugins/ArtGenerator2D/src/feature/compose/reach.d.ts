/**
 * Reaching into the picture from outside: which layer a node ends up on, what lies between a layer and its picture, and
 * the way from a point of the film back to a point of the drawing. Bones, warps and paint all go this way.
 */
import { type Affine, type Bend, type FrameLayer, type Point } from '@lakaran/compositor';
import { type GraphEdge, type GraphNode } from '@lakaran/graph';
import { type ImageGraph } from '@lakaran/image';
import type { ComposeState, Store } from './store';
export declare const nodeOf: (graph: ImageGraph, id: string | undefined) => GraphNode | undefined;
export declare const sourceOf: (graph: ImageGraph, to: string, slot: string) => string | undefined;
export declare const numberOf: (node: GraphNode, param: string) => number;
export declare const tidy: (value: number, digits?: number) => number;
/** The film with every bone as it was laid over the drawing: nothing turned, moved or reached for. */
export declare function atRest(graph: ImageGraph): ImageGraph;
/** The graph the preview shows, at rest while bones are being laid, and the time of the scene that is on. */
export declare function shownAt(state: ComposeState): {
    graph: ImageGraph;
    time: number;
};
/** The layer a node ends up on, by way of the slots that carry a drawing. */
export declare function layerShowing(graph: ImageGraph, id: string): string | null;
/** The nodes between a layer and its picture, the layer's side first. */
export declare function chainOf(graph: ImageGraph, layer: string): GraphNode[];
/** Where the nodes between a node and its layer carry a point: a warp under a skin goes along with the bones. */
export declare function carriedOn(graph: ImageGraph, layer: string, id: string, time: number): Bend;
/** The point that a bend carries to `to`, looked for from a point close to it (Newton's way, with halved steps). */
export declare function backThrough(bend: Bend, to: Point, from: Point): Point;
/** A layer in the plan, also one that is only seen as another's mask. */
export declare function planned(layers: readonly FrameLayer[], id: string): FrameLayer | undefined;
export interface Hold {
    graph: ImageGraph;
    time: number;
    layer: string;
    /** From the drawing's own pixels to the film's. */
    onFilm: Affine;
}
/** The layer the selected node belongs to and where it lies on the film, when something of a kind in `types` is on it. */
export declare function holdOf(state: ComposeState, types: readonly string[]): Hold | null;
/** A node with every number its definition starts with, in the scene of the one it belongs to. */
export declare function fresh(state: ComposeState, type: string, like: GraphNode | undefined, params: Record<string, number>, text?: string): GraphNode;
/** Puts nodes in the film, laid out anew, and selects one of them. */
export declare function added(store: Store, nodes: GraphNode[], edges: GraphEdge[], selected: string, message: string, more?: Partial<ComposeState>): string;
