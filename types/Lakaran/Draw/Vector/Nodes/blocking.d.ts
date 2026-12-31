/**
 * Blocking proxy shapes — greyscale layout and placement volumes for posters, environments, and
 * animation storyboards.
 *
 * A blocking node is never a real final object: it draws a depth-shaded greyscale volume (and
 * optional label) and marks its layer `proxy: true` so Stage 1 rough blocking can be reviewed and
 * iterated, while final renders strip all proxy layers automatically.
 */
import type { FrameOp } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const BLOCKING_TYPE = "blocking";
export declare const BLOCKING_ROLE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Background";
}, {
    readonly value: 1;
    readonly label: "Midground";
}, {
    readonly value: 2;
    readonly label: "Foreground";
}, {
    readonly value: 3;
    readonly label: "Subject";
}, {
    readonly value: 4;
    readonly label: "Prop";
}, {
    readonly value: 5;
    readonly label: "Text Zone";
}];
export declare const BLOCKING_SHAPE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Box";
}, {
    readonly value: 1;
    readonly label: "Ellipse";
}, {
    readonly value: 2;
    readonly label: "Capsule";
}, {
    readonly value: 3;
    readonly label: "Figure";
}];
export declare const BLOCKING_NODE_DEF: NodeDef<'blocking', 'vector'>;
/** Evaluates a greyscale `blocking` proxy node into deterministic `FrameOp[]`. */
export declare function evaluateBlocking(node: GraphNode): FrameOp[];
