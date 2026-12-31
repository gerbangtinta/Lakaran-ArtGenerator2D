/**
 * 4-Stage Human-Confirmed Storyboard workflow (P5).
 *
 * Enforces the production gate so expensive AI generation never runs until layout, character motion,
 * and asset/colour composition are each reviewed and explicitly confirmed by the user:
 *
 *   Stage 1: `blocking`   — Rough greyscale proxy blocking (posters, environments, shot framing).
 *   Stage 2: `silhouette` — Greyscale character silhouette animation (vector, rig, or bitmap paint).
 *   Stage 3: `placement`  — Real uploaded assets placed into blocks/silhouettes with light & grade.
 *   Stage 4: `generate`   — Final AI generation (Nano Banana, vector, or bitmap brush) & delivery.
 *
 * Every stage supports both manual graph edits and prompt-driven `RevisionPatch` iterations; editing
 * a stage clears its confirmation (and any downstream confirmations) until re-confirmed.
 */
import { type RevisionPatch } from '@lakaran/generator';
import { type ImageGraph } from '@lakaran/image';
import { type FramePlan } from '@lakaran/compositor';
import type { LartAsset } from '../project/schema';
export type StoryboardStage = 'blocking' | 'silhouette' | 'placement' | 'generate' | 'complete';
export type AnimationMethod = 'vector' | 'rig' | 'paint' | 'ai-fill';
export declare const GATED_STAGES: readonly ["blocking", "silhouette", "placement"];
export type GatedStage = (typeof GATED_STAGES)[number];
export interface StageRevision {
    stage: StoryboardStage;
    source: 'manual' | 'prompt';
    note: string;
    at: number;
}
export interface StoryboardState {
    id: string;
    prompt: string;
    width: number;
    height: number;
    stage: StoryboardStage;
    animationMethod: AnimationMethod;
    graph: ImageGraph;
    /** Uploaded user assets & reference character sheets available from Stage 1 onward. */
    assets: Record<string, LartAsset>;
    confirmed: Record<GatedStage, boolean>;
    history: StageRevision[];
}
export declare function createStoryboard(options: {
    id?: string;
    prompt: string;
    assets?: Record<string, LartAsset>;
    graph?: ImageGraph;
    width?: number;
    height?: number;
    animationMethod?: AnimationMethod;
}): StoryboardState;
/** Adds or replaces an uploaded reference/character asset without resetting confirmed stages unless requested. */
export declare function addStoryboardAsset(state: StoryboardState, assetId: string, asset: LartAsset): StoryboardState;
/** Applies a manual graph edit at the current stage, clearing confirmation for that stage & downstream. */
export declare function applyManualStageEdit(state: StoryboardState, graph: ImageGraph, note?: string): StoryboardState;
/** Applies a prompt-driven `RevisionPatch` at the current stage, protecting pinned user nodes. */
export declare function applyPromptStageRevision(state: StoryboardState, patch: RevisionPatch, note?: string): {
    state: StoryboardState;
    refused: string[];
};
/** Explicitly confirms the current gated stage and advances to the next stage. */
export declare function confirmStoryboardStage(state: StoryboardState, stage?: GatedStage): StoryboardState;
/** True only once Rough Blocking, Silhouette Animation, and Asset Placement & Grade are all confirmed. */
export declare function canGenerateFinal(state: StoryboardState): boolean;
/** Guards Stage 4 AI generation: throws cleanly if any human confirmation gate is still open. */
export declare function assertReadyForGeneration(state: StoryboardState): void;
/** Marks Stage 4 generation completed with the final graph. */
export declare function completeGeneration(state: StoryboardState, finalGraph: ImageGraph): StoryboardState;
/**
 * Evaluates a preview plan tailored to the active storyboard stage:
 * - `blocking`: shows greyscale proxy blocking shapes.
 * - `silhouette`: returns a flat greyscale silhouette pass (excluding blocking proxies).
 * - `placement` / `generate` / `complete`: strips all `blocking` proxy layers so final look & render are clean.
 */
export declare function previewPlanForStage(state: StoryboardState, time?: number): FramePlan;
/** Returns a graph copy with all `blocking` proxy nodes and their direct layers stripped for final delivery. */
export declare function stripBlockingNodes(graph: ImageGraph): ImageGraph;
