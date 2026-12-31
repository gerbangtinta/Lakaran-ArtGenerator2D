/**
 * Deterministic natural ambience & foley synthesis for `@lakaran/audio`.
 *
 * Zero dependencies, zero bundled audio files, 100% seeded pure TypeScript:
 * - `0` **Sarawak River**: gentle flowing water current with lapping eddies and soft ripple shimmer.
 * - `1` **Rainforest Dusk**: warm canopy breeze + rhythmic Borneo evening cicada bed & distant calls.
 * - `2` **Night Wind**: open highland breeze sweeping gently across ridges and suspension bridges.
 * - `3` **Lantern Hearth**: quiet longhouse (*ruai*) evening air with soft crickets & warm lantern glow.
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const AUDIO_AMBIENCE_TYPE = "audio-ambience";
export declare const AMBIENCE_MODE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Sarawak River";
}, {
    readonly value: 1;
    readonly label: "Rainforest Dusk";
}, {
    readonly value: 2;
    readonly label: "Night Wind";
}, {
    readonly value: 3;
    readonly label: "Lantern Hearth";
}];
export declare const AUDIO_AMBIENCE_NODE_DEF: NodeDef<typeof AUDIO_AMBIENCE_TYPE, 'audio'>;
/** Evaluates an `audio-ambience` node into deterministic mono samples. */
export declare function evaluateAmbience(node: GraphNode, sampleRate?: number, duration?: number): Float32Array;
