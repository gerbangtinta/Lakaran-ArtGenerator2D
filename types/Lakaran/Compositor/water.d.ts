/**
 * Still or running water: what stands above the waterline, turned upside down below it and pulled about by ripples.
 *
 * The mirror image is made of copies of the layers themselves, bent point by point, and two masks: they keep
 * them under the waterline and thin them out in the troughs of the ripples, a sun or a figure much and the sky a little. So a renderer needs nothing new to draw water. Ripples
 * are small at the waterline, which is far away, and grow towards the viewer, which is also the way they run.
 */
import type { FrameLayer } from './plan';
export interface WaterLook {
    /** The waterline: everything is mirrored about it. */
    waterY: number;
    /** How long the mirror image is against what it mirrors. */
    length: number;
    /** How far ripples pull the image to the side at the bottom of the frame, in pixels. */
    ripple: number;
    /** How high a ripple is at the bottom of the frame, in pixels. */
    size: number;
    /** Ripples a second. */
    speed: number;
    /** 0 leaves the image whole, 1 leaves only thin streaks of it. */
    breakup: number;
    opacity: number;
    blur: number;
}
/**
 * The mirror image of `layers` in the water, bottom first, to be laid over them. Empty when the waterline is not in the
 * frame. A grade that covers the layers is not mirrored: it belongs after the water.
 */
export declare function waterLayers(nodeId: string, layers: readonly FrameLayer[], look: WaterLook, frame: {
    width: number;
    height: number;
}, time: number): FrameLayer[];
