/**
 * The nodes of the looks: each takes a picture in its `source` slot and gives a picture, so any one can follow any other.
 *
 * A look and its node are one thing, written once in the look's own file.
 */
import type { NodeDef } from '@lakaran/graph';
import type { LookType } from '../types';
/** Where the picture to be painted goes in: the slot a layer has for its own source. */
export declare const LOOK_SLOT = "source";
export declare const LOOK_NODE_DEFS: Record<LookType, NodeDef<LookType, "look">>;
