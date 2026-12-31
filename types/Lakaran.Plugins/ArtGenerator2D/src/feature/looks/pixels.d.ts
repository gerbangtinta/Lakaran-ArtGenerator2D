/**
 * The tools every look is made with: planes of light, blurs, the way a picture runs, and light on a surface.
 *
 * Plain arithmetic on pixels with a seed for every random number: the same picture and the same stack of looks give the
 * same result on every computer, and a test needs no graphics card.
 */
export interface Picture {
    width: number;
    height: number;
    /** Red, green, blue and alpha, a byte each. */
    data: Uint8ClampedArray;
}
export type Plane = Float32Array;
/** A picture as three planes from 0 to 1, and what shows of it where it is not solid. */
export interface Colour {
    w: number;
    h: number;
    r: Plane;
    g: Plane;
    b: Plane;
    /** Left out for a solid picture. */
    a?: Plane;
}
export declare const clamp: (v: number, lo?: number, hi?: number) => number;
/** 0 up to `from`, 1 from `to` on, and a soft slope between. */
export declare function smooth(from: number, to: number, v: number): number;
/** The light of a colour as the eye weighs it. */
export declare const lightness: (r: number, g: number, b: number) => number;
/** The same row of numbers from 0 to 1 for the same seed, and quite another for the seed next to it. */
export declare const numbers: (seed: number) => (() => number);
export declare const blank: (w: number, h: number) => Colour;
export declare function planesOf({ width: w, height: h, data }: Picture): Colour;
export declare function pictureOf({ w, h, r, g, b, a }: Colour): Picture;
export declare function lightOf({ r, g, b }: Colour): Plane;
/** Three running means: close to a Gaussian, at a cost that does not grow with its width. */
export declare function blur(plane: Plane, w: number, h: number, sigma: number): Plane;
export declare const blurred: ({ w, h, r, g, b }: Colour, sigma: number) => Colour;
/**
 * A cut-out on a ground of its own colours. What does not show is black in most files, and a brush that reaches over the
 * edge would pick it up: a thin cloud got dark ends. Each hidden dot takes the colours that show nearest to it.
 */
export declare function onItsOwnGround(colour: Colour): Colour;
/** The picture at half its width and height, for work that wants no detail. */
export declare function halved(colour: Colour): Colour;
/** Grain about zero, a point apart from the next. */
export declare function grain(w: number, h: number, seed: number): Plane;
/** The tooth of a sheet of paper, about zero. */
export declare function paper(w: number, h: number, seed: number): Plane;
/**
 * Dabs of a brush this many pixels wide each way: every point takes the mean of the calmest of the wedges around it, so
 * edges stay where they are and small detail becomes one touch of colour. (A Kuwahara filter with eight wedges.)
 */
export declare function dabs(colour: Colour, brush: number): Colour;
export interface Flow {
    x: Plane;
    y: Plane;
}
/** Which way the picture runs at each point: along an edge, never across it. */
export declare function flowOf(light: Plane, w: number, h: number, sigma: number): Flow;
/** Smears planes along the flow, `reach` steps each way. */
export declare function along(planes: readonly Plane[], flow: Flow, w: number, h: number, reach: number): Plane[];
/** Pulls colours away from grey and light away from the middle, in place. */
export declare function vivid(colour: Colour, colourful: number, contrast: number): Colour;
/** Lights a surface of this height from the upper left, in place. */
export declare function lit(colour: Colour, height: Plane, depth: number, shine: number): Colour;
/** Dark lines where the picture changes, joined up along its own flow. 1 is ink. */
export declare function linesOf(colour: Colour, weight: number): Plane;
export interface Flat {
    colours: [number, number, number][];
    /** The colour each point takes, the runner-up, and how surely the first: 1 inside a patch, a half on its edge. */
    first: Uint8Array;
    second: Uint8Array;
    sure: Plane;
}
/** The picture's own few colours, and patches of them, none smaller than `least`, with edges drawn by a hand this steady. */
export declare function flatten(colour: Colour, count: number, steady: number, least: number, seed: number): Flat;
