/** What a style draws behind every scene: paper, a board, a sky. It covers the whole frame and stays quiet under the words. */
import { type Canvas } from './brush';
import type { DrawingStyle, StylePalette } from './catalog';
type Random = () => number;
/** The whole frame behind the scenes of a film, or null for a style that keeps the host's own canvas. */
export declare function drawBackdrop(style: DrawingStyle, canvas: Canvas, p: StylePalette, random: Random): string | null;
/** The pencil that draws a scene, its point in the lower left corner. */
export declare const drawPencil: (size: number, p: StylePalette) => string;
export {};
