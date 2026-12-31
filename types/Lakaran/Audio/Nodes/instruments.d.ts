/**
 * Music on recorded instruments. The kernel decides which notes are played when and mixes the recordings it is handed;
 * the host fetches and decodes them.
 *
 * The recordings are the FluidR3_GM soundfont (Frank Wen), rendered note by note by gleitz/midi-js-soundfonts under
 * Creative Commons Attribution 3.0. Films that use them must name it.
 */
import type { GraphNode } from '@lakaran/graph';
export interface Instrument {
    label: string;
    /** The General MIDI name the recordings are filed under. */
    file: string;
    /** Holds a note as long as it is played, and so is given long notes and a tune in place of plucked ones. */
    held: boolean;
}
/** In the order saved: `instrument` 1 is the first of these, and 0 is the built-in synth. */
export declare const INSTRUMENTS: readonly Instrument[];
export declare const INSTRUMENT_CHOICES: {
    value: number;
    label: string;
}[];
export declare const instrumentOf: (node: GraphNode) => Instrument | undefined;
/** Semitones over the root, four bars round, for Ambient (sus2), Cinematic (minor 9) and Bright (major 7). */
export declare function musicChords(mood: number): number[][];
export interface Note {
    time: number;
    /** MIDI number: 60 is middle C. */
    midi: number;
    gain: number;
    long: number;
}
/** What the instrument of a `music` node plays for so many seconds. */
export declare function musicNotes(node: GraphNode, seconds: number): Note[];
/** Lays the recordings of the notes over each other. A note with no recording is silent. */
export declare function mixNotes(notes: readonly Note[], recording: (midi: number) => Float32Array | undefined, rate: number, seconds: number, amplitude: number): Float32Array;
