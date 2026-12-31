/**
 * The picture and the sound of a film told in scenes, made with the evaluators a plain graph uses.
 *
 * `refs.scene` puts a node in a scene, on that scene's clock. A node without it belongs to the film: a backdrop, a
 * progress bar, the music. A value lives on the clock of the node it drives.
 */
import { type FramePlan } from '@lakaran/compositor';
import { type GraphNode } from '@lakaran/graph';
import { type ImageGraph, type ImageOptions } from '@lakaran/image';
/** The scene a node is in, or null when it is the film's. */
export declare const sceneOf: (node: GraphNode) => string | null;
/** What is on at a time of the film: a plain graph, and the time to read it at. A graph without scenes is its own. */
export declare function pictureAt(graph: ImageGraph, time: number): {
    graph: ImageGraph;
    time: number;
};
/** `evaluateImage` for any graph, told in scenes or not, with its cards opened, looks painted, and scene overlap transitions rendered. */
export declare function evaluateFilm(graph: ImageGraph, options: ImageOptions): FramePlan;
/**
 * The film's sound on the film's clock: a clip in a scene plays each time the scene is on, and stops when it is left.
 * A clip of the film's own that lasts 0 seconds lasts as long as the film.
 */
export declare function soundOf(graph: ImageGraph): ImageGraph;
