import type { GraphEdge, IdGraph } from './types';
export declare function newNodeId(): string;
/**
 * Raises the id counter past every id already in `graph`. Without this, a graph loaded from a file
 * would hand a new step an id that already belongs to another step, and selection, deletion and
 * evaluation would all act on the wrong node.
 */
export declare function reserveNodeIds(graph: {
    nodes: readonly {
        id: string;
    }[];
}): void;
/** The steps wired into `nodeId`, in connection order (more than one only where the domain allows). */
export declare function upstreamsOf<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string): N[];
/**
 * The same graph with its nodes and wires looked up once, for an evaluation that asks for them many times.
 * Good for one evaluation only: a graph that is edited afterwards needs a new one.
 */
export declare function lookedUp<N extends {
    id: string;
}>(graph: IdGraph<N>): IdGraph<N>;
/** Every wire into `nodeId`, in connection order. */
export declare function wiresInto<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string): readonly GraphEdge[];
/** The step named `nodeId`. */
export declare function nodeById<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string): N | undefined;
/** The step wired into one input of `nodeId`: its stream input, or the socket named `slot`. */
export declare function upstreamOf<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string, slot?: string): N | undefined;
/** The step wired after `nodeId`, if any. A stream has a single input, so there is at most one. */
export declare function downstreamOf<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string): N | undefined;
/** Every step reachable downstream of `nodeId` (never includes the step itself). */
export declare function descendantsOf<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string): Set<string>;
/** Builds a `from → to` edge, refusing to wire a step to itself. */
export declare function connect(from: string, to: string, slot?: string): GraphEdge | null;
