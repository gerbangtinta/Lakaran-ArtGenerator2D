/**
 * Scenes drawn with the art generator's own nodes: particles, noise, blends and grades, and still shapes around
 * them. A frame goes in as plain values and nodes come out.
 */
/** What an effect is drawn for. */
export interface EffectFrame {
    /** Every node's id starts with it, so that many scenes can share one graph. */
    id: string;
    width: number;
    height: number;
    /** When the scene begins in the film and how long it lasts, in seconds. */
    start: number;
    seconds: number;
    /** The film camera's zoom at the scene's first frame and at its last. */
    zoom: readonly [number, number];
    /** The node that heads the film's picture so far, for the effect to go on from. */
    under?: string;
    dark: boolean;
    /** The film's colours as `0xrrggbb`, for an effect that takes them. */
    colors: Readonly<{
        ground: number;
        ink: number;
        accent: number;
        second: number;
    }>;
}
