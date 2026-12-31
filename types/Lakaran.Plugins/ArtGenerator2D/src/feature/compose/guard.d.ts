/**
 * Anti-zoom graph guard — catches and removes unsolicited camera zoom or cyclic scale pulsing
 * authored by generative models unless explicitly allowlisted for a shot.
 *
 * Pure logic over `ImageGraph`: deterministic, no DOM, no GPU.
 */
import type { ImageGraph } from '@lakaran/image';
export type ZoomDriftKind = 'camera-zoom' | 'scale-pulse';
export interface ZoomDriftFinding {
    kind: ZoomDriftKind;
    nodeId: string;
    param: 'zoom' | 'scaleX' | 'scaleY';
    sourceId: string;
    min: number;
    max: number;
}
export interface ZoomGuardOptions {
    /** Timeline span sampled when checking whether a bound animation actually varies (seconds). */
    duration?: number;
    /** Number of evenly spaced sample points across `[0, duration]`. */
    samples?: number;
    /** Minimum value range (`max - min`) treated as animated zoom/scale drift. */
    tolerance?: number;
}
export interface ClampZoomOptions extends ZoomGuardOptions {
    /** Camera node ids permitted to animate `zoom`. */
    allowCameraIds?: readonly string[];
    /** Transform node ids permitted to animate `scaleX` / `scaleY`. */
    allowTransformIds?: readonly string[];
    /** When true (default), resets a clamped camera node's static `zoom` param to `1`. */
    resetZoom?: boolean;
}
/**
 * Inspects a graph for animated `camera.zoom` bindings and cyclic (`oscillate`) `transform.scaleX/Y`
 * pulsing. Static constants and flat curves (`max - min <= tolerance`) are not flagged.
 */
export declare function findZoomDrift(graph: ImageGraph, options?: ZoomGuardOptions): ZoomDriftFinding[];
/**
 * Returns a new graph with unsolicited camera zoom and cyclic transform scale bindings disconnected.
 * Nodes listed in `allowCameraIds` or `allowTransformIds` are left untouched.
 */
export declare function clampUnsolicitedZoom(graph: ImageGraph, options?: ClampZoomOptions): {
    graph: ImageGraph;
    removed: ZoomDriftFinding[];
};
