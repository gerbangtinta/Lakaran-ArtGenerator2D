/** A shot as one flat picture, as it stands before anything moves: for the person, and for the AI that looks. */
import type { Cartoon } from './types';
/** The still as SVG, or null while a drawing of the shot is missing. */
export declare function shotStill(cartoon: Cartoon, index: number): string | null;
