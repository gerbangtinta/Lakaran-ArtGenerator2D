/**
 * NLE Audio DSP & Beat/Event Analysis (Slice V5).
 *
 * Pure deterministic TypeScript over `Float32Array` PCM buffers (zero Web Audio dependency):
 * - `audio-duck`: sidechain voice-over-music ducking (lowers music automatically when voice speaks)
 * - `audio-filter`: biquad lowpass / highpass / bandpass and 3-band EQ
 * - `audio-beat`: deterministic onset/beat detector emitting `on:beat` timestamps + `value:*` energy
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
export type AudioFxNodeType = 'audio-duck' | 'audio-filter' | 'audio-beat';
export declare const AUDIO_DUCK_TYPE = "audio-duck";
export declare const AUDIO_FILTER_TYPE = "audio-filter";
export declare const AUDIO_BEAT_TYPE = "audio-beat";
export declare const AUDIO_SIDECHAIN_SLOT = "sidechain";
export declare const AUDIO_FILTER_MODE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Lowpass";
}, {
    readonly value: 1;
    readonly label: "Highpass";
}, {
    readonly value: 2;
    readonly label: "Bandpass";
}, {
    readonly value: 3;
    readonly label: "3-Band EQ";
}];
export declare const AUDIO_FX_NODE_DEFS: Record<AudioFxNodeType, NodeDef<AudioFxNodeType, 'audio'>>;
/** Sidechain ducking: ducks `source` whenever `sidechain` RMS exceeds `threshold`. */
export declare function applyAudioDuck(source: Float32Array, sidechain: Float32Array, sampleRate: number, options?: {
    threshold?: number;
    reductionDb?: number;
    attack?: number;
    release?: number;
}): Float32Array;
/** Applies a deterministic `audio-filter` node (LP / HP / BP / 3-band EQ) to PCM samples. */
export declare function applyAudioFilter(node: GraphNode, samples: Float32Array, sampleRate: number): Float32Array;
/**
 * Deterministic energy-flux onset/beat detector.
 * Returns beat timestamps in seconds (used as `on:beat` events in `compileVideoSchedule`).
 */
export declare function detectAudioBeats(samples: Float32Array, sampleRate: number, options?: {
    sensitivity?: number;
    minInterval?: number;
    windowMs?: number;
}): number[];
/** Samples normalized RMS audio energy at `time` (0..1+) to drive `value:*` sockets on visual nodes. */
export declare function sampleAudioEnergyAt(samples: Float32Array, sampleRate: number, time: number, windowMs?: number, gain?: number): number;
