/**
 * Whole scenes made of the art generator's own nodes, by name: a forest fire, the sea from below, a nebula, and each
 * particle preset. A host asks for one with `lakaran:effect` and lays the nodes that come back into its graph.
 * What people call them in a script is the host's to know.
 */
import type { GraphNode } from '@lakaran/graph';
import type { Card } from '../cards';
import type { DrawnScene } from '../drawing';
import { type EffectStage, type Focus } from './stage';
import type { EffectFrame } from './types';
export interface Effect {
    id: string;
    /** Its name in a menu. */
    label: string;
    /** What a title stands on, in the scene's own tone, and whether words on it have to be light. */
    ground: number;
    dark: boolean;
    /** One stream of particles rather than a whole scene: for when it is asked for, too plain to open a film. */
    simple?: boolean;
    /** The point of the drawing that keeps its place when the frame has another shape; the middle when left out. */
    focus?: Focus;
    /** Draws the scene from its lowest group up. The first one covers the whole frame. */
    draw(stage: EffectStage): void;
}
export declare const EFFECTS: readonly Effect[];
export declare const effectNamed: (id: string) => Effect | undefined;
export declare function drawEffect({ focus, draw }: Effect, frame: EffectFrame): DrawnScene;
/** An effect as a host gets it: the scene, and what its own title has to stand on. */
export interface EffectReply {
    scene: DrawnScene;
    /** The same scene as one node, with what lies under it still to be wired in. It needs no pictures. */
    card: GraphNode;
    ground: number;
    dark: boolean;
}
/** Draws an effect a host asked for by name. */
export declare function effectFor(id: string, frame: EffectFrame): EffectReply;
export declare const EFFECT_CARD: Card;
export { EFFECT_NODE_DEFS, EFFECT_TYPE } from './Nodes';
export type { EffectFrame } from './types';
