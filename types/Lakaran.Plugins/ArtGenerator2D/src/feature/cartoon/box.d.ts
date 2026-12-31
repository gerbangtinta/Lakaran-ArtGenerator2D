/** The box round everything that can be seen, or null for an empty picture. */
export declare function boxOf(alphaAt: (x: number, y: number) => number, w: number, h: number): {
    x0: number;
    y0: number;
    x1: number;
    y1: number;
} | null;
