/**
 * Takes out nodes that change nothing in the picture.
 *
 * A `blend` that lays plain layers over a stream says what the stream says by itself: a layer wired after another lies over
 * it. Tools that write a graph join every part with a `blend` of its own, and a film ends up with thousands of them.
 */
import type { ImageGraph } from '@lakaran/image';
/** The graph without the blends it does not need, and how many those were. The picture is the same at every time. */
export declare function purgedGraph(graph: ImageGraph): {
    graph: ImageGraph;
    removed: number;
};
