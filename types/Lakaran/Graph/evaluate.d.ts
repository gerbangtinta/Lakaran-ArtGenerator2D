/**
 * The evaluation contract a domain implements.
 *
 * A domain supplies its `NodeDef` table, resolves a node's output value, and pulls from a sink. The
 * master graph owns traversal, memoisation keys and the cycle guard; the domain owns what a value is
 * and how a definition produces one.
 *
 * The signature is deliberately small: the CAD graph and the art graph differ in their value types,
 * their parameter shapes and their refs, and nothing else here needs to know about either.
 */
import type { GraphEdge, IdGraph } from './types';
export interface EvaluationContext<V> {
    /** Resolves the value produced by one node, memoised by the caller. */
    valueOf(nodeId: string, node: V): unknown;
}
/**
 * A node's memo key: its own fields plus the identity of everything upstream of it. When the key is
 * unchanged, the node's output is reused instead of recomputed.
 *
 * Domains build the key from their own data; this helper gives the upstream half, so two domains
 * cannot disagree about what "upstream changed" means.
 */
export declare function upstreamKey<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string): string;
/** True when `nodeId` can reach `target` by following wires forward — the cycle guard's question. */
export declare function reaches(graph: IdGraph<{
    id: string;
}>, from: string, target: string): boolean;
/** The first upstream node of a node, or undefined — the common single-input shape. */
export declare function previous<N extends {
    id: string;
}>(graph: IdGraph<N>, nodeId: string): N | undefined;
/** A stable key for a set of edges, so a layout or plan can tell when only the wiring moved. */
export declare function edgesKey(edges: readonly GraphEdge[]): string;
