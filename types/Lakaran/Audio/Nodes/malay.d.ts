/**
 * Malay text into the phonemes Tiny-TTS was trained on, with the English words inside it told apart.
 *
 * A port of `tinytts/g2p_ms.py` of Scicom-intl/Tiny-TTS (Apache-2.0). Numbers, money, times and short forms
 * are written out, every word is given a language, and Malay words are read by rule. English words are handed
 * back to the caller, because reading those takes a dictionary.
 */
/** `en-my` is Manglish: English and Malay in one sentence. */
export type MalayLang = 'ms' | 'en-my';
/** The lists published beside the model, too long to keep in code. Each may be empty; the rules then guess more. */
export interface MalayLexicon {
    /** The most frequent English words. */
    common: ReadonlySet<string>;
    /** Rarer English words that a dictionary vouches for. */
    more: ReadonlySet<string>;
    /** Every word the English pronouncing dictionary holds. */
    english: {
        has(word: string): boolean;
    };
    /** Malay words that never turn up in English text. */
    malay: ReadonlySet<string>;
    /** Words a large corpus leaves no doubt about. */
    sure: ReadonlyMap<string, 'ms' | 'en'>;
}
export declare const EMPTY_LEXICON: MalayLexicon;
/** A whole number under 10^12 in Malay words. */
export declare function malayNumber(value: number): string;
/** Numbers, money, times, short forms and `budak2` written out as words. */
export declare function malayWords(text: string, lang?: MalayLang, lexicon?: MalayLexicon): string;
/** One Malay word as phonemes. A name keeps its final open a: Melaka, but saya ends in a schwa. */
export declare function malaySounds(written: string, name?: boolean): string;
export type WordTag = 'ms' | 'en' | 'mix' | 'abc' | 'hush' | 'punct';
/** The language of each word. One that both languages know follows its neighbours, then the rest of the sentence. */
export declare function languagesOf(words: readonly string[], lang: MalayLang, lexicon?: MalayLexicon): WordTag[];
/** A stretch of the text: phonemes ready to speak, or an English word still to be read. */
export type MalayPart = {
    sounds: string;
} | {
    english: string;
    before: string;
    after: string;
};
/** Text into parts to join with a space, except that punctuation closes up to what it follows. */
export declare function malayParts(text: string, lang: MalayLang, lexicon?: MalayLexicon): MalayPart[];
/** The parts as one line, with `read` saying the English words. */
export declare function malayLine(parts: readonly MalayPart[], read: (word: string) => string): string;
