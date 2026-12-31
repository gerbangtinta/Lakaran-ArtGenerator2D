/**
 * Model-agnostic Iterative Feedback Loop (P5).
 *
 * Works with any AI model (Gemini, Claude, Cendekia host, or CLI Nano Banana bridge):
 *   1. Optional plan review before drawing.
 *   2. Zero-cost deterministic pre-checks (anti-zoom clamp, proxy-leak strip, joint limits, IoU).
 *   3. Ordered multi-frame & `ai-source` visual scoring via pluggable `VisualCritic` (with an optional
 *      temporary diagnostic overlay hook ready for P11 Microgrid — never persisted into `.lart`).
 *   4. Targeted `RevisionPatch` repair for failing items only; keeps the highest-scoring graph,
 *      reverts any patch that lowers the score, and stops on target score (>= 9), 2 stagnant rounds,
 *      or round/cost budget cap.
 */
import type { FramePlan } from '@lakaran/compositor';
import { type RevisionPatch } from '@lakaran/generator';
import { type ImageGraph } from '@lakaran/image';
import { type DeterministicCheckOptions, type DeterministicFault } from './checks';
export interface CriticIssue {
    /** Node id or region label that fell short. */
    target: string;
    note: string;
}
export interface CriticReport {
    /** Overall quality score from 1 to 10. */
    score: number;
    /** Targeted issues to fix; empty when `score >= targetScore`. */
    issues: CriticIssue[];
    /** Optional API cost incurred by this review (in USD or abstract credit units). */
    cost?: number;
}
export interface CriticInput {
    round: number;
    graph: ImageGraph;
    /** Ordered sequence of sampled plans (never single-still only). */
    frames: FramePlan[];
    /** Optional temporary diagnostic metadata (e.g. P11 Microgrid report; never saved in `.lart`). */
    diagnostic?: unknown;
    /** Reference character sheets / assets to compare against. */
    references?: readonly string[];
    deterministicFaults: DeterministicFault[];
}
export type VisualCritic = (input: CriticInput) => Promise<CriticReport>;
export type PatchProposer = (input: {
    round: number;
    graph: ImageGraph;
    report: CriticReport;
    deterministicFaults: DeterministicFault[];
    revertedPrevious: boolean;
}) => Promise<{
    patch: RevisionPatch;
    cost?: number;
} | null>;
export interface FeedbackRoundRecord {
    round: number;
    score: number;
    deterministicFaults: DeterministicFault[];
    issues: CriticIssue[];
    action: 'accepted' | 'reverted' | 'passed' | 'stopped';
    cost: number;
}
export interface FeedbackLoopOptions extends DeterministicCheckOptions {
    /** Sample timestamps across the shot for ordered multi-frame motion scoring. */
    sampleTimes?: readonly number[];
    references?: readonly string[];
    /** Target quality score to pass (1..10, default 9). */
    targetScore?: number;
    /** Hard ceiling on refinement rounds (default 6). */
    maxRounds?: number;
    /** Stop after this many consecutive rounds with no score gain (default 2). */
    maxStagnantRounds?: number;
    /** Optional cost ceiling across review + patch calls. */
    maxCost?: number;
    /** Automatically clamp unsolicited zoom & strip proxy blocking nodes before critic calls. */
    autoFixMechanical?: boolean;
    /** Optional plan review hook run before drawing/scoring begins. */
    reviewPlan?: (graph: ImageGraph) => Promise<RevisionPatch | null>;
    /** Optional temporary diagnostic hook (e.g. P11 Microgrid Analyzer) — output is never saved to `.lart`. */
    buildDiagnostic?: (frames: readonly FramePlan[]) => unknown;
    critic: VisualCritic;
    proposePatch: PatchProposer;
}
export interface FeedbackLoopResult {
    graph: ImageGraph;
    bestScore: number;
    rounds: FeedbackRoundRecord[];
    totalCost: number;
    stoppedReason: 'passed' | 'stagnant' | 'budget' | 'max-rounds' | 'no-patch';
}
export declare function runFeedbackLoop(initialGraph: ImageGraph, options: FeedbackLoopOptions): Promise<FeedbackLoopResult>;
