/**
 * Pure-kernel graph validator (`validateGraph`).
 *
 * Catches structural and authoring mistakes (unknown node types, duplicate IDs, dangling edges,
 * unknown input slots, unknown parameter names, non-event cycles, and missing picture asset IDs)
 * without DOM, GPU, or plugins, so both tests and AI agents get immediate actionable diagnostics.
 */
import type { NodeDef, NodeGraph } from './types';
export type GraphIssueKind = 'duplicate-id' | 'unknown-type' | 'dangling-edge' | 'unknown-slot' | 'unknown-param' | 'cycle' | 'missing-asset';
export interface GraphValidationIssue {
    kind: GraphIssueKind;
    nodeId?: string;
    message: string;
}
export interface ValidateGraphOptions {
    /** Known embedded/host asset IDs; when provided, `picture` nodes referencing unknown IDs are flagged. */
    assets?: ReadonlySet<string>;
}
/** Validates a NodeGraph against a NodeDef registry and returns all detected issues. */
export declare function validateGraph(graph: NodeGraph, defs: Readonly<Record<string, NodeDef<string, string, string>>>, options?: ValidateGraphOptions): GraphValidationIssue[];
