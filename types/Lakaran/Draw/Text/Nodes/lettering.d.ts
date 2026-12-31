/**
 * Kinetic per-letter title animation (`lettering`, P10).
 *
 * Moves and transforms letters one by one across 8 distinct per-scene effects — starting with
 * "Flip from centre" (unfolding outward from the middle of a word or name) so every scene can have
 * its own title choreography while sharing `text-style` and rendering cleanly on WebGPU and WebGL.
 */
import type { FrameOp, Rgba, TextStyle } from '@lakaran/compositor';
import type { GraphNode } from '@lakaran/graph';
export declare const LETTERING_TYPE = "lettering";
export declare const LETTERING_EFFECT_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Flip from centre";
}, {
    readonly value: 1;
    readonly label: "Rise & fade";
}, {
    readonly value: 2;
    readonly label: "Drop bounce";
}, {
    readonly value: 3;
    readonly label: "Wave";
}, {
    readonly value: 4;
    readonly label: "Typewriter";
}, {
    readonly value: 5;
    readonly label: "Scatter in";
}, {
    readonly value: 6;
    readonly label: "Elastic pop";
}, {
    readonly value: 7;
    readonly label: "Slide split";
}];
export type LetteringEffect = 'flip-centre' | 'rise-fade' | 'drop-bounce' | 'wave' | 'typewriter' | 'scatter' | 'elastic-pop' | 'slide-split';
export declare function letteringEffectOf(value: number): LetteringEffect;
/**
 * Evaluates a `lettering` node into individual animated per-glyph `text` ops at `time`.
 * Spaces advance horizontal cursor without emitting invisible ops.
 */
export declare function evaluateLetteringOps(node: GraphNode, time: number, styled: {
    size: number;
    color: Rgba;
    style: TextStyle;
}): FrameOp[];
