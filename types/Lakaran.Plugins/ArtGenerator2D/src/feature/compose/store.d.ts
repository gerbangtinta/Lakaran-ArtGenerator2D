/**
 * The compose feature — ArtGenerator's one capability.
 *
 * Its state is the image graph and the selection. The store is a plain observable: `get`, `subscribe`,
 * notify on write. Actions are the only writer; the presentations read selectors and call actions.
 */
import { type ImageGraph } from '@lakaran/image';
import type { LartAsset } from '../project/schema';
export interface ComposeState {
    graph: ImageGraph;
    width: number;
    height: number;
    selected: string | null;
    backend: string;
    message: string;
    /** The project's name, used for saving. */
    name: string;
    /** The pictures and fonts embedded in the project, by asset id. Replaced, never mutated. */
    assets: Record<string, LartAsset>;
    /** The serialised document (graph, name, canvas — no asset bytes) as last saved or opened. */
    saved: string;
    /** The asset table as last saved or opened; a different object means the assets changed. */
    savedAssets: Record<string, LartAsset>;
    /** Playhead, in seconds. */
    time: number;
    /** Timeline length, in seconds. */
    duration: number;
    /** True while bones are being laid over the drawing: the preview then shows every bone unposed. Never saved. */
    layingBones: boolean;
    /** True while the drawings before and after the one that is painted show through faintly. Never saved. */
    onion: boolean;
}
export type Listener = (state: ComposeState) => void;
export declare function createStore(initial: ComposeState): {
    get: () => ComposeState;
    set(next: ComposeState, joins?: string): void;
    undo(): boolean;
    redo(): boolean;
    subscribe(listener: Listener): () => void;
};
export type Store = ReturnType<typeof createStore>;
/** The empty asset table, shared so a project that never had assets is never dirty for it. */
export declare const NO_ASSETS: Record<string, LartAsset>;
/** Default project canvas size (Full HD 16:9). */
export declare const DEFAULT_CANVAS_WIDTH = 1920;
export declare const DEFAULT_CANVAS_HEIGHT = 1080;
export declare function initialState(width?: number, height?: number): ComposeState;
