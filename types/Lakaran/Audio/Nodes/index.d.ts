/**
 * Audio, as samples.
 *
 * A generator produces a `Float32Array` for a given sample rate and duration — deterministic, so the
 * same node always bakes the same audio. Mixing is summation; the WAV writer is a pure byte function a
 * test can read. Speech is a provider socket: the kernel defines the request, a host supplies the voice.
 */
import type { GraphEdge, GraphNode, NodeDef } from '@lakaran/graph';
import { DEFAULT_VOICE_ENGINE, SubtitleRegistry, TINY_TTS_PROFILES, VOICE_ENGINES, VOICE_ENGINE_CHOICES, VOICE_LANG_CHOICES, VOICE_LANG_ORDER, createRemoteTtsProvider, speakerOf, voiceEngineOf, voiceLangOf, type AudioSubtitleCue, type FetchLike, type RemoteTtsConfig, type SubtitleProvider, type SubtitleTranscribeRequest, type TtsProfileHint, type VoiceEngine, type VoiceLang, type WordTiming } from './tts';
import { AUDIO_BEAT_TYPE, AUDIO_DUCK_TYPE, AUDIO_FILTER_MODE_CHOICES, AUDIO_FILTER_TYPE, AUDIO_FX_NODE_DEFS, AUDIO_SIDECHAIN_SLOT, applyAudioDuck, applyAudioFilter, detectAudioBeats, sampleAudioEnergyAt, type AudioFxNodeType } from './fx';
export { AUDIO_BEAT_TYPE, AUDIO_DUCK_TYPE, AUDIO_FILTER_MODE_CHOICES, AUDIO_FILTER_TYPE, AUDIO_FX_NODE_DEFS, AUDIO_SIDECHAIN_SLOT, DEFAULT_VOICE_ENGINE, SubtitleRegistry, TINY_TTS_PROFILES, VOICE_ENGINES, VOICE_ENGINE_CHOICES, VOICE_LANG_CHOICES, VOICE_LANG_ORDER, applyAudioDuck, applyAudioFilter, createRemoteTtsProvider, detectAudioBeats, sampleAudioEnergyAt, speakerOf, voiceEngineOf, voiceLangOf, type AudioFxNodeType, type AudioSubtitleCue, type FetchLike, type RemoteTtsConfig, type SubtitleProvider, type SubtitleTranscribeRequest, type TtsProfileHint, type VoiceEngine, type VoiceLang, type WordTiming, };
export * from './instruments';
export { lipSync, soundsOf, type LipCue, type LipShape } from './lipsync';
export { arpabetToIpa, speechPieces, type PhoneStyle } from './phones';
export { languagesOf, malayLine, malayParts, malayWords, type MalayLang, type MalayLexicon, type MalayPart } from './malay';
export { applyRoomReverb, renderAcousticMusic, renderGambusNote, renderRebanaHit, renderSapeNote, renderSulingNote, renderTawakGong, type AcousticInstrumentId, type EnsembleScoreOptions, } from './acoustic-instruments';
export { AMBIENCE_MODE_CHOICES, AUDIO_AMBIENCE_NODE_DEF, AUDIO_AMBIENCE_TYPE, evaluateAmbience, } from './ambience';
export type AudioNodeType = 'tone' | 'audio-noise' | 'audio-ambience' | 'music' | 'voice' | 'audio-file' | AudioFxNodeType;
export type AudioChannelType = 'audio-clip' | 'audio-track';
export declare const AUDIO_CLIP_TYPE = "audio-clip";
export declare const AUDIO_TRACK_TYPE = "audio-track";
export declare const AUDIO_NOISE_TYPE = "audio-noise";
export declare const AUDIO_FILE_TYPE = "audio-file";
/** What `audio-noise` was called when it shared its name with the picture's noise. Files that say so still sound. */
export declare const AUDIO_NOISE_FORMER_TYPE = "noise";
export declare const MUSIC_MOOD_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Ambient";
}, {
    readonly value: 1;
    readonly label: "Cinematic";
}, {
    readonly value: 2;
    readonly label: "Bright";
}, {
    readonly value: 3;
    readonly label: "Sape (Sarawak)";
}, {
    readonly value: 4;
    readonly label: "Gambus (Melayu)";
}, {
    readonly value: 5;
    readonly label: "Sape & Suling (Borneo)";
}, {
    readonly value: 6;
    readonly label: "Nusantara Ensemble";
}];
export declare const AUDIO_NODE_DEFS: Record<AudioNodeType, NodeDef<AudioNodeType, 'audio'>>;
export declare const AUDIO_CHANNEL_DEFS: Record<AudioChannelType, NodeDef<AudioChannelType, 'audio'>>;
export declare function evaluateAudio(node: GraphNode, sampleRate?: number, duration?: number): Float32Array;
/** Sums tracks sample by sample, clipping to the valid range. */
export declare function mixAudio(tracks: Float32Array[]): Float32Array;
/** 16-bit mono PCM WAV — header and data, no dependency. */
export interface AudioGraph {
    nodes: GraphNode[];
    edges: GraphEdge[];
}
export declare function createAudioClipNode(id: string, start?: number, duration?: number, gain?: number, x?: number, y?: number): GraphNode;
export declare function createAudioTrackNode(id: string, duration?: number, x?: number, y?: number): GraphNode;
/** Every clip wired into a track, earliest first. */
export declare function audioClipsOf(graph: AudioGraph, trackId: string): GraphNode[];
export declare function audioTrackDuration(graph: AudioGraph, trackId: string): number;
export interface SpeechAsset {
    samples: Float32Array;
    sampleRate: number;
    /** Optional word-level timestamps returned by a TTS/AI provider for exact subtitle sync. */
    words?: readonly WordTiming[];
}
/** Resamples a mono buffer to `targetRate` via linear interpolation. */
export declare function resamplePcm(samples: Float32Array, fromRate: number, toRate: number): Float32Array;
/** Decodes a 16-bit PCM RIFF/WAVE buffer (mono or stereo, downmixed to mono). */
export declare function decodeWavPcm(bytes: Uint8Array): SpeechAsset | null;
/**
 * Mixes a track to one mono buffer. Applies clip `gain`, `trimStart`, `fadeIn`, and `fadeOut`.
 * Resolved TTS or imported `audio-file` PCM assets replace the procedural fallback.
 */
export declare function renderAudioTrack(graph: AudioGraph, trackId: string, sampleRate?: number, duration?: number, speechAssets?: ReadonlyMap<string, SpeechAsset>): Float32Array;
export interface StereoAudioBuffer {
    left: Float32Array;
    right: Float32Array;
    sampleRate: number;
}
/**
 * Mixes a track into equal-power panned stereo channels (`left` and `right`), honouring clip
 * `gain`, `trimStart`, `fadeIn`, `fadeOut`, and `pan` (`-1` full left, `0` centre, `+1` full right).
 */
export declare function renderAudioTrackStereo(graph: AudioGraph, trackId: string, sampleRate?: number, duration?: number, speechAssets?: ReadonlyMap<string, SpeechAsset>): StereoAudioBuffer;
/** 16-bit stereo interleaved PCM WAV — header and data, no dependency. */
export declare function encodeWavStereo(left: Float32Array, right: Float32Array, sampleRate?: number): Uint8Array;
export declare function encodeWav(samples: Float32Array, sampleRate?: number): Uint8Array;
/** The speech socket: the kernel asks, a host answers. It never calls a model itself. */
export interface SpeechProvider {
    id: string;
    probe?(): boolean | Promise<boolean>;
    speak(request: SpeechRequest): Promise<Float32Array | SpeechAsset>;
}
export interface SpeechRequest {
    text: string;
    /** Optional language tag (`auto`, `en`, `ms`, etc.) for bilingual / Malay-English TTS providers. */
    lang?: VoiceLang | string;
    voice?: string;
    rate?: number;
    pitch?: number;
    sampleRate?: number;
}
export declare class SpeechRegistry {
    private readonly providers;
    register(provider: SpeechProvider): void;
    get(id: string): SpeechProvider | undefined;
    ids(): string[];
}
/** Renders speech through a provider, refusing honestly when none is available. */
export declare function renderSpeech(provider: SpeechProvider | null | undefined, request: SpeechRequest): Promise<Float32Array>;
