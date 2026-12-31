/**
 * Physical-modeled Borneo & Nusantara acoustic instruments for `@lakaran/audio`.
 *
 * Pure deterministic TypeScript (zero dependencies, zero bundled weights, seeded PCG32/hash PRNG):
 * - **Sape** (Sarawakian Orang Ulu boat lute): carved hollow meranti boat-body resonance (~235 Hz &
 *   ~570 Hz), continuous rhythmic open drone string (*tali pengiring*), Kenyah/Kayan pentatonic
 *   melody with rattan-fret hammer-on slides and warm thumb pluck — distinct from Western guitar.
 * - **Gambus** (Malay/Nusantara vaulted lute): double-course unison-detuned paired strings (±3.2 c),
 *   crisp plectrum (kuku) transient, vaulted pear-body formants (~340 / ~880 / ~1750 Hz), punchy
 *   woody decay, and Hijaz / Asli modal phrases with getar and lenggok trills.
 * - **Suling** (bamboo flute): airy breath chiff, warm flute harmonics, delayed gentle vibrato.
 * - **Tawak & Rebana**: inharmonic Sarawak bronze gong bloom & Malay frame-drum pulse.
 */
export type AcousticInstrumentId = 'sape' | 'gambus' | 'suling' | 'tawak' | 'rebana';
/**
 * Pure deterministic Schroeder wooden-hall / longhouse reverb (4 parallel combs + 2 series allpasses).
 */
export declare function applyRoomReverb(input: Float32Array, sampleRate: number, amount?: number): Float32Array;
/**
 * Synthesizes a single **Sarawakian Sape** note modeled from UNIMAS/UiTM acoustic measurements
 * (Hamdan et al. 2023; Sudom & Naili 2022; Musib 2016):
 * - Crystalline thin-wire harmonic modal bank (1st–10th partials with wire stiffness dispersion) —
 *   pure singing harp/bell-like Borneo timbre, NEVER an acoustic guitar Karplus-Strong pluck.
 * - Soft fleshy thumb-pad onset (~8 ms rounded bloom) with long shimmering sustain.
 * - Subtle bamboo/beeswax (*udep*) fret micro-rattle & smooth hammer-on / pull-off glide.
 * - Open-back carved meranti body shaping (zero boomy guitar Helmholtz bass).
 */
export declare function renderSapeNote(hz: number, durationSec: number, sampleRate: number, gain?: number, seed?: number, slideFromHz?: number): Float32Array;
/**
 * Synthesizes a single **Malay Gambus** note: paired double-course unison-detuned strings (±4.2 c),
 * crisp plectrum (*kuku / risha*) transient, vaulted pear-shaped body formants (~360 / ~940 / ~1950 Hz),
 * and drier, punchier woody decay distinct from Sape's singing sustain.
 */
export declare function renderGambusNote(hz: number, durationSec: number, sampleRate: number, gain?: number, seed?: number, slideFromHz?: number): Float32Array;
/** Synthesizes a breathy bamboo **Suling / Seruling** flute note with chiff attack & gentle vibrato. */
export declare function renderSulingNote(hz: number, durationSec: number, sampleRate: number, gain?: number, seed?: number, slideFromHz?: number): Float32Array;
/** Synthesizes a resonant Sarawak **Tawak** bronze gong hit with inharmonic metallic bloom. */
export declare function renderTawakGong(rootHz: number, durationSec: number, sampleRate: number, gain?: number): Float32Array;
/** Synthesizes a Malay **Rebana** frame-drum hit (`dung` low membrane or `tak` rim slap). */
export declare function renderRebanaHit(kind: 'dung' | 'tak', sampleRate: number, gain?: number, seed?: number): Float32Array;
export interface EnsembleScoreOptions {
    mode: 'sape' | 'gambus' | 'sape-suling' | 'nusantara';
    tempo: number;
    rootHz: number;
    amplitude: number;
    seed: number;
    reverb: number;
    sampleRate: number;
    duration: number;
}
/**
 * Renders a deterministic, multi-section Sarawakian / Nusantara acoustic score.
 * Evolves naturally across sections over long durations (e.g. 3-minute film) rather than
 * repeating a static 4-bar sine loop.
 */
export declare function renderAcousticMusic(opts: EnsembleScoreOptions): Float32Array;
