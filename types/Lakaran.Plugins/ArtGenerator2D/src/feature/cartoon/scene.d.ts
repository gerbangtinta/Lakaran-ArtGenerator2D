/** A shot as the art generator's own graph: flat drawings in layers, moved by its nodes, from the places to the camera and the light. */
import type { DrawnEdge, DrawnNode } from '../drawing';
import type { Cartoon, CartoonSprite } from './types';
export interface CartoonShotFrame {
    /** Every node's id ends with it, so that many shots can share one graph. */
    id: string;
    /** How long the shot is on; its clock starts at 0. */
    seconds: number;
    /** Seconds it comes out of the dark at its start and goes into it at its end; 0 for a plain cut. */
    fadeIn?: number;
    fadeOut?: number;
}
export interface CartoonShotScene {
    nodes: DrawnNode[];
    edges: DrawnEdge[];
    /** The node that heads the picture. */
    tip: string;
    /** The pictures its nodes show, as data URLs by asset id. */
    assets: Record<string, string>;
}
/** Turns the drawings of one piece, each `w` by `h`, into pictures. Null when nothing is on them. */
export type Cutter = (svgs: readonly string[], w: number, h: number) => Promise<CartoonSprite | null>;
/** One shot of a cartoon as its part of a film's graph. Throws while a drawing of it is missing. */
export declare function cartoonShot(cartoon: Cartoon, index: number, frame: CartoonShotFrame, cut: Cutter): Promise<CartoonShotScene>;
