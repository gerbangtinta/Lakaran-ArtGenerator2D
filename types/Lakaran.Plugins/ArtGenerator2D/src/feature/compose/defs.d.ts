/**
 * Every node definition the model knows about, for the card model and the layout.
 *
 * A layout that cannot measure a node draws it at the wrong height and the rows collide. This table
 * must contain every domain the editor offers.
 */
import type { NodeDef } from '@lakaran/graph';
export declare const MODEL_NODE_DEFS: Record<string, NodeDef>;
