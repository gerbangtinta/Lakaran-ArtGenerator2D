/** Numbers from 0 to 1 that are the same on every run (mulberry32), so an effect can be drawn again exactly. */
export declare function seeded(seed: number): () => number;
/** A seed that is the same for the same words. */
export declare function seedOf(...parts: ReadonlyArray<string | number>): number;
