/**
 * The word lists behind the Malay phonemiser in `malay.ts`.
 *
 * Taken from `tinytts/g2p_ms.py` of Scicom-intl/Tiny-TTS (Apache-2.0), because a model speaks well only from
 * the phonemes it was trained on. Changed: put into TypeScript, sorted, and joined where two lists did one job.
 */
/** Common Malay words: Malay whatever the English lists say. */
export declare const MALAY: ReadonlySet<string>;
/** Easily taken for words with e taling, but their first e is a schwa. */
export declare const SCHWA_FIX: ReadonlySet<string>;
/** Malay words whose e is e taling. */
export declare const TALING: ReadonlySet<string>;
/** More words with e taling. Being here does not make a word Malay. */
export declare const TALING_MORE: ReadonlySet<string>;
export declare const MONTHS: ReadonlySet<string>;
export declare const PLACES: ReadonlySet<string>;
/** Also English words: Malay in a Malay line only. */
export declare const MALAY_LINE: ReadonlySet<string>;
export declare const NOT_MALAY: ReadonlySet<string>;
export declare const SINGLISH: ReadonlySet<string>;
/** English words that take Malay affixes and could be cut into Malay syllables. */
export declare const ENGLISH_STEMS: ReadonlySet<string>;
/** English words that open or end like a Malay one. */
export declare const LOOKS_MALAY: ReadonlySet<string>;
/** Roots that keep their e taling when an ending is added. */
export declare const ROOTS_WITH_E: ReadonlySet<string>;
export declare const INITIALS: ReadonlySet<string>;
export declare const NOT_INITIALS: ReadonlySet<string>;
/** The qualities of the e's of a word, in order. */
export declare const E_PATTERN: Readonly<Record<string, string>>;
/** As E_PATTERN, for the reading alone. */
export declare const E_MORE: Readonly<Record<string, string>>;
/** Particles and short words with a fixed reading. */
export declare const FIXED: Readonly<Record<string, string>>;
/** Whole words the rules read wrong. */
export declare const READ: Readonly<Record<string, string>>;
/** Short forms as typed in chats. */
export declare const SHORT: Readonly<Record<string, string>>;
/** Malay affixes around an English word. */
export declare const PREFIX_SOUND: Readonly<Record<string, string>>;
export declare const SUFFIX_SOUND: Readonly<Record<string, string>>;
/** The English letter names, with `{}` where the stress goes. */
export declare const LETTERS: Readonly<Record<string, string>>;
