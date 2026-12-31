/**
 * Serializable sprite-sheet cutting & frame-loop authoring actions (S1).
 *
 * Outlines, enclosed-ground click points, sheet scale, row floor, and frame playback order live
 * as plain data (`SheetCutRecipe`) so any sheet cut can be re-run or adjusted without losing work.
 */
import { type PartSpec, type SheetSpot } from '@lakaran/draw-bitmap';
import type { Store } from './store';
export interface SheetCutRecipe {
    sourceAssetId: string;
    mode: 'grey' | 'key';
    cols: number;
    rows: number;
    scale: number;
    middle?: number;
    fps: number;
    enclosed: SheetSpot[];
    /** Cell playback order (cells can be dropped, reordered, or repeated). */
    order: number[];
    parts?: PartSpec[];
}
export declare function createSheetCutRecipe(sourceAssetId: string, options?: Partial<Omit<SheetCutRecipe, 'sourceAssetId'>>): SheetCutRecipe;
/** Updates a recipe's frame order (drop, repeat, or reorder cells) immutably. */
export declare function setSheetFrameOrder(recipe: SheetCutRecipe, order: readonly number[]): SheetCutRecipe;
/** Appends a user-clicked enclosed-ground point to a sheet recipe immutably. */
export declare function addSheetEnclosedPoint(recipe: SheetCutRecipe, point: SheetSpot): SheetCutRecipe;
export interface SheetFrameAsset {
    name: string;
    /** Encoded image `data:` URL (PNG/WebP/AVIF). */
    data: string;
    /** Frame dimensions in pixels. */
    width: number;
    height: number;
}
/**
 * Commits cut sprite-sheet frames as a looping `paint` layer in one undoable history step.
 * Returns the created layer node id and the registered frame asset ids.
 */
export declare function commitSheetAnimation(store: Store, name: string, frames: readonly SheetFrameAsset[], options?: {
    fps?: number;
    x?: number;
    y?: number;
    loop?: boolean;
}, message?: string): {
    layerId: string;
    paintId: string;
    assetIds: string[];
} | null;
