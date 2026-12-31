/**
 * Drawing styles for a host's pictures: paper sketch, watercolour, toon and the like. A host asks with `lakaran:style`,
 * draws its scene in the colours and letters that come back, and sends the parts of the drawing to be painted.
 */
import { type Canvas } from './brush';
import { type StyleMode, type StylePalette } from './catalog';
/** What a host asks of a style. */
export interface StyleRequest {
    width: number;
    height: number;
    mode: StyleMode;
    /** Parts of a drawing on that canvas, each a fragment of SVG without the element around it. */
    parts?: readonly string[];
    /** Asks for what stands behind the scenes; the same number draws the same backdrop. */
    backdrop?: number;
    /** Asks for a pencil this many pixels wide, its point in the lower left corner. */
    pencil?: number;
}
export interface StyleReply {
    /** Letters that suit the brush; left out when the host's own do. */
    font?: string;
    /** The colours to draw in; left out when the host's own do. */
    palette?: StylePalette;
    /** The parts as the style paints them, in the same order. */
    parts: string[];
    /** A fragment of SVG that fills the canvas; null for a style that keeps the host's own. */
    backdrop: string | null;
    pencil: string | null;
}
/** A drawing of the art generator's own, painted in a style. */
export declare const paintStyle: (id: string, svg: string, canvas: Canvas) => string;
/** A style's colours and letters, and a host's drawing as it paints it. */
export declare function styleFor(id: string, { width, height, mode, parts, backdrop, pencil }: StyleRequest): StyleReply;
export { DRAWING_STYLES, type DrawingStyle, type StyleId, type StyleMode, type StylePalette } from './catalog';
