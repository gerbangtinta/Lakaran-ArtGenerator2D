/** The skeletons of a graph, posed at a time: every bone with what it hangs on and the goal that pulls it. */
import { type GraphNode } from '@lakaran/graph';
import { type PosedBone, type Skeleton } from '@lakaran/rig';
import type { ImageGraph } from './Nodes';
export declare function skeletonAt(graph: ImageGraph, time: number): Skeleton;
/** The bones wired to a skin, in the order they were wired. */
export declare function bonesOf(graph: ImageGraph, skin: GraphNode, time: number): PosedBone[];
