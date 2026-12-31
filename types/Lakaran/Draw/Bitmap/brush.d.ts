/**
 * What a brush leaves behind, as numbers: where each dab of a stroke lies and how large it is, and which pixels a bucket
 * of paint reaches. A host puts the pixels down.
 */
export interface Touch {
    x: number;
    y: number;
    /** How hard the pen presses, 0 to 1. A mouse presses fully. */
    pressure: number;
}
export interface Dab {
    x: number;
    y: number;
    radius: number;
}
export interface Brush {
    /** In pixels of the drawing. */
    radius: number;
    /** 0 follows the hand exactly; towards 1 the line trails it and comes out steadier. */
    steady: number;
    /** The part of the size a pen that hardly presses leaves, 0 to 1. 1 ignores the pressure. */
    thin: number;
}
/** Turns the touches of one stroke into dabs, as they come. */
export declare function createStroke({ radius, steady, thin }: Brush): {
    to(touch: Touch): Dab[];
    end(): Dab[];
};
/** Pixels as a canvas gives them: red, green, blue and alpha in turn. */
export interface Pixels {
    width: number;
    height: number;
    data: Uint8ClampedArray;
}
/**
 * The pixels joined to one that look like it, as 1 in a mask, or null when it lies outside. `tolerance` is how far each
 * of the four numbers may be off, 0 to 255: what is see-through is alike whatever colour it hides.
 */
export declare function floodMask({ width, height, data }: Pixels, x: number, y: number, tolerance: number): Uint8Array | null;
/** The pixels next to a mask, `by` rings of them, marked 2: where paint goes in beneath the soft edge of a line. */
export declare function withRim(mask: Uint8Array, width: number, by: number): Uint8Array;
