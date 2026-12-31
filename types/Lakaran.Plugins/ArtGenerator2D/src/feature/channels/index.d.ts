/**
 * The video and audio channels, as graph data.
 *
 * Both live in the same `.lart` graph as the image layers. The image evaluator ignores them; the
 * timeline reads them, the preview composites the active video clip as a layer, and the audio track
 * becomes the soundtrack. A project with no channels falls back to the generated soundtrack.
 */
import { type FrameLayer } from '@lakaran/compositor';
import type { GraphNode } from '@lakaran/graph';
import type { ImageGraph } from '@lakaran/image';
import { type SpeechAsset, type StereoAudioBuffer } from '@lakaran/audio';
export declare const VIDEO_TRACK_ID = "channel-video-track";
export declare const AUDIO_TRACK_ID = "channel-audio-track";
export declare function videoTrackOf(graph: ImageGraph): GraphNode | null;
export declare function audioTrackOf(graph: ImageGraph): GraphNode | null;
export declare function videoClipNodes(graph: ImageGraph): GraphNode[];
export declare function audioClipNodes(graph: ImageGraph): GraphNode[];
/** A clip's display name: a data URL is a poster, not a filename. */
export declare function clipLabel(clip: GraphNode): string;
export declare function poster(prompt: string, seed: number): string;
/**
 * Adds a demo video and audio track to a graph that has neither. Idempotent: an existing track is left
 * alone, so opening and re-opening a project never duplicates clips.
 */
export declare function ensureChannels(graph: ImageGraph, duration?: number): ImageGraph;
/** Active video clips across all tracks (bottom-to-top by zOrder/track), composited on top of the image channel. */
export declare function activeVideoLayers(graph: ImageGraph, time: number, width: number, height: number): FrameLayer[];
/** The audio track's samples, or the generated soundtrack when the project has no audio channel. */
export declare function audioSamplesForGraph(graph: ImageGraph, duration: number, sampleRate?: number, speechAssets?: ReadonlyMap<string, SpeechAsset>): Float32Array;
/** Stereo soundtrack (`left` and `right`) for the project's audio channel, or dual-mono fallback. */
export declare function audioStereoForGraph(graph: ImageGraph, duration: number, sampleRate?: number, speechAssets?: ReadonlyMap<string, SpeechAsset>): StereoAudioBuffer;
/** The clip types this feature owns, for a palette or a test. */
export declare const CHANNEL_TYPES: string[];
