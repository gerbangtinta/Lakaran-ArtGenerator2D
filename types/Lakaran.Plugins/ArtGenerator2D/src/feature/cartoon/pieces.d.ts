/** A shot as the pieces it is laid from, back to front, each set to where it stands in the frame. Its still and its film are both made of these. */
import type { CartoonShot, Cartoon, Drawing, LayerMove } from './types';
export interface Piece {
    /** Unlike that of any other piece of the shot. */
    id: string;
    name: string;
    of: 'place' | 'figure';
    /** The drawing, or the drawings that are shown in turn, in units of the stage. */
    frames: string[];
    defs: string;
    depth: number;
    eyes: 'open' | 'closed' | null;
    /** What it swings or drifts with: pieces with the same `with` move as one. */
    motion: {
        with: string;
        move: LayerMove;
        amount: number;
        pivot: readonly [x: number, y: number];
    };
    /** Several drawings in turn: over and over, or once. */
    play: 'walk' | 'loop' | 'once' | null;
}
export declare const isWalking: ({ view, x, toX }: CartoonShot) => boolean;
/** The drawings a shot is laid from, or null while one of them is missing. */
export declare function drawingsOf(cartoon: Cartoon, index: number): {
    place: Drawing;
    figure: Drawing | null;
} | null;
/** The pieces of a shot, back to front, or null while a drawing is missing. */
export declare function piecesOf(cartoon: Cartoon, index: number, stage: {
    w: number;
    h: number;
}): Piece[] | null;
/** What stands in the way of a shot, in words for the person; null when it can be filmed. */
export declare function troubleOf(cartoon: Cartoon, index: number): string | null;
