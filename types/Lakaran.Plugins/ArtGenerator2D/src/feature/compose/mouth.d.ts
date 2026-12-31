/**
 * Mouths: adding one, and matching the ones wired to a voice to what that voice says.
 */
import { type SpeechAsset } from '@lakaran/audio';
import { type ImageGraph } from '@lakaran/image';
import type { Store } from './store';
/**
 * The graph with every mouth that has a voice wired to it saying what the voice says. Cues that hold over a span, the
 * reactions, stay as they were written. The same graph is given back when nothing changes.
 */
export declare function syncMouths(graph: ImageGraph, speech?: ReadonlyMap<string, SpeechAsset>): ImageGraph;
/** Puts the store's mouths in time with the voices as they sound now. */
export declare function syncStoreMouths(store: Store, speech?: ReadonlyMap<string, SpeechAsset>): boolean;
/**
 * Adds a mouth on a layer of its own over the picture, matched to the first voice there is. With a head bone about, it is
 * placed on that head and goes with it.
 */
export declare function addMouth(store: Store): string;
/**
 * A preset of one's own for the selected mouth, started from how it looks now, for a new character. What it was copied
 * from, built-in or not, stays as it is.
 */
export declare function duplicateMouthPreset(store: Store): string | null;
/** Gives the selected mouth a face to follow: a point with one key where the mouth is now, to add keys to as the face moves. */
export declare function followFace(store: Store): string | null;
