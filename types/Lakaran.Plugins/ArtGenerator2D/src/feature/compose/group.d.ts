/**
 * Groups: many nodes shown as one card.
 *
 * A `group` node draws nothing. The nodes that carry its id in `refs.group` are its own, and the canvas shows them as one
 * card with the few settings that matter. A shot of a film folds the same way, into its `scene` card, by `refs.scene`.
 * Folding is only how a graph is shown: what is drawn is the graph as it is.
 */
import { type GraphEdge, type GraphNode, type NodeDef, type NodeParamDef } from '@lakaran/graph';
import type { ImageGraph } from '@lakaran/image';
import type { Store } from './store';
export declare const membersOf: (graph: ImageGraph, group: string) => GraphNode[];
/** The places a node belongs to, to be passed on to one that joins it. */
export declare function placeOf(node: GraphNode): Pick<GraphNode, 'refs'>;
export interface GroupSetting {
    node: GraphNode;
    def: NodeParamDef;
    label: string;
}
export declare function groupSettings(graph: ImageGraph, group: string): GroupSetting[];
export interface FoldedGraph {
    /** What is on the canvas: the nodes outside, and one for each folded card. */
    graph: ImageGraph;
    defs: Record<string, NodeDef>;
    /** The card a node is seen on. */
    cardOf: (id: string) => string;
    /** The cards that open and close. */
    folds: ReadonlyMap<string, {
        open: boolean;
        count: number;
    }>;
    /** The node and socket a wire from a card really starts at. */
    outletOf: (card: string) => string;
    /** The node and socket behind a socket of a card, or null when several share it. */
    socketAt: (card: string, slot: string) => {
        id: string;
        slot: string;
    } | null;
    /** The wires that one wire on the canvas stands for. */
    wiresOf: (from: string, to: string, slot: string) => readonly GraphEdge[];
}
/** The graph as the canvas shows it when all is folded but what is `open`. */
export declare function foldGraph(graph: ImageGraph, open: ReadonlySet<string>): FoldedGraph;
/** The cards of a folded graph side by side. An open group stands before the first of its nodes. */
export declare function arrangeFolded({ graph, defs, folds }: FoldedGraph): ImageGraph;
/** The nodes of the figure a node belongs to, or null when it is part of none. */
export declare const figureAround: (graph: ImageGraph, id: string) => ReadonlySet<string> | null;
/** Marks nodes as one group. Gives the graph with the group in it. */
export declare function withGroup(graph: ImageGraph, ids: ReadonlySet<string>, id: string, name: string, place?: Pick<GraphNode, 'refs'>): ImageGraph;
/** Folds the figure the selected node belongs to into one card, or every figure when nothing is selected. Gives how many. */
export declare function groupFigures(store: Store): number;
/** Takes the group away and leaves its nodes. */
export declare function ungroup(store: Store, group: string): void;
/** Takes the group and all its nodes away, and joins what lay below it to what comes after. */
export declare function removeGroup(store: Store, group: string): void;
