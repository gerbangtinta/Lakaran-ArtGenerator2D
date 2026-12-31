/**
 * A board: the few calls a designed layout is written in.
 *
 * Every call adds one source and the layer that stacks it, bottom first, with ids the recipe chose,
 * so a recipe is the same graph on every load and an agent can find "title" or "fig-2" by name. A
 * text or a picture an agent is meant to fill is recorded as a slot with the room it has: the
 * characters that fit its box, or the box a picture is fitted into.
 */
import { type ImageGraph } from '@lakaran/image';
export interface Box {
    x: number;
    y: number;
    width: number;
    height: number;
}
export type Params = Record<string, number>;
/** How a layer sits on the ones below it. */
export interface Look {
    opacity?: number;
    /** 0 Normal · 1 Add · 2 Multiply · 3 Screen · 4 Overlay. */
    blend?: number;
    blur?: number;
}
/** One thing in a recipe an agent rewrites: a text's words or a picture's asset. */
export interface RecipeSlot {
    /** The node to change: its `text` is the words, or the asset id a picture draws. */
    node: string;
    kind: 'text' | 'picture';
    /** What belongs there, in a few words: "title", "figure 2 (results)". */
    role: string;
    /** Text: the most characters that fit the box at its size and line count. */
    maxChars?: number;
    /** Text: the lines the box holds. */
    lines?: number;
    /** Picture: the asset id it draws, and the box it is fitted into. */
    asset?: string;
    width?: number;
    height?: number;
    fit?: 'stretch' | 'cover' | 'contain';
}
export interface TextSpec {
    x: number;
    y: number;
    /** A `text-style` node id. Wired, it wins for every style field: that is the kernel's rule. */
    style?: string;
    /** The run's own style fields, used where no style node is wired. */
    params?: Params;
    align?: 'left' | 'center' | 'right';
    /** The lines the box holds: with the wrap width, the slot's character budget. */
    lines?: number;
    /** For a run with no wrap: the width it may take. */
    width?: number;
}
/** The characters a box holds: lines × the characters of one line, with a margin for word breaks. */
export declare function characterBudget(params: Params, lines: number, width: number): number;
export interface Board {
    /** A shared text style: not a layer, wired into every text that names it. */
    style(id: string, family: string, params: Params): string;
    fill(id: string, box: Box, color: number, look?: Look): string;
    gradient(id: string, box: Box, from: number, to: number, angle: number, look?: Look): string;
    stripes(id: string, box: Box, color: number, gap: number, stripe: number, angle: number, look?: Look): string;
    noise(id: string, box: Box, params: Params, look?: Look): string;
    rect(id: string, box: Box, color: number, params?: Params, look?: Look): string;
    ellipse(id: string, box: Box, color: number, params?: Params, look?: Look): string;
    /** A circle outline, as a closed path: a shape's fill cannot be switched off. */
    ring(id: string, cx: number, cy: number, radius: number, color: number, width: number, look?: Look): string;
    line(id: string, points: readonly (readonly [number, number])[], color: number, width: number, params?: Params, look?: Look): string;
    /** A text run. With a role it is a slot an agent fills. */
    text(id: string, content: string, spec: TextSpec, role?: string, look?: Look): string;
    /** A picture by asset id in its own box. With a role it is a slot an agent fills. */
    picture(id: string, asset: string, box: Box, params?: Params, role?: string, look?: Look): string;
    /** A grade over the whole stack, applied last. */
    grade(params: Params): void;
    build(): {
        graph: ImageGraph;
        slots: RecipeSlot[];
    };
}
export declare function createBoard(): Board;
