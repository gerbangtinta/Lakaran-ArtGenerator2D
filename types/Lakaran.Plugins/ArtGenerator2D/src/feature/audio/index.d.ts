/**
 * Audio export for the plugin.
 *
 * The soundtrack is generated from the same duration the timeline uses: two tones and seeded air,
 * mixed and written as 16-bit mono WAV by the audio kernel. No Web Audio graph, no model.
 */
/** A short ambient bed sized to `duration` seconds, as mono samples. */
export declare function soundtrackSamples(duration: number, sampleRate?: number): Float32Array;
export declare function soundtrack(duration: number, sampleRate?: number): Uint8Array;
export declare function soundtrackBlob(duration: number): Blob;
