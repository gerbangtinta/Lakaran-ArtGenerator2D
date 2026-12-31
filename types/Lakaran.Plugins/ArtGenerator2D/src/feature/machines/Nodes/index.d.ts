/**
 * A machine as one node. Its numbers are the frame it is drawn for; its text is what it is, and after it, set apart by
 * semicolons, what numbers cannot say: `gears; teeth 12 24 36; label gear-1 168 40 2.4; style toon`.
 */
import type { GraphNode, NodeDef } from '@lakaran/graph';
import type { MachineFrame } from '../types';
export declare const MACHINE_TYPE = "machine";
export declare const MACHINE_NODE_DEFS: Record<typeof MACHINE_TYPE, NodeDef<typeof MACHINE_TYPE, 'card'>>;
/** The node a machine folds into. The host wires what lies under it. */
export declare function machineCard(machine: string, { id, box, unit, start, seconds, fps, fade, dark, colors, labels, settings, style }: MachineFrame): GraphNode;
/** What a card asks for. */
export declare function machineOf(node: GraphNode, under?: string): {
    machine: string;
    frame: MachineFrame;
};
