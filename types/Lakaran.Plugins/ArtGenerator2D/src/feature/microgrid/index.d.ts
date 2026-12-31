/**
 * Microgrid Analyzer (P11) — Iteration-Only Spatial Diagnostic Overlay.
 *
 * Strictly temporary: applied ONLY during the iterative AI feedback loop to enforce placement
 * segmentation and focused revisions, NEVER written into `.lart` graphs and NEVER baked into final
 * rendered exports.
 *
 * Two-level spatial grid:
 *   - Level 1 (Coarse): whole-frame grid (default 8×6, configurable e.g. 12×8) computing per-cell
 *     occupancy, subject/text overlap collisions, safe empty zones, out-of-bounds alerts, and
 *     contrast/edge density.
 *   - Level 2 (Focused mode): 4×4 sub-grid ROI crop around a failing coarse cell ID (e.g. `C3` →
 *     `C3.A1`..`C3.D4`) or explicit pixel rect, plus a deterministic suggested shift vector to clear
 *     overlapping placements.
 */
import { type FrameOp, type FramePlan, type Rect } from '@lakaran/compositor';
/** Reserved layer id for transient review overlays — never persisted in `.lart` or final renders. */
export declare const MICROGRID_OVERLAY_NODE_ID = "__microgrid_diagnostic__";
export type MicrogridRole = 'background' | 'subject' | 'text' | 'fx' | 'proxy';
export interface MicrogridCell {
    id: string;
    col: number;
    row: number;
    rect: Rect;
    /** Fraction of cell area covered by non-background ops (`0..1`). */
    occupancy: number;
    /** Normalized edge/contrast density (`0..1`), computed from RGBA pixels when supplied or op contrast. */
    edgeDensity: number;
    /** Mean luminance (`0..1`) within this cell. */
    meanLuminance: number;
    roles: MicrogridRole[];
    layerIds: string[];
    hasCollision: boolean;
    safeZone: boolean;
}
export interface MicrogridCollision {
    cellId: string;
    textLayerId: string;
    subjectLayerId: string;
    overlapRatio: number;
}
export interface MicrogridOutOfBounds {
    layerId: string;
    name: string;
    overflowPx: number;
}
export interface MicrogridReport {
    mode: 'coarse' | 'focused';
    /** Parent coarse cell ID when `mode === 'focused'` (e.g. `'C3'`). */
    parentCellId?: string;
    frameWidth: number;
    frameHeight: number;
    roi: Rect;
    cols: number;
    rows: number;
    cells: MicrogridCell[];
    collisions: MicrogridCollision[];
    safeZones: string[];
    outOfBounds: MicrogridOutOfBounds[];
    /** Suggested `(dx, dy)` shift in pixels to move a colliding element toward the nearest safe zone. */
    suggestedShift?: {
        dx: number;
        dy: number;
        targetCellId: string;
    };
}
export interface MicrogridOptions {
    cols?: number;
    rows?: number;
    /** Optional rendered frame RGBA buffer (`plan.width × plan.height × 4`) for pixel Sobel edge density. */
    pixels?: Uint8ClampedArray;
    /** Optional prefix for focused sub-cells (e.g. `'C3'`). */
    prefix?: string;
}
export declare function cellIdFor(col: number, row: number, prefix?: string): string;
/** Extracts an axis-aligned bounding box and semantic role for any `FrameOp`. */
export declare function opBounds(op: FrameOp, frameWidth: number, frameHeight: number): {
    rect: Rect;
    role: MicrogridRole;
    luma: number;
} | null;
/** Level 1: Whole-frame coarse Microgrid analysis (default 8×6; use `12×8` for dense layouts). */
export declare function analyzeMicrogrid(plan: FramePlan, options?: MicrogridOptions): MicrogridReport;
/**
 * Level 2 (Focused Mode): Subdivides a specific coarse cell ID (e.g. `'C3'`) or custom pixel ROI
 * into a high-precision `4×4` sub-grid (`C3.A1`..`C3.D4`) for targeted revisions.
 */
export declare function analyzeFocusedRoi(plan: FramePlan, target: string | Rect, options?: MicrogridOptions & {
    coarseReport?: MicrogridReport;
    padPx?: number;
}): MicrogridReport;
/**
 * Produces a **transient** review-only `FramePlan` with the Microgrid drawn as a tagged `proxy`
 * overlay layer. Never mutates `plan`, never enters `.lart`, and is stripped by `stripProxyLayers`.
 */
export declare function withTemporaryMicrogridOverlay(plan: FramePlan, report: MicrogridReport): FramePlan;
/** Standalone SVG representation of a Microgrid report for CLI critic inspection (never baked). */
export declare function renderMicrogridSvgOverlay(report: MicrogridReport): string;
export interface MicrogridDiagnosticBundle {
    coarse: MicrogridReport;
    focused: MicrogridReport | null;
    svgOverlay: string;
}
/**
 * Creates a drop-in `buildDiagnostic` hook for P5's `runFeedbackLoop`.
 * Automatically performs Level-1 coarse analysis and zooms into Level-2 focused `4×4` mode on the
 * first colliding cell, while leaving the project `.lart` and final exports 100% grid-free.
 */
export declare function createMicrogridDiagnosticHook(options?: {
    cols?: number;
    rows?: number;
    focusCols?: number;
    focusRows?: number;
}): (frames: readonly FramePlan[]) => MicrogridDiagnosticBundle | null;
