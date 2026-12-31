/**
 * Placeholder pictures a recipe embeds, so it looks finished before a real figure is dropped in.
 *
 * Each one is a small SVG drawn from a seed and a palette: an abstract photo, a chart, a flow
 * diagram, or a round mark. Every placeholder says what it stands for in a corner label, and an
 * agent or a host replaces it by putting a real picture under the same asset id. The same seed always
 * draws the same bytes, so a recipe's `.lart` is stable.
 */
import type { LartAsset } from '../project/schema';
export interface PlaceholderPalette {
    /** Background start and end. */
    from: number;
    to: number;
    /** The bright colour: a sun, the first series, a mark. */
    accent: number;
    /** The second series, the second ridge. */
    accent2: number;
    /** Dark detail: ridges, labels, axes. */
    ink: number;
}
export declare function svgDataUrl(svg: string): string;
/** An abstract landscape: a gradient sky, a soft sun and three ridges. Stands in for a photo. */
export declare function placeholderPhoto(width: number, height: number, palette: PlaceholderPalette, seed: number, caption: string, corner?: 'left' | 'right'): string;
export type ChartKind = 'bars' | 'line' | 'scatter';
/** A clean chart on white: grid, axes and one or two series. Stands in for a plot or a figure. */
export declare function placeholderChart(width: number, height: number, palette: PlaceholderPalette, seed: number, kind: ChartKind, caption: string): string;
/** Three boxes joined by arrows: a method or a pipeline. Stands in for a schematic. */
export declare function placeholderFlow(width: number, height: number, palette: PlaceholderPalette, steps: readonly string[], caption: string): string;
/** A round mark with initials: a logo or an avatar. */
export declare function placeholderMark(size: number, palette: PlaceholderPalette, initials: string): string;
/** Wraps a placeholder SVG as an embedded asset that says what it stands in for. */
export declare function placeholderAsset(svg: string, name: string, caption: string): LartAsset;
