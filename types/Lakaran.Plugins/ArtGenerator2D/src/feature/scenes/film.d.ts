/**
 * Which scene is on when: the events of a film, followed from its start to its end.
 *
 * A wire from one scene to another carries an event in its slot, `on:<event>`: the other scene comes on when that
 * happens in the first. No scene knows a time of the film, so one can grow, move or repeat and the rest follow.
 */
import type { GraphNode } from '@lakaran/graph';
import type { ImageGraph } from '@lakaran/image';
import { type TransitionKind } from '@lakaran/compositor';
/** One turn of a scene on the film's clock, in seconds. */
export interface SceneRun {
    scene: string;
    start: number;
    end: number;
}
/** An overlap transition between two consecutive scenes on the film's clock. */
export interface SceneTransitionWindow {
    from: SceneRun;
    to: SceneRun;
    start: number;
    end: number;
    kind: TransitionKind;
}
export interface Film {
    renderer: string;
    runs: readonly SceneRun[];
    transitions: readonly SceneTransitionWindow[];
    seconds: number;
}
/** The slot a wire carries an event in. */
export declare const eventSlot: (event: string) => string;
/** The event a slot carries, or null when it is an input of another kind. */
export declare const eventOf: (slot: string | undefined) => string | null;
export declare const sceneSeconds: (scene: GraphNode) => number;
/** The named moments of a scene, `name:seconds, name:seconds`; the first of a name counts. */
export declare function momentsOf(scene: GraphNode): Map<string, number>;
/** When an event happens on the scene's own clock, or null when it never does while the scene is on. */
export declare function momentOf(scene: GraphNode, event: string): number | null;
/** The film a graph tells, or null when it is one picture on one clock. A graph is replaced, never changed, so it is read once. */
export declare function filmOf(graph: ImageGraph): Film | null;
/** The scene that is on at a time of the film; past its end the last one stays. */
export declare function runAt(film: Film, time: number): SceneRun | null;
