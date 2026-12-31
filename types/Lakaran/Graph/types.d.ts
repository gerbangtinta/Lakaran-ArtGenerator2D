/**
 * The master node model — the primitive every procedural domain builds on.
 *
 * A graph is plain data: nodes with typed parameters, edges with a socket, and a sink. Nothing here
 * knows what a rectangle, a particle or a pixel is; the owning domain supplies its vocabulary and its
 * evaluation. That is what lets CAD, art and a later game graph share one editor, one save format and
 * one reviewer.
 *
 * Determinism and evaluation live in the domain: a definition declares how a node produces a value,
 * and the domain decides what a value is.
 */
/** Parameters are domain data. CAD uses numbers; art also uses strings, colours and seeds. */
export type GraphParams = Record<string, unknown>;
export interface GraphNode<P extends GraphParams = Record<string, number>, T extends string = string> {
    id: string;
    type: T;
    x: number;
    y: number;
    params: P;
    /** Text content for annotation steps (kept out of `params`). */
    text?: string;
    /** Reference picks, keyed by the field declared in `NodeDef.refs`. */
    refs?: Record<string, string>;
    /** Numeric inputs driven by a value step instead of a typed number: param id → value-node id. */
    values?: Record<string, string>;
    /** Non-destructive removals (trim's hidden edges), keyed by the domain's own stream key. */
    hidden?: string[];
    /** Manual picks taken from the drawing rather than the incoming stream. */
    picks?: string[];
}
/**
 * `from` produces, `to` consumes. `slot` names which input the wire feeds: absent is the step's own
 * stream input, `'a'` / `'b'` are declared sockets.
 */
export interface GraphEdge {
    from: string;
    to: string;
    slot?: string;
}
export interface NodeGraph<N extends GraphNode<GraphParams, string> = GraphNode<GraphParams, string>> {
    nodes: N[];
    edges: GraphEdge[];
}
export interface NodeParamChoice {
    value: number;
    label: string;
}
export interface NodeParamDef {
    id: string;
    label: string;
    value: number;
    /** Display unit: `mm` and `deg` in CAD, `px`, `s`, `%` or plain `num` in art. */
    unit: string;
    min?: number;
    step?: number;
    /** Renders a dropdown instead of a numeric field. */
    choices?: readonly NodeParamChoice[];
    /** Only shown and applied when the node's `mode` param equals one of these values. */
    modes?: number[];
}
/** A free-text field on a step. */
export interface NodeTextField {
    id: string;
    label: string;
    value: string;
}
/** A pickable point, edge or object of another step's output. */
export interface NodeRefDef<K extends string = string> {
    id: string;
    label: string;
    /** Restricts what the picker offers. Omitted means the domain's default set. */
    kinds?: K[];
    /** Only shown and applied when the node's `mode` param equals one of these values. */
    modes?: number[];
}
export interface NodeInputDef {
    slot: string;
    label: string;
}
export interface NodeDef<T extends string = string, C extends string = string, K extends string = string> {
    type: T;
    title: string;
    description: string;
    /** True when the node consumes an upstream stream. */
    consumes: boolean;
    /** True for value steps: they produce a number, never a drawable. */
    value?: boolean;
    params: NodeParamDef[];
    text?: NodeTextField;
    refs?: NodeRefDef<K>[];
    listsEdges?: boolean;
    listsPicks?: boolean;
    listsExcludes?: boolean;
    /** Kept for older graphs but no longer offered in the palette. */
    hidden?: boolean;
    inputs?: NodeInputDef[];
    /** Palette grouping, owned by the domain. */
    category: C;
}
/** A graph whose nodes carry an id — enough for traversal without knowing the domain. */
export interface IdGraph<N extends {
    id: string;
}> {
    nodes: N[];
    edges: GraphEdge[];
    /** Set by `lookedUp` for one evaluation: nodes by id, and the wires into each node in connection order. */
    lookup?: {
        nodes: ReadonlyMap<string, N>;
        into: ReadonlyMap<string, readonly GraphEdge[]>;
    };
}
