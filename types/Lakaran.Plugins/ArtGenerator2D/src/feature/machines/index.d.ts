/**
 * Machines that run, cut open: gears that mesh, a belt, an engine, and turbines. A host asks for one with
 * `lakaran:machine`, names the parts it will label and when, and lays the nodes that come back into its graph.
 * What people call them in a script is the host's to know.
 */
import type { Card } from '../cards';
import { type Blueprint } from './kit';
import type { MachineFrame, MachineReply } from './types';
export interface Machine {
    id: string;
    /** Its name in a menu. */
    label: string;
    /** The parts a label can name. */
    parts: readonly string[];
    /** The ways it can be laid out: across for a wide frame, down for a tall one. */
    prints(frame: MachineFrame): Blueprint[];
}
export declare const MACHINES: readonly Machine[];
export declare const machineNamed: (id: string) => Machine | undefined;
/** Draws a machine a host asked for by name: laid out the way that holds the most of its labels, and then the largest. */
export declare function machineFor(id: string, frame: MachineFrame): MachineReply;
export declare const MACHINE_CARD: Card;
export { MACHINE_NODE_DEFS, MACHINE_TYPE } from './Nodes';
export type { LabelPlace, LabelRequest, MachineFrame, MachineReply, MachineSettings } from './types';
