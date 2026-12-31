/**
 * Worked examples: one small film for each family of nodes. Between them and the other recipes every node there is gets
 * used at least once, wired the way it is meant to be, so a node nobody can find an example of does not exist.
 */
import type { ImageGraph } from '@lakaran/image';
import { placeholderAsset } from '../recipes';
export interface WorkedExample {
    id: string;
    name: string;
    /** What it shows, for whoever looks for an example. */
    summary: string;
    width: number;
    height: number;
    graph: ImageGraph;
    assets?: Record<string, ReturnType<typeof placeholderAsset>>;
}
export declare const WORKED_EXAMPLES: readonly WorkedExample[];
