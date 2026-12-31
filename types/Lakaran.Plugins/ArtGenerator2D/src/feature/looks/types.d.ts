import type { NodeParamDef } from '@lakaran/graph';
import type { Colour } from './pixels';
export type LookType = 'look-vector' | 'look-painterly' | 'look-oil' | 'look-metal' | 'look-sketch' | 'look-outline' | 'look-papercut' | 'look-godrays' | 'look-tone' | 'look-pixel' | 'look-stage';
/** What a look is given beside the picture: its node's numbers, and how many pixels one unit of a brush is here. */
export interface Hand {
    /** A number of the node, or the one its definition starts with. */
    of(param: string): number;
    /** Brushes and lines are measured on a picture 1,440 pixels wide; a larger one gets a larger brush. */
    unit: number;
}
/** One look: a node that takes a picture and gives a picture, so any one can follow any other. */
export interface Look {
    type: LookType;
    title: string;
    description: string;
    params: NodeParamDef[];
    /** Paints; it may write into the planes it is given. */
    paint(colour: Colour, hand: Hand): Colour;
}
export declare const SEED: NodeParamDef;
