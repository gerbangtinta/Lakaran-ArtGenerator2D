/**
 * Timed Subtitles & TTS/AI Karaoke Captions (`subtitle` node, Slice V5).
 *
 * Pure deterministic TypeScript:
 * - Full SRT & WebVTT parser and exporter (`parseSrt`, `formatSrt`, `parseVtt`, `formatVtt`).
 * - Auto-derives timed word & phrase cues from a wired `voice` node (Malay/English TTS script & rate)
 *   or host-supplied AI/TTS `WordTiming[]`, so subtitles stay 100% synced even when narration changes.
 * - Emits `on:word:<word>` and `on:cue:<index>` event timings (`wordEventsFromCues`) that plug directly
 *   into `compileVideoSchedule` for word-triggered vector animations and FX!
 */
import { type FrameOp, type Rgba, type TextStyle } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const SUBTITLE_TYPE = "subtitle";
export declare const SUBTITLE_VOICE_SLOT = "voice";
export interface SubtitleWord {
    text: string;
    start: number;
    end: number;
}
export interface SubtitleCue {
    start: number;
    end: number;
    text: string;
    words?: readonly SubtitleWord[];
}
export interface SubtitleVoiceContext {
    script: string;
    start: number;
    duration: number;
    rate: number;
    /** Optional word-level timestamps provided by a real TTS/ASR provider (`SpeechAsset.words`). */
    words?: readonly SubtitleWord[];
}
export declare const SUBTITLE_HIGHLIGHT_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Plain";
}, {
    readonly value: 1;
    readonly label: "Karaoke word highlight";
}, {
    readonly value: 2;
    readonly label: "Active word pop";
}];
export declare const SUBTITLE_NODE_DEF: NodeDef<typeof SUBTITLE_TYPE, 'text'>;
/** Parses standard SubRip (`.srt`) text into `SubtitleCue[]`. */
export declare function parseSrt(raw: string): SubtitleCue[];
/** Formats `SubtitleCue[]` into valid SubRip (`.srt`) text. */
export declare function formatSrt(cues: readonly SubtitleCue[]): string;
/** Parses standard WebVTT (`.vtt`) text into `SubtitleCue[]`. */
export declare function parseVtt(raw: string): SubtitleCue[];
/** Formats `SubtitleCue[]` into valid WebVTT (`.vtt`) text. */
export declare function formatVtt(cues: readonly SubtitleCue[]): string;
/** Parses SRT, WebVTT, or compact `start-end|text` lines into `SubtitleCue[]`. */
export declare function parseSubtitleCues(raw: string | undefined): SubtitleCue[];
/**
 * Deterministically builds timed phrase cues + word timings from a `voice` script (or from
 * host-supplied AI/TTS `WordTiming[]`). Groups words into chunks of at most `maxWordsPerCue`.
 */
export declare function cuesFromVoiceScript(script: string, options?: {
    start?: number;
    duration?: number;
    rate?: number;
    maxWordsPerCue?: number;
    words?: readonly SubtitleWord[];
}): SubtitleCue[];
/** Extracts normalized word & cue event timings for `compileVideoSchedule` (`on:word:<w>`, `on:cue:<idx>`). */
export declare function wordEventsFromCues(cues: readonly SubtitleCue[]): Array<{
    word: string;
    at: number;
    cueIndex: number;
}>;
/** Resolves effective cues for a `subtitle` node (manual text first, falling back to wired `voice`). */
export declare function resolveSubtitleCues(node: GraphNode, voice?: SubtitleVoiceContext): SubtitleCue[];
/** Evaluates a `subtitle` node at `time` into `FrameOp[]` (plain, karaoke highlight, or active word pop). */
export declare function evaluateSubtitle(node: GraphNode, time: number, styled?: {
    size: number;
    color: Rgba;
    style: TextStyle;
}, voice?: SubtitleVoiceContext): FrameOp[];
