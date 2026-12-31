/**
 * Zero-cost deterministic pre-checks for the P5 iterative feedback loop.
 *
 * Runs BEFORE any VLM/critic API call to catch mechanical faults instantly:
 *   1. Unsolicited camera zoom or cyclic transform scale pulsing (`findZoomDrift`).
 *   2. Per-frame subject scale jump / AI re-normalization drift across ordered frames (`detectScaleJump`).
 *   3. Silhouette boundary compliance (`silhouetteIoU`).
 *   4. Rig bone angle limit violations (`detectJointLimitViolations`).
 *   5. Blocking proxy layers leaking into final delivery (`detectProxyLeaks`).
 */
import type { FramePlan, Rect } from '@lakaran/compositor';
import type { SheetCheckReport } from '@lakaran/draw-bitmap';
import { type ImageGraph } from '@lakaran/image';
export type DeterministicFaultKind = 'zoom-drift' | 'scale-jump' | 'silhouette-iou' | 'joint-limit' | 'proxy-leak' | 'sheet-enclosed' | 'sheet-stray' | 'sheet-floor' | 'sheet-color' | 'overexposure' | 'fake-silhouette' | 'slideshow-static' | 'raw-synth-audio' | 'plain-particles';
export interface DeterministicFault {
    kind: DeterministicFaultKind;
    severity: 'error' | 'warning';
    message: string;
    nodeId?: string;
    frame?: number;
    value?: number;
}
/**
 * Computes Intersection-over-Union (IoU ∈ [0, 1]) between an expected Stage 2 silhouette alpha mask
 * and a generated Stage 4 frame mask (`value > 0` is inside the silhouette).
 */
export declare function silhouetteIoU(expectedMask: Uint8Array, actualMask: Uint8Array): number;
/**
 * Detects sudden subject bounding-box scale jumps across consecutive frames (the classic Gen-AI
 * "auto-normalize / zoom in-and-out" artifact).
 */
export declare function detectScaleJump(boxes: readonly (Rect | null)[], maxScaleRatio?: number): DeterministicFault[];
/** Detects any `rig-bone` whose static angle sits outside its declared `[minAngle, maxAngle]` limits. */
export declare function detectJointLimitViolations(graph: ImageGraph): DeterministicFault[];
/** Detects any `blocking` proxy layers still present in a plan meant for final output. */
export declare function detectProxyLeaks(plan: FramePlan): DeterministicFault[];
/** Converts an S2 `SheetCheckReport` into feedback-loop `DeterministicFault` records. */
export declare function detectSheetIssues(report: SheetCheckReport): DeterministicFault[];
/**
 * Detects unsafe exposure, bloom, or additive light stacking that clips bright highlights to white.
 */
export declare function detectOverexposure(graph: ImageGraph): DeterministicFault[];
/**
 * Detects crude hand-drawn dark `path`/`shape` blobs placed over a `picture` to fake silhouettes
 * instead of extracting a real alpha mask and using the `silhouette` node (`unify: 1`).
 */
export declare function detectFakeSilhouetteBlobs(graph: ImageGraph): DeterministicFault[];
/**
 * Detects video graphs that degenerate into a flat slideshow (a static picture with no parallax depth,
 * no character/cloth/water/particle motion, and no animated camera pan/drift).
 */
export declare function detectSlideshowStatic(graph: ImageGraph, isVideo?: boolean): DeterministicFault[];
/**
 * Flags raw default synth `music` nodes when neither an acoustic/Nusantara preset (`mood >= 3`),
 * recorded soundfont (`instrument > 0`), `audio-ambience`, nor `audio-filter` is used.
 */
export declare function detectRawSynthAudio(graph: ImageGraph): DeterministicFault[];
/**
 * Flags raw `emitter`/`burst` nodes left as harsh default circles (no colour ramp, no fadeIn,
 * and no custom sprite texture).
 */
export declare function detectPlainParticles(graph: ImageGraph): DeterministicFault[];
export interface DeterministicCheckOptions {
    width?: number;
    height?: number;
    duration?: number;
    allowCameraIds?: readonly string[];
    allowTransformIds?: readonly string[];
    /** When true (default), flags any blocking proxy layer left in the evaluated plan. */
    checkProxyLeaks?: boolean;
    /** When true (default), runs design guardrails (overexposure, fake silhouettes, slideshow, raw synth audio). */
    checkDesignGuardrails?: boolean;
    /** Hint that the graph is intended as a video rather than a still poster. */
    isVideo?: boolean;
    /** Optional ordered per-frame subject boxes to test for AI scale-normalization drift. */
    subjectBoxes?: readonly (Rect | null)[];
    maxScaleRatio?: number;
    /** Optional expected/actual silhouette masks to verify boundary adherence. */
    silhouetteCheck?: {
        expected: Uint8Array;
        actual: Uint8Array;
        minIoU?: number;
    };
    /** Optional S2 sprite-sheet QA report to include in deterministic pre-checks. */
    sheetCheck?: SheetCheckReport;
}
/** Runs all zero-cost deterministic checks on a graph before paying for visual AI review. */
export declare function runDeterministicChecks(graph: ImageGraph, options?: DeterministicCheckOptions): DeterministicFault[];
