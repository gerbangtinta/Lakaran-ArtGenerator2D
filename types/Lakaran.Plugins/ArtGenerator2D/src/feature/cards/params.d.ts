import type { GraphNode, NodeDef, NodeParamDef } from '@lakaran/graph';
/** When what a card stands for is on. */
export declare const CLOCK_PARAMS: readonly NodeParamDef[];
/** The film's colours, for what takes them. */
export declare const COLOR_PARAMS: readonly NodeParamDef[];
/** Reads a node's numbers, each the one its definition starts with where the node has none. */
export declare function numbersOf(def: NodeDef, node: GraphNode): (id: string) => number;
export declare const clockOf: (of: (id: string) => number) => {
    start: number;
    seconds: number;
};
export declare const colorsOf: (of: (id: string) => number) => {
    dark: boolean;
    colors: {
        ground: number;
        ink: number;
        accent: number;
        second: number;
    };
};
