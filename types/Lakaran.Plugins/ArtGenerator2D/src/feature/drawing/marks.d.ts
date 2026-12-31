/** The little arithmetic of marks written as SVG. */
/** Coordinates to a tenth of a pixel, which no eye can tell from more. */
export declare const n: (value: number) => string;
/** A colour part of the way from one six-digit hex colour to another. */
export declare function mix(from: string, to: string, share: number): string;
/** A colour kept as a number, as SVG writes it. */
export declare const css: (color: number) => string;
