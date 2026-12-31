/**
 * A channel-grouped rank layout for any node graph.
 *
 * Weakly connected components (for example the Image pipeline, the Video track, and the Audio track)
 * are laid out in separate vertical bands so channels never interleave or cross wires. Inside each
 * band, a node's **rank** is one more than the highest rank of anything wired into it (sources are
 * rank 0), and nodes in each column are ordered by the average Y of their upstream inputs to minimize
 * crossings. A back edge that would close a cycle is cut for layout purposes only.
 */
import { type GraphEdge, type GraphNode, type NodeDef } from '@lakaran/graph';
import type { ImageGraph } from '@lakaran/image';
/** A node's card height, matching `@lakaran/ui`'s geometry. */
export declare function nodeCardHeight(node: GraphNode, defs: Record<string, NodeDef>, edges?: readonly GraphEdge[]): number;
/**
 * The rank of every node: longest path from a source (cycles cut at the back edge), then pulled right
 * (ALAP / column-before) so every upstream input sits in the column immediately before its earliest
 * consumer instead of piling up in column 0.
 */
export declare function ranksOf(graph: ImageGraph): Map<string, number>;
export declare function autoLayout(graph: ImageGraph, defs?: Record<string, NodeDef>): ImageGraph;
