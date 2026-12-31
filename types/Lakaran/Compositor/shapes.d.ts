/**
 * What the shape of a figure is good for beyond the figure: a line of light along its edge, and the shadow it throws.
 *
 * Both are ordinary layers, one colour over the whole frame cut by the figure's own shape, so a renderer that can draw a
 * picture mask can draw them. All the layers of a stream count as one figure: a rig of ten parts has one outline and one
 * shadow, with no lines where the parts meet.
 */
import type { FrameLayer, LayerTransform, Rgba } from './plan';
export interface ShadowLook {
    color: Rgba;
    opacity: number;
    blur: number;
}
/** The shadow of the figure as one flat layer, its shape moved by `tx`. Null when there is nothing to throw one. */
export declare function shadowLayer(nodeId: string, layers: readonly FrameLayer[], tx: LayerTransform, look: ShadowLook): FrameLayer | null;
export interface RimLook {
    /** Where the light comes from: 0 right, -90 above, 180 left, 90 below. */
    angle: number;
    /** In pixels. */
    width: number;
    color: Rgba;
    opacity: number;
}
/**
 * The line of light along the side of the figure that faces `angle`: the figure, less the figure shifted away from the light.
 * With `frame`, no line is drawn where the figure only ends because the picture does.
 */
export declare function rimLayer(nodeId: string, layers: readonly FrameLayer[], look: RimLook, frame?: {
    width: number;
    height: number;
}): FrameLayer | null;
