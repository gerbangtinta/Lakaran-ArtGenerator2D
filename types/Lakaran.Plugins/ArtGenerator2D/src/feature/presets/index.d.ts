/**
 * Starter compositions.
 *
 * A preset is a graph, not a class. Loading one replaces the project's graph, so it can be edited,
 * wired differently and saved like anything else. Every preset is data, which is why the tests can
 * evaluate all of them without a browser.
 */
import { type ImageGraph } from '@lakaran/image';
import type { LartAsset } from '../project/schema';
export interface Preset {
    id: string;
    name: string;
    width: number;
    height: number;
    graph: ImageGraph;
    /** Pictures the preset carries with it, such as a recipe's placeholders. */
    assets?: Record<string, LartAsset>;
}
export declare const PRESETS: readonly Preset[];
export declare const VFX_PRESETS: readonly Preset[];
export declare const FILMIC_PRESETS: readonly Preset[];
/**
 * Everything the picker offers: compositions, designed posters, infographics and slides, filmic shot recipes, a worked
 * example for each family of nodes, and the particle presets.
 */
export declare const ALL_PRESETS: readonly Preset[];
export { WORKED_EXAMPLES, type WorkedExample } from './worked';
export declare function presetById(id: string): Preset | undefined;
/** A deep copy, so editing a loaded preset never mutates the catalogue. */
export declare function clonePreset(preset: Preset): Preset;
