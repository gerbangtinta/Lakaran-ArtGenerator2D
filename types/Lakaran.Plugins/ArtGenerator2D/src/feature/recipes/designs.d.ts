/**
 * The designed recipes: posters, infographics and slides.
 *
 * Each is a finished layout on a grid, with shared text styles, embedded placeholder pictures and
 * named slots. Its sample words say what belongs in each box instead of pretending to be a result,
 * so a recipe left half-filled never passes for a finding. Restyle a whole recipe through its
 * `ts-*` style nodes; replace a picture by putting a real one under the same asset id.
 */
import type { LartAsset } from '../project/schema';
import { type RecipeSlot } from './board';
import type { ImageGraph } from '@lakaran/image';
export type DesignKind = 'poster' | 'infographic' | 'slide';
export interface DesignRecipe {
    id: string;
    name: string;
    width: number;
    height: number;
    graph: ImageGraph;
    assets: Record<string, LartAsset>;
    kind: DesignKind;
    style: 'conference' | 'pitch' | 'magazine' | 'bento' | 'timeline' | 'figure-slide';
    summary: string;
    slots: RecipeSlot[];
}
/** Every designed recipe, in the order the picker and the cookbook list them. */
export declare const DESIGN_RECIPES: readonly DesignRecipe[];
