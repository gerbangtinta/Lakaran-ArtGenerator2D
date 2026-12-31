/**
 * Lip sync: a voice as PCM, and its words where they are known, into mouth cues.
 *
 * Where the text is known, its sounds are laid in order over the stretches of the recording that have sound in them. Where
 * it is not (an imported recording), each moment is guessed from how the sound is spread over low, middle and high pitch,
 * which tells open from closed and round from wide, and no more than that.
 */
export type LipShape = 'rest' | 'm' | 'a' | 'e' | 'i' | 'o' | 'u' | 'f' | 'l' | 's';
export interface LipCue {
    time: number;
    shape: LipShape;
}
interface Sound {
    shape: LipShape;
    /** Vowels take longer than the consonants round them. */
    long: number;
}
/** The mouth shapes of a text in Malay or English, in order, from its letters. */
export declare function soundsOf(text: string): Sound[];
/** Mouth cues for a recording. A shape is given where it changes, and the mouth rests where nothing is heard. */
export declare function lipSync(samples: Float32Array, rate: number, text?: string): LipCue[];
export {};
