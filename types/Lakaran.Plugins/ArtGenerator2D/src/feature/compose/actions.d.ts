/**
 * The actions ArtGenerator's surface may call. Nothing else writes the store.
 */
import { type RevisionPatch, type RevisionResult } from '@lakaran/generator';
import { type ImageGraph } from '@lakaran/image';
import { EFFECT_TYPE } from '../effects';
import { type LookType } from '../looks';
import { MACHINE_TYPE } from '../machines';
import type { LartAsset, LartDocument } from '../project/schema';
import { type SourceKind } from './sources';
import { type Store } from './store';
export declare function addLayer(store: Store, kind: SourceKind, name: string): string;
/** Lays an effect or a machine over the picture so far, as the one node it folds into. */
export declare function addCard(store: Store, type: typeof EFFECT_TYPE | typeof MACHINE_TYPE, name: string): string;
/** Lays water over the picture so far, which it mirrors. What is added after it stands in front of the water. */
export declare function addWater(store: Store): string;
/** Paints a layer's picture with one more look, on top of those it has. */
export declare function addLook(store: Store, layerId: string, type: LookType): string | null;
/** True for a node that stands between others, which are joined when it goes. */
export declare const standsInLine: (type: string) => boolean;
/** Takes a node out of its line and joins what was before it to what comes after: a look, a card, a warp, a bone, paint. */
export declare function takeOut(store: Store, id: string): void;
/** Moves a node on the canvas. Positions live in the graph, so a saved project keeps its layout. */
export declare function moveNode(store: Store, id: string, x: number, y: number): void;
/** Wires one socket; a second wire into the same socket replaces the first, unless the socket takes many. */
export declare function connectNodes(store: Store, from: string, to: string, slot?: string): boolean;
/** Disconnects a single wire matching `(from, to, slot)`. */
export declare function disconnectNodes(store: Store, from: string, to: string, slot?: string): boolean;
/** Re-runs channel-grouped auto-layout on the current graph (recorded as one undo step). */
export declare function sortGraph(store: Store): void;
/** Takes out the nodes that change nothing, as one step to undo. Gives how many there were. */
export declare function purgeGraph(store: Store): number;
/** Applies a Cendekia revision patch as one undo step, refusing to overwrite pinned nodes. */
export declare function applyGraphRevision(store: Store, patch: RevisionPatch): RevisionResult;
/** Removes any node and every wire that touched it. */
export declare function removeNode(store: Store, id: string): void;
export declare function removeLayer(store: Store, id: string): void;
export declare function selectLayer(store: Store, id: string | null): void;
/** Selecting a node is the same act whatever its type; the canvas uses this name. */
export declare const selectNode: typeof selectLayer;
export declare function setLayerParam(store: Store, id: string, key: string, value: number): void;
export declare function renameLayer(store: Store, id: string, name: string): void;
/** Sets any node's text field: a prompt, a text run, a picture's asset id, a style's font family. */
export declare function setNodeText(store: Store, id: string, text: string): void;
/** Embeds a picture or a font; returns the id it was stored under (derived from its name). */
export declare function addAsset(store: Store, asset: LartAsset, preferredId?: string): string;
/** Edits an asset's caption, name, source or font fields; its bytes stay as they are. */
export declare function updateAsset(store: Store, id: string, patch: Partial<Pick<LartAsset, 'caption' | 'name' | 'source' | 'family' | 'weight' | 'style'>>): void;
/**
 * Removes an embedded asset. A picture node that named it keeps its id and draws nothing until the id
 * is supplied again (by the host, or by re-adding it under the same id).
 */
export declare function removeAsset(store: Store, id: string): void;
/** Places an embedded (or host) picture as a new top layer, in the box given in canvas pixels. */
export declare function placePicture(store: Store, assetId: string, box: {
    x: number;
    y: number;
    width: number;
    height: number;
}, name?: string): string;
export declare function setSourceParam(store: Store, layerId: string, key: string, value: number): void;
export declare function setBackend(store: Store, backend: string): void;
export declare function setMessage(store: Store, message: string): void;
export declare function setName(store: Store, name: string): void;
/** Records that the project as it stands is now on disk, so the dirty marker is a comparison. */
export declare function markSaved(store: Store): void;
/** Replaces the whole project with a parsed document. Preserves saved positions when present. */
export declare function loadDocument(store: Store, document: LartDocument): void;
/** Replaces the project with a preset's graph and the pictures it carries. The caller supplies a clone. */
export declare function replaceGraph(store: Store, input: {
    name: string;
    width: number;
    height: number;
    graph: ImageGraph;
    assets?: Record<string, LartAsset>;
}): void;
export declare function setTime(store: Store, time: number): void;
/** Adds an oscillate node and binds the layer's vertical position to it. */
export declare function addMotion(store: Store, layerId: string): void;
/** Removes every value binding on a layer. */
export declare function clearMotion(store: Store, layerId: string): void;
/** Adds a video clip at `start`; creates the track when the project has none. */
export declare function addVideoClip(store: Store, start?: number, duration?: number): string;
/** Adds an audio clip with its own tone source at `start`; creates the track when absent. */
export declare function addAudioClip(store: Store, start?: number, duration?: number): string;
/** Moves a clip on its track, clamped to the project duration. */
export declare function moveClip(store: Store, id: string, start: number): void;
/** Trims a clip's right edge, keeping at least 0.1 s and never past the project end. */
export declare function trimClip(store: Store, id: string, duration: number): void;
/** Removes a clip and any source node wired only into it. */
export declare function removeClip(store: Store, id: string): void;
/** Loads the composite demo: sky, particles, title, grain, with a keyframe on the fire layer. */
export declare function loadDemo(store: Store): void;
/** A first image: a gradient backdrop, stripe bars and seeded grain. */
export declare function seedDemo(store: Store): void;
