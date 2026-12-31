/**
 * The contracts between the kernel and a renderer.
 *
 * A graph never draws. It evaluates to a **plan**: plain data that names every layer, its blend and
 * opacity, and the primitive operations that compose it. That is what makes rendering testable without
 * a GPU, exportable from a worker, and swappable — Pixi executes a plan, it does not own the scene.
 *
 * Determinism is part of the contract: the same graph, seeds and time produce the same plan, on every
 * run, which is what makes an export repeatable.
 */
export interface Rgba {
    r: number;
    g: number;
    b: number;
    a: number;
}
export type BlendMode = 'normal' | 'add' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten' | 'color-dodge' | 'color-burn' | 'hard-light' | 'soft-light' | 'difference';
export interface Rect {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface Point {
    x: number;
    y: number;
}
/** A colour from an opaque hex constant (the convention node params use for colours). */
export declare function rgba(hex: number, alpha?: number): Rgba;
export declare const BLACK: Rgba;
export declare const WHITE: Rgba;
export declare const TRANSPARENT: Rgba;
/**
 * How a text run looks beyond size and colour. Every field is optional and absent means the renderer's
 * default, so a run with no style draws exactly as it did before the style existed.
 */
export interface TextStyle {
    /** A CSS font-family stack. Absent means `system-ui, sans-serif`. */
    fontFamily?: string;
    /** CSS weight, 100–900. Absent means 400. */
    weight?: number;
    italic?: boolean;
    /** Wrap lines at this width in px. Absent means one line. */
    wrapWidth?: number;
    /** Line height as a multiple of the size. Absent means the font's own. */
    lineHeight?: number;
    /** Extra space between letters, px. */
    letterSpacing?: number;
    /** A box drawn behind the text: a highlight, a label chip, a caption pill. */
    highlight?: {
        color: Rgba;
        padding: number;
        radius: number;
    };
    /** An outline around the glyphs. */
    stroke?: {
        color: Rgba;
        width: number;
    };
}
/**
 * How a picture sits in its box. Every field is optional and absent means the old behaviour: the
 * picture (or its crop) is stretched to the box.
 */
export interface ImageStyle {
    /** `cover` fills the box and crops the overflow; `contain` shows all of it, centred. */
    fit?: 'cover' | 'contain';
    /** The point of the picture `cover` keeps in view, 0–1 on each axis. Absent means the centre. */
    focus?: {
        x: number;
        y: number;
    };
    /** The outline the picture is cut to. Absent means its rectangle. */
    shape?: {
        kind: 'rounded' | 'circle' | 'arch';
        radius: number;
    };
    /** Recolours toward one colour: 0 leaves the picture, 1 is a full monotone in that colour. */
    tint?: {
        color: Rgba;
        amount: number;
    };
    /** Flattens every opaque pixel to one solid colour while preserving alpha (silhouette pass). */
    silhouette?: Rgba;
}
/**
 * A grid laid over a picture's box, with its corners moved. `points` are x and y in turn, row by row from the top left:
 * `(cols + 1) × (rows + 1)` of them. The picture is stretched over the cells.
 */
export interface ImageMesh {
    cols: number;
    rows: number;
    points: number[];
}
export type ProceduralNoiseMode = 'perlin' | 'fbm' | 'voronoi' | 'warp';
export type ProceduralPatternMode = 'checker' | 'grid' | 'dots' | 'hex' | 'brick' | 'waves' | 'rings' | 'radial' | 'conic';
export type ParticleShape = 'circle' | 'square' | 'triangle' | 'star' | 'streak';
export interface ParticlePointOp {
    x: number;
    y: number;
    size: number;
    color: Rgba;
    alpha: number;
    /** Rotation in radians (absent means 0). */
    rotation?: number;
    /** Streak/bolt length multiplier (absent means 1). */
    length?: number;
    /** Per-particle primitive shape (absent means 'circle'). */
    shape?: ParticleShape;
}
/**
 * One drawing primitive. A renderer must implement every kind or say it cannot: a silently skipped op
 * is a picture the user did not ask for.
 */
export type FrameOp = {
    kind: 'fill';
    rect: Rect;
    color: Rgba;
} | {
    kind: 'gradient';
    rect: Rect;
    from: Rgba;
    to: Rgba;
    angle: number;
} | {
    kind: 'stripes';
    rect: Rect;
    color: Rgba;
    gap: number;
    width: number;
    angle: number;
} | {
    kind: 'noise';
    rect: Rect;
    seed: number;
    scale: number;
    color: Rgba;
    alpha: number;
} | {
    kind: 'proc-noise';
    rect: Rect;
    mode: ProceduralNoiseMode;
    seed: number;
    scale: number;
    octaves: number;
    lacunarity: number;
    gain: number;
    warp: number;
    from: Rgba;
    to: Rgba;
    contrast: number;
    offsetX: number;
    offsetY: number;
} | {
    kind: 'pattern';
    rect: Rect;
    mode: ProceduralPatternMode;
    scale: number;
    thickness: number;
    angle: number;
    primary: Rgba;
    secondary: Rgba;
    offsetX: number;
    offsetY: number;
}
/** `radius` rounds the corners; absent or 0 is a square-cornered rectangle. */
 | {
    kind: 'rect';
    rect: Rect;
    fill?: Rgba;
    stroke?: Rgba;
    lineWidth?: number;
    radius?: number;
} | {
    kind: 'ellipse';
    rect: Rect;
    fill?: Rgba;
    stroke?: Rgba;
    lineWidth?: number;
} | {
    kind: 'path';
    points: Point[];
    closed: boolean;
    fill?: Rgba;
    stroke?: Rgba;
    lineWidth?: number;
    /** Dash length in px (> 0 enables dashed stroke). */
    dash?: number;
    /** Gap length in px (defaults to `dash`). */
    gap?: number;
    /** Dash phase offset in px — animatable via `curve` for flowing pipes/arrows. */
    dashOffset?: number;
    /** Arrowhead length in px at the final point (0 or omitted = none). */
    arrowEnd?: number;
} | ({
    kind: 'text';
    text: string;
    x: number;
    y: number;
    size: number;
    color: Rgba;
    align?: 'left' | 'center' | 'right';
    /** Optional per-glyph scale/rotation for kinetic lettering (P10). */
    scaleX?: number;
    scaleY?: number;
    rotation?: number;
} & TextStyle)
/** `mesh` bends the picture; absent means it lies flat in its box. `mediaKind: 'video'` with `sourceTime` targets a decoded video frame. */
 | ({
    kind: 'image';
    asset: string;
    rect: Rect;
    srcRect?: Rect;
    opacity?: number;
    mesh?: ImageMesh;
    mediaKind?: 'image' | 'video';
    sourceTime?: number;
} & ImageStyle) | {
    kind: 'particles';
    points: ParticlePointOp[];
    /** Optional asset id to draw each particle as a sprite texture instead of a primitive. */
    sprite?: string;
    /** Present when the emitter asked for the WGSL kernel instead of the CPU field. */
    gpu?: ParticleGpu;
};
/** The parameters the compute kernel and the draw pipeline need for one particle field. */
export interface ParticleGpu {
    /** Stable per emitter, so a field survives across frames. */
    key: string;
    time: number;
    count: number;
    seed: number;
    lifetime: number;
    originX: number;
    originY: number;
    speed: number;
    angle: number;
    spread: number;
    gravity: number;
    drag: number;
    size: number;
    sizeEnd: number;
    color: Rgba;
    /** Optional midpoint and end colours for multi-colour ramps over particle lifetime. */
    colorMid?: Rgba;
    colorEnd?: Rgba;
    /** 0 point · 1 line · 2 rect · 3 ring · 4 grid · 5 spiral. */
    emitterShape?: number;
    emitWidth?: number;
    emitHeight?: number;
    emitRadius?: number;
    /** 0 circle · 1 square · 2 triangle · 3 star · 4 streak. */
    particleShape?: number;
    /** Spin rate in radians per second. */
    spin?: number;
    /** When > 0, particle periods snap to divisors of `loopDuration` for seamless looping. */
    loopDuration?: number;
    /** Constant directional wind acceleration (px/s²). */
    windX?: number;
    windY?: number;
    /** Sinusoidal swirl/turbulence displacement for the GPU kernel. */
    turbulenceAmp?: number;
    turbulenceFreq?: number;
}
/** 2D affine transform applied to a whole layer in the renderer. */
export interface LayerTransform {
    x: number;
    y: number;
    scaleX: number;
    scaleY: number;
    /** Rotation in degrees. */
    rotation: number;
    anchorX: number;
    anchorY: number;
    /** Slant of the upright axis in degrees: what an uneven scale under a turn leaves. Absent means none. */
    skew?: number;
}
/** Clipping matte applied to a layer. */
export interface LayerMask {
    shape: 'rect' | 'ellipse';
    rect: Rect;
}
/**
 * A mask of any shape: what other layers draw. It lies on the frame and not on the layer it cuts, so a move of the
 * masked picture that comes after the mask moves both, which is how it is recorded.
 */
export interface LayerMatte {
    layers: FrameLayer[];
    /** Whether the shape of those layers cuts, or how bright they are. */
    by: 'shape' | 'brightness';
    invert: boolean;
}
/** A post-process applied to a whole layer by the renderer. */
export type LayerFilter = {
    kind: 'blur';
    strength: number;
} | {
    kind: 'grade';
    brightness: number;
    contrast: number;
    saturation: number;
    hue: number;
} | {
    kind: 'vignette';
    strength: number;
    radius: number;
} | {
    kind: 'light';
    keyAngle: number;
    keyElevation: number;
    keyColor: Rgba;
    keyIntensity: number;
    fillColor: Rgba;
    fillIntensity: number;
    rimAngle: number;
    rimColor: Rgba;
    rimIntensity: number;
    rimWidth: number;
    ambient: number;
    contour: number;
    shadowX: number;
    shadowY: number;
    shadowBlur: number;
    shadowOpacity: number;
    shapeMap?: string;
} | {
    kind: 'color-grade';
    inBlack: number;
    inWhite: number;
    gamma: number;
    outBlack: number;
    outWhite: number;
    curveShadows: number;
    curveMidtones: number;
    curveHighlights: number;
    shadowColor: Rgba;
    midtoneColor: Rgba;
    highlightColor: Rgba;
    smhStrength: number;
    lut?: string;
    matchColor?: Rgba;
    matchStrength?: number;
} | {
    kind: 'fx';
    glow: number;
    glowRadius: number;
    grain: number;
    grainSize: number;
    rays: number;
    rayX: number;
    rayY: number;
    rayColor: Rgba;
    fringe: number;
    motionBlur: number;
    motionAngle: number;
    seed: number;
    time: number;
} | {
    kind: 'chroma-key';
    keyColor: Rgba;
    similarity: number;
    smoothness: number;
    spill: number;
} | {
    kind: 'censor';
    mode: 'pixelate' | 'blur';
    blockSize: number;
    strength: number;
    rect?: Rect;
} | {
    kind: 'pixel-arcade';
    pixelSize: number;
    levels: number;
    dither: number;
    ink: number;
} | {
    kind: 'stage-grade';
    warmth: number;
    bloom: number;
    vignette: number;
    grain: number;
    seed: number;
    time: number;
};
export interface FrameLayer {
    /** Provenance: the node that produced this layer, so an edit can write back to it. */
    nodeId: string;
    name: string;
    visible: boolean;
    opacity: number;
    blend: BlendMode;
    /** True for greyscale layout/blocking proxy layers that are stripped in final renders. */
    proxy?: boolean;
    /** Clips this layer to the alpha shape of the layer directly beneath it (P8 clipping mask). */
    clipBelow?: boolean;
    /** True for a shadow or a line of light made from other layers' shape: it adds nothing to that shape itself. */
    derived?: boolean;
    /** Parallax depth factor for camera moves (0 = locked BG, 1 = normal, >1 = foreground). */
    depth?: number;
    /** Optional 2D transform applied to the layer container. */
    transform?: LayerTransform;
    /** Optional clipping mask applied to the layer container. */
    mask?: LayerMask;
    /** Masks of any shape, each cutting what the one before it left. */
    mattes?: LayerMatte[];
    /** Applied to the composed layer, not to each op. */
    filters?: LayerFilter[];
    /**
     * Grades that end at this layer, innermost first. Each is drawn once over the composite of the
     * layers it covers, so a vignette is one vignette and a Multiply layer still multiplies.
     */
    post?: LayerPost[];
    ops: FrameOp[];
}
/** A grade over the composite of the last `covers` layers, this one included. */
export interface LayerPost {
    covers: number;
    filters: LayerFilter[];
}
export interface FramePlan {
    width: number;
    height: number;
    background: Rgba;
    /** Bottom first, top last. */
    layers: FrameLayer[];
}
export declare const BLEND_MODES: readonly {
    value: number;
    label: string;
}[];
/** The blend a numeric param stands for; an unknown value falls back to normal, never to a crash. */
export declare function blendOf(value: number): BlendMode;
export declare function emptyPlan(width: number, height: number, background?: Rgba): FramePlan;
/** Clamps opacity to 0…1; a graph may carry any number, a plan may not. */
export declare function clampOpacity(value: number): number;
export interface ComposeOptions {
    /** When false, greyscale `proxy` (blocking) layers are excluded from the output plan. Defaults to true. */
    includeProxy?: boolean;
}
/**
 * Assembles the plan from layers: drops hidden ones (and proxy layers when `includeProxy` is false),
 * clamps opacity, keeps wire order (bottom first). Pure, so the same layers always produce the same plan.
 */
export declare function compose(layers: readonly FrameLayer[], width: number, height: number, background?: Rgba, options?: ComposeOptions): FramePlan;
/** Returns a copy of `plan` with all `proxy` (blocking) layers removed for final delivery. */
export declare function stripProxyLayers(plan: FramePlan): FramePlan;
/** Shifts every op by a layer offset — the one transform a layer carries before the scene tree grows. */
export declare function translated(ops: readonly FrameOp[], dx: number, dy: number): FrameOp[];
/** Total op count, for a card badge and for a cheap "did anything change" check. */
export declare function opCount(plan: FramePlan): number;
