/**
 * The AI generator socket.
 *
 * Lakaran never calls a model. A host registers a `SourceProvider`; a generator node asks for one
 * asset, and the answer is cached by a content key so a re-render, a scrub or a second export does not
 * call the provider again. A revision is a **patch**: the host's AI proposes nodes and wires, and the
 * kernel applies them in one step — refusing to overwrite anything the user pinned.
 */
import type { GraphEdge, GraphNode, NodeDef, NodeParamDef } from '@lakaran/graph';
/** The AI source node: a prompt, a provider, a seed — nothing generated until it is asked for. The
 * `picture` node below shares its picture style but is never generated. */
export type GeneratorNodeType = 'ai-source' | 'frame-sequence';
export declare const AI_SOURCE_TYPE = "ai-source";
export declare const FRAME_SEQUENCE_TYPE = "frame-sequence";
/** How a picture fills its box. 0 keeps the old behaviour: stretched to the box. */
export declare const FIT_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Stretch";
}, {
    readonly value: 1;
    readonly label: "Cover";
}, {
    readonly value: 2;
    readonly label: "Contain";
}];
/** The outline a picture is cut to. */
export declare const SHAPE_CHOICES: readonly [{
    readonly value: 0;
    readonly label: "Rectangle";
}, {
    readonly value: 1;
    readonly label: "Rounded";
}, {
    readonly value: 2;
    readonly label: "Circle";
}, {
    readonly value: 3;
    readonly label: "Arch";
}];
/**
 * The picture style both generator kinds share. Left at these defaults a picture draws exactly as
 * before (stretched, rectangular, untinted). The Image channel turns them into the op's `ImageStyle`.
 */
export declare const PICTURE_PARAMS: NodeParamDef[];
export declare const GENERATOR_NODE_DEFS: Record<GeneratorNodeType, NodeDef>;
export declare function isGeneratorNodeType(type: string): type is GeneratorNodeType;
/**
 * The picture node: a picture that already exists, named by its asset id — one embedded in the `.lart`
 * (a PDF figure, an attached photo, an R plot, an upload) or one the host supplies when it opens the
 * project. It is never generated, so it is not a generator type and no provider is ever asked for it.
 * It sits at its own `x`, `y`, `width`, `height` on the canvas, so a poster can place many of them.
 */
export declare const PICTURE_TYPE = "picture";
export declare const PICTURE_NODE_DEFS: Record<typeof PICTURE_TYPE, NodeDef>;
export declare function isPictureNodeType(type: string): type is typeof PICTURE_TYPE;
/** A picture node with every default filled in; the box defaults to the def's 480 × 320. */
export declare function createPictureNode(id: string, asset?: string, box?: {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
}): GraphNode;
export declare function createGeneratorNode(id: string, prompt?: string, x?: number, y?: number): GraphNode;
export declare function createFrameSequenceNode(id: string, prompt?: string, x?: number, y?: number): GraphNode;
export type AssetKind = 'image' | 'audio' | 'text' | 'video';
export interface GeneratedAsset {
    id: string;
    kind: AssetKind;
    /** Bytes, a URL, or provider-specific data; the cache stores it opaquely. */
    data: unknown;
}
export interface SourceContext {
    /** Character sheets or uploaded reference pictures (asset ids or data URLs) for visual consistency. */
    references?: readonly string[];
    /** Stage 2 greyscale silhouette guide (asset id or data URL) to constrain generative fills. */
    silhouette?: string;
}
export interface SourceRequest extends SourceContext {
    nodeId: string;
    provider: string;
    prompt: string;
    seed: number;
    width?: number;
    height?: number;
    /** The frame a frame-sequence node is asking for; absent for a single image. */
    frame?: number;
}
export interface SourceProvider {
    id: string;
    probe?(): boolean | Promise<boolean>;
    generate(request: SourceRequest): Promise<GeneratedAsset>;
}
export declare class SourceRegistry {
    private readonly providers;
    register(provider: SourceProvider): void;
    get(id: string): SourceProvider | undefined;
    ids(): string[];
}
/** Provider-independent identity of a request: same node fields, same frame & conditioning, same asset. */
export declare function contentKey(node: GraphNode, frame?: number, context?: SourceContext): string;
export declare class AssetCache {
    private readonly assets;
    get(key: string): GeneratedAsset | undefined;
    set(key: string, asset: GeneratedAsset): void;
    get size(): number;
}
/**
 * Generates one node's asset, or returns the cached one. Lazy by construction: nothing is generated
 * until this is called for a node that reaches an output. A frame sequence calls it once per frame;
 * the frame and conditioning context are part of the content key, so repeat requests hit the cache.
 */
export declare function generateSource(node: GraphNode, registry: SourceRegistry, cache: AssetCache, frame?: number, context?: SourceContext): Promise<GeneratedAsset | null>;
export interface RevisionPatch {
    nodes?: GraphNode[];
    edges?: GraphEdge[];
    message?: string;
}
export interface RevisionResult {
    graph: {
        nodes: GraphNode[];
        edges: GraphEdge[];
    };
    applied: boolean;
    refused: string[];
}
/** True when the user pinned a node, so the AI may not move or edit it. */
export declare function isPinned(node: GraphNode): boolean;
/** Applies an AI patch; pinned nodes keep their fields and are reported, never silently edited. */
export declare function applyRevision(graph: {
    nodes: GraphNode[];
    edges: GraphEdge[];
}, patch: RevisionPatch): RevisionResult;
/** Marks a node as user-owned, so a later revision may not move it. */
export declare function pinNode(node: GraphNode): GraphNode;
