/**
 * Cards: one node that stands for many. The graph a person sees and a file keeps holds the card; the film is drawn from
 * the nodes the card opens into. They are the same nodes the card's own drawing gives, so both ways look the same.
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
import type { ImageGraph } from '@lakaran/image';
import type { DrawnScene } from '../drawing';
export { CLOCK_PARAMS, clockOf, COLOR_PARAMS, colorsOf, numbersOf } from './params';
/** A kind of card: its node, and how one is opened. `under` is what heads the picture that is wired into it. */
export interface Card {
    def: NodeDef;
    open(node: GraphNode, under: string | undefined): DrawnScene;
}
export interface Unfolded {
    graph: ImageGraph;
    /** The still drawings its cards show, as SVG, by asset id. */
    pictures: ReadonlyMap<string, string>;
}
/** Puts in the place of every card what it stands for. A graph without cards is its own. */
export declare function unfold(graph: ImageGraph, kinds: ReadonlyMap<string, Card>): Unfolded;
