/**
 * Every source family a layer can plug into, created in one place.
 */
import { type BitmapNodeType } from '@lakaran/draw-bitmap';
import type { GraphNode } from '@lakaran/graph';
export type SourceKind = BitmapNodeType | 'shape' | 'blocking' | 'lettering' | 'emitter' | 'lightning' | 'physics-body' | 'physics-joint' | 'mesh' | 'bone' | 'ik' | 'ai-source' | 'frame-sequence' | 'picture';
export declare const SOURCE_KINDS: {
    value: SourceKind;
    label: string;
}[];
export declare function createSourceNode(kind: SourceKind, id: string): GraphNode;
