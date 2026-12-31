/** What the drawings are coloured with: the film's own colours, and the metals and temperatures made from them. */
import type { MachineFrame } from './types';
export interface Paints {
    ground: string;
    ink: string;
    accent: string;
    second: string;
    /** Hot and cold stay red and blue whichever of the film's two colours is the warmer. */
    warm: string;
    cool: string;
    /** From the ground to the ink, by how much of the ink is in it. */
    steel(share: number): string;
    /** An outline, the metal inside it, and what is open to view. */
    edge: string;
    metal: string;
    open: string;
}
export declare function paintsOf({ colors, dark }: Pick<MachineFrame, 'colors' | 'dark'>): Paints;
