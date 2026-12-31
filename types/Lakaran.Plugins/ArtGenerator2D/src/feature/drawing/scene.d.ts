/** Part of a film's graph as something that was drawn gives it: an effect, a machine, or what folds back into one card. */
export type Point = readonly [x: number, y: number];
export interface DrawnNode {
    id: string;
    type: string;
    /** Where it stands in the graph editor, which lays out what has no place yet. */
    x: 0;
    y: 0;
    params: Record<string, number>;
    text?: string;
}
export interface DrawnEdge {
    from: string;
    to: string;
    slot?: string;
}
/** A still drawing a node shows, by the node's id. */
export interface DrawnPicture {
    id: string;
    svg: string;
    width: number;
    height: number;
}
/** A finished drawing, and the node that heads the film's picture after it. */
export interface DrawnScene {
    nodes: DrawnNode[];
    edges: DrawnEdge[];
    tip: string;
    pictures: DrawnPicture[];
}
