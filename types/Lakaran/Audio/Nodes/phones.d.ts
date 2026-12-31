/**
 * Words into what a speech model reads.
 *
 * English comes in as ARPAbet, one symbol at a time (`HH AH0 L OW1 | ,`), and goes out as the IPA a model was
 * trained on. Malay is in `malay.ts`.
 */
/** `misaki` is what Kokoro and Kitten read; `espeak` is what Piper and Tiny-TTS read. */
export type PhoneStyle = 'misaki' | 'espeak';
/** ARPAbet symbols, with `|` between words and the punctuation as it is, into IPA. */
export declare function arpabetToIpa(symbols: string, style: PhoneStyle): string;
/** Whole sentences, joined up to `most` characters; one that is longer is cut between words. */
export declare function speechPieces(text: string, most: number): string[];
