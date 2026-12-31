/**
 * The styles a host's drawing can be painted in. A style never changes what a picture says: it is a palette, the paper
 * or board behind it, the brush around its shapes, and the letters. What people call it, and how the parts of a scene
 * arrive, is the host's.
 */
/** The colours a host draws a scene in, as six-digit hex. */
export interface StylePalette {
    /** The two ends of the canvas. */
    bg1: string;
    bg2: string;
    card: string;
    line: string;
    ink: string;
    muted: string;
    /** Marks and connectors, and a second one beside it. */
    accent: string;
    second: string;
    /** Words in the accent colour. */
    accentInk: string;
    /** Words on a solid accent. */
    onAccent: string;
}
export type StyleMode = 'light' | 'dark';
export type StyleId = 'paper-sketch' | 'sketcher' | 'cutout' | 'watercolour' | 'toon' | 'flat-2d' | 'pixel-arcade' | 'step-by-step';
export interface DrawingStyle {
    id: StyleId;
    label: string;
    /** Letters that suit the brush; the host's own font when left out. */
    font?: string;
    /** The colours the style brings; the host's own when left out. */
    palettes?: Record<StyleMode, StylePalette>;
}
export declare const DRAWING_STYLES: readonly DrawingStyle[];
export declare const styleNamed: (id: string) => DrawingStyle | undefined;
