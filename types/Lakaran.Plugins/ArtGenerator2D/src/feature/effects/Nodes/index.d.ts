/** An effect as one node: its text names the effect, and its numbers are the frame it is drawn for. */
import type { GraphNode, NodeDef } from '@lakaran/graph';
import type { EffectFrame } from '../types';
export declare const EFFECT_TYPE = "effect";
export declare const EFFECT_NODE_DEFS: Record<typeof EFFECT_TYPE, NodeDef<typeof EFFECT_TYPE, 'card'>>;
/** The node an effect folds into. The host wires what lies under it. */
export declare const effectCard: (effect: string, { id, width, height, start, seconds, zoom: [zoomFrom, zoomTo], dark, colors }: EffectFrame) => GraphNode;
/** What a card asks for. */
export declare function effectOf(node: GraphNode, under?: string): {
    effect: string;
    frame: EffectFrame;
};
