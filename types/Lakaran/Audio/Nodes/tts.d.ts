/**
 * Dynamic / external Malay (`ms`) and English (`en`) TTS integration socket (P7).
 *
 * Zero TTS weights are shipped inside Lakaran: this module provides the language vocabulary and an
 * external/dynamic HTTP `SpeechProvider` adapter so tiny Malay/English models (e.g. MMS-TTS `zsm`,
 * Malaya-Speech VITS, Piper, or Cendekia's TTS endpoint) plug straight into `SpeechRegistry` and
 * return 16-bit PCM WAV buffers for deterministic stereo MP4/WAV export.
 */
import type { SpeechAsset, SpeechProvider } from './index';
export type VoiceLang = 'auto' | 'en' | 'ms';
export declare const VOICE_LANG_ORDER: readonly VoiceLang[];
export declare const VOICE_LANG_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Auto";
}, {
    readonly value: 1;
    readonly label: "English (en)";
}, {
    readonly value: 2;
    readonly label: "Malay (ms)";
}];
/** Maps the numeric `voice.lang` parameter to a BCP-47 tag (`auto`, `en`, `ms`). */
export declare function voiceLangOf(value: number | undefined): VoiceLang;
export interface TtsProfileHint {
    id: string;
    name: string;
    languages: readonly ('en' | 'ms')[];
    approxMb: number;
    notes: string;
}
/**
 * Reference profiles for lightweight external/dynamic TTS backends (fetched dynamically or hosted
 * outside the repo — never bundled inside Lakaran).
 */
export declare const TINY_TTS_PROFILES: readonly TtsProfileHint[];
/** A speech engine the host can run on the person's own computer, picked by the `engine` param of a `voice`. */
export interface VoiceEngine {
    /** The id a host registers its provider under. */
    id: string;
    title: string;
    languages: readonly string[];
    /** What the `speaker` param counts through, from 1. Past the end it starts over. */
    speakers: readonly string[];
    /** The licence of the package that runs it, or null where Lakaran's own code does. */
    codeLicense: string | null;
    /** The licence of the weights, as their publisher states it. */
    weightsLicense: string;
    /** False when that licence rules out commercial work. */
    commercial: boolean;
    /** Who must be named wherever the voice is heard. */
    credit?: string;
    /** Where the weights come from. */
    source: string;
    /** What the first use downloads. Later uses read what the browser kept. */
    approxMb: number;
    /** Whether the `rate` param reaches it. */
    rate: boolean;
}
/**
 * Every engine, in the order of the `engine` param: the first is 1, since 0 is the built-in formant voice.
 * Add new ones at the end, because projects keep the number. `AGENTS/FRAMEWORK.md` has the same list.
 */
export declare const VOICE_ENGINES: readonly VoiceEngine[];
/** The engine of a `voice` that names none. */
export declare const DEFAULT_VOICE_ENGINE = 1;
export declare const VOICE_ENGINE_CHOICES: readonly {
    value: number;
    label: string;
}[];
/** The engine a `voice` node asks for, or undefined for the built-in voice. */
export declare function voiceEngineOf(value: unknown): VoiceEngine | undefined;
/** The name behind a `speaker` number. */
export declare function speakerOf(engine: VoiceEngine, value: unknown): string;
export type FetchLike = (url: string, init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
}) => Promise<{
    ok: boolean;
    status: number;
    arrayBuffer(): Promise<ArrayBufferLike>;
}>;
export interface RemoteTtsConfig {
    id: string;
    /** External/local TTS endpoint returning 16-bit PCM WAV bytes for `{ text, lang, voice, rate, pitch }`. */
    endpointUrl: string;
    /** Languages supported by this endpoint (defaults to `['ms', 'en']`). */
    languages?: readonly ('ms' | 'en')[];
    defaultVoice?: string;
    headers?: Record<string, string>;
    /** Injectable fetch function for Node/browser/unit testing (defaults to `globalThis.fetch`). */
    fetcher?: FetchLike;
    /** Decoder converting raw WAV bytes to `SpeechAsset`. */
    decodeWav: (bytes: Uint8Array) => SpeechAsset | null;
}
/**
 * Creates a `SpeechProvider` backed by a dynamic/external TTS endpoint (zero bundled weights).
 * Supports Malay (`ms`) and English (`en`) out of the box and decodes returned WAV audio into PCM.
 */
export declare function createRemoteTtsProvider(config: RemoteTtsConfig): SpeechProvider;
/** Word-level timing supplied by an external TTS or ASR/AI transcription backend. */
export interface WordTiming {
    text: string;
    start: number;
    end: number;
}
/** Timed subtitle cue produced by an external AI/ASR `SubtitleProvider` or TTS backend. */
export interface AudioSubtitleCue {
    start: number;
    end: number;
    text: string;
    words?: readonly WordTiming[];
}
export interface SubtitleTranscribeRequest {
    audio?: Float32Array;
    sampleRate?: number;
    script?: string;
    lang?: VoiceLang | string;
}
/** Pure socket for external AI transcription / forced alignment (Whisper, Gemini, TTS aligner). */
export interface SubtitleProvider {
    id: string;
    probe?(): boolean | Promise<boolean>;
    transcribe(request: SubtitleTranscribeRequest): Promise<AudioSubtitleCue[]>;
}
export declare class SubtitleRegistry {
    private readonly providers;
    register(provider: SubtitleProvider): void;
    get(id: string): SubtitleProvider | undefined;
    ids(): string[];
}
