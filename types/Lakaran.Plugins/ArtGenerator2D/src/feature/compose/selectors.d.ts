import type { FramePlan } from '@lakaran/compositor';
import type { GraphNode } from '@lakaran/graph';
import type { SpeechAsset } from '@lakaran/audio';
import { type DocumentInput, type LartAsset } from '../project/schema';
import type { ComposeState } from './store';
/** The plan the renderer consumes — derived, never stored. */
export declare function plan(state: ComposeState): FramePlan;
/** The plan at an explicit time, for a video frame. Video clips composite on top of the image channel. */
export declare function planAt(state: ComposeState, time: number): FramePlan;
/** The audio channel's samples at the project's rate, or the generated soundtrack. */
export declare function audioSamples(state: ComposeState, sampleRate?: number, speechAssets?: ReadonlyMap<string, SpeechAsset>): Float32Array;
export interface ClipRow {
    id: string;
    label: string;
    start: number;
    duration: number;
}
/** One row per video clip, earliest first, for the timeline. */
export declare function videoRows(state: ComposeState): ClipRow[];
/** One row per audio clip, earliest first, for the timeline. */
export declare function audioRows(state: ComposeState): ClipRow[];
/** The project as it would be written to a `.lart`, embedded assets included. */
export declare function documentOf(state: ComposeState): DocumentInput;
/**
 * The document without its asset bytes: what the dirty marker compares. Asset changes are seen by
 * identity instead, so a project carrying large pictures is never re-encoded on every edit.
 */
export declare function snapshotOf(state: Pick<ComposeState, 'name' | 'width' | 'height' | 'graph'>): string;
/** True when the graph or the assets differ from the last save or open. */
export declare function isDirty(state: ComposeState): boolean;
export interface AssetRow {
    id: string;
    kind: LartAsset['kind'];
    name: string;
    caption: string;
    family: string;
    source: string;
    /** A drawing of a paint node, which is kept with its node and not placed by hand. */
    painted: boolean;
    /** Nodes that use it: picture nodes by id, generators by their own id, text styles by family. */
    uses: number;
    data: string;
}
/** One row per embedded asset, pictures first, then fonts, each by id. */
export declare function assetRows(state: ComposeState): AssetRow[];
export interface LayerRow {
    id: string;
    name: string;
    source: string;
    visible: boolean;
    opacity: number;
    blend: string;
}
/** One row per layer on the stream, top first for the panel; of a film told in scenes, those of the scene that is on. */
export declare function layerRows(state: ComposeState): LayerRow[];
/** The selected layer's node, or null. */
export declare function selectedNode(state: ComposeState): GraphNode<Record<string, number>, string> | null;
/** The node's source, for the inspector's source line. */
export declare function selectedSource(state: ComposeState): GraphNode<Record<string, number>, string> | null;
/** What the selected layer shows: the looks it is painted with, the last first, and then the picture itself. */
export declare function selectedSources(state: ComposeState): GraphNode[];
