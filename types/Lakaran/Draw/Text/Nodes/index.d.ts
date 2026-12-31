/**
 * Text, as one plan operation.
 *
 * A text step is a source like any other: it produces a `text` op, and the renderer draws the font.
 * Blank content emits nothing, so a label can be authored before it is written.
 *
 * Style lives in two places, on purpose:
 * - every `text` node carries the whole style itself (font, weight, wrap, highlight, outline…), so one
 *   label is complete on its own;
 * - a `text-style` node holds the same style plus a free font-family name (a stock font, an installed
 *   one, or one the user uploaded). Wired into a text node's `style` socket it wins for every style
 *   field, so one style node can drive every title or every caption of a document. Position, content
 *   and alignment always stay on the text node.
 *
 * A style left at its defaults emits no style field, so older graphs draw exactly as before.
 */
import type { FrameOp, Rgba, TextStyle } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
import { evaluateLetteringOps, LETTERING_EFFECT_CHOICES, LETTERING_TYPE, letteringEffectOf, type LetteringEffect } from './lettering';
import { SUBTITLE_HIGHLIGHT_CHOICES, SUBTITLE_NODE_DEF, SUBTITLE_TYPE, SUBTITLE_VOICE_SLOT, cuesFromVoiceScript, evaluateSubtitle, formatSrt, formatVtt, parseSrt, parseSubtitleCues, parseVtt, resolveSubtitleCues, wordEventsFromCues, type SubtitleCue, type SubtitleVoiceContext, type SubtitleWord } from './subtitle';
export { LETTERING_EFFECT_CHOICES, LETTERING_TYPE, SUBTITLE_HIGHLIGHT_CHOICES, SUBTITLE_NODE_DEF, SUBTITLE_TYPE, SUBTITLE_VOICE_SLOT, cuesFromVoiceScript, evaluateLetteringOps, evaluateSubtitle, formatSrt, formatVtt, letteringEffectOf, parseSrt, parseSubtitleCues, parseVtt, resolveSubtitleCues, wordEventsFromCues, type LetteringEffect, type SubtitleCue, type SubtitleVoiceContext, type SubtitleWord, };
export type TextNodeType = 'text' | 'text-style' | 'lettering' | 'subtitle';
export declare const TEXT_STYLE_TYPE = "text-style";
/** The socket a `text-style` node feeds on a `text` node. */
export declare const TEXT_STYLE_SLOT = "style";
export declare const ALIGN_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Left";
}, {
    readonly value: 1;
    readonly label: "Centre";
}, {
    readonly value: 2;
    readonly label: "Right";
}];
/**
 * The stock fonts: each is a stack that ends in a generic family, so a machine without the first
 * choice still draws the right kind of letter. 0 is the renderer's own default.
 */
export declare const FONT_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "System UI";
}, {
    readonly value: 1;
    readonly label: "Sans";
}, {
    readonly value: 2;
    readonly label: "Serif";
}, {
    readonly value: 3;
    readonly label: "Mono";
}, {
    readonly value: 4;
    readonly label: "Rounded";
}, {
    readonly value: 5;
    readonly label: "Condensed";
}, {
    readonly value: 6;
    readonly label: "Display";
}, {
    readonly value: 7;
    readonly label: "Handwritten";
}];
export declare const FONT_STACKS: Readonly<Record<number, string>>;
export declare const WEIGHT_CHOICES: readonly [{
    readonly value: 300;
    readonly label: "Light";
}, {
    readonly value: 400;
    readonly label: "Regular";
}, {
    readonly value: 500;
    readonly label: "Medium";
}, {
    readonly value: 600;
    readonly label: "Semibold";
}, {
    readonly value: 700;
    readonly label: "Bold";
}, {
    readonly value: 800;
    readonly label: "Extra bold";
}, {
    readonly value: 900;
    readonly label: "Black";
}];
export declare const TEXT_NODE_DEFS: Record<TextNodeType, NodeDef<TextNodeType, 'text'>>;
/** A family name a person typed, made safe to put inside a CSS font-family list. */
export declare function sanitizeFontFamily(raw: string | undefined): string;
/** The font-family stack for a stock choice, with an optional named family in front of it. */
export declare function fontStackOf(choice: number, family?: string): string;
/** Reads the style fields of either node kind. Only a field that differs from its default is set. */
export declare function textStyleOf(node: GraphNode): {
    size: number;
    color: Rgba;
    style: TextStyle;
};
/**
 * One text op. `styleNode` is whatever is wired into the `style` socket: a `text-style` node there
 * supplies every style field; anything else there is ignored.
 */
export declare function evaluateText(node: GraphNode, styleNode?: GraphNode, time?: number, voice?: SubtitleVoiceContext): FrameOp[];
export declare function createTextNode(id: string, content?: string, x?: number, y?: number): GraphNode;
export declare function createTextStyleNode(id: string, family?: string, x?: number, y?: number): GraphNode;
export declare function createLetteringNode(id: string, content?: string, x?: number, y?: number): GraphNode;
export declare function createSubtitleNode(id: string, cues?: string, x?: number, y?: number): GraphNode;
export declare function isTextNodeType(type: string): type is TextNodeType;
