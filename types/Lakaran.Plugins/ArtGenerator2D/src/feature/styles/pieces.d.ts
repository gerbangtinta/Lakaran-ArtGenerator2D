/** Takes a drawing apart into its top-level elements. */
/** The top-level elements of an SVG fragment, in the order they are drawn. */
export declare function piecesOf(svg: string): string[];
export declare const isText: (piece: string) => boolean;
/** The faint copy under a card that stands for its shadow. */
export declare const isSoftShadow: (piece: string) => boolean;
