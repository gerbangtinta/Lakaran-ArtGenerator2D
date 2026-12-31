/**
 * Designed recipes: posters, infographics and slides an agent fills instead of drawing from nothing.
 *
 * A recipe is a preset with a contract: named slots (the words and pictures to replace, with the room
 * each has) and embedded placeholder pictures. `board` is the small vocabulary they are written in,
 * exported so a host can build its own layout the same way.
 */
export { characterBudget, createBoard } from './board';
export type { Board, Box, Look, Params, RecipeSlot, TextSpec } from './board';
export { DESIGN_RECIPES } from './designs';
export type { DesignKind, DesignRecipe } from './designs';
export { placeholderAsset, placeholderChart, placeholderFlow, placeholderMark, placeholderPhoto, svgDataUrl, } from './placeholders';
export type { ChartKind, PlaceholderPalette } from './placeholders';
