/**
 * The `.lart` project file.
 *
 * A project is the graph plus the canvas it renders on, and — from version 2 — the pictures and fonts
 * it uses, embedded so the file opens anywhere with nothing to fetch. Nothing else is authoritative:
 * the layers, the plan and the preview are all derived. The reader is tolerant of missing optional
 * fields, skips a malformed asset with a warning, and refuses a newer version with a message instead of
 * a partial load.
 */
import type { GraphEdge, GraphNode } from '@lakaran/graph';
export declare const LART_FORMAT = "lart";
/** The newest version this build reads and writes. */
export declare const LART_VERSION = 5;
/**
 * A document with no embedded assets is still written as version 1, byte for byte as before, so a
 * reader that predates assets keeps opening it. Only a file that needs the asset table claims 2, only a film told in
 * scenes claims 3, only one with folded cards or looks claims 4, and only one with bones, warps, picture masks or paint claims 5:
 * an older reader would leave out what it cannot draw.
 */
export declare const LART_VERSION_PLAIN = 1;
/** A document with embedded assets, which a reader that predates scenes keeps opening. */
export declare const LART_VERSION_ASSETS = 2;
/** A film told in scenes, which a reader that predates cards and looks keeps opening. */
export declare const LART_VERSION_SCENES = 3;
/** A film with folded cards or looks, which a reader that predates bones and warps keeps opening. */
export declare const LART_VERSION_CARDS = 4;
export type LartAssetKind = 'image' | 'font' | 'audio';
/** Where an embedded asset came from. Recorded for credit and captions; never fetched. */
export declare const ASSET_SOURCE_KINDS: readonly ["upload", "attachment", "pdf", "book", "knowledge", "web", "plot", "generated", "host", "painted", "other"];
/** The kind of a drawing made in the editor. */
export declare const PAINTED = "painted";
export type LartAssetSourceKind = (typeof ASSET_SOURCE_KINDS)[number];
export interface LartAssetSource {
    kind: LartAssetSourceKind;
    /** The work it came from: a paper, a book, a web page. */
    title?: string;
    /** How to find it again: a DOI, a URL, a file name. Text only; nothing reads it. */
    ref?: string;
    /** The page of a PDF or book. */
    page?: number;
    author?: string;
    license?: string;
}
/** One embedded picture or font. There is no cap on how many a project carries, or how large. */
export interface LartAsset {
    kind: LartAssetKind;
    /** The bytes as a `data:` URL. A remote URL is refused: a .lart never points at the network. */
    data: string;
    /** A display name, usually the file it was taken from. */
    name?: string;
    /** The caption to print with it: a figure caption, a photo credit. */
    caption?: string;
    source?: LartAssetSource;
    /** Font only: the family a `text-style` names to draw in this face. */
    family?: string;
    /** Font only: a CSS weight or range, `'700'` or `'100 900'`. */
    weight?: string;
    /** Font only. */
    style?: 'normal' | 'italic';
    /** Picture only: a PNG that covers the parts that were made up when it was cut, so that they can be shown. */
    made?: string;
}
/** The MIME type a `data:` URL declares, lower-case, or `null` when it is not a `data:` URL. */
export declare function dataUrlMime(data: string): string | null;
export interface LartGraph {
    nodes: GraphNode[];
    edges: GraphEdge[];
}
export interface LartDocument {
    format: typeof LART_FORMAT;
    version: number;
    name: string;
    canvas: {
        width: number;
        height: number;
    };
    graph: LartGraph;
    /** Asset id → embedded picture or font. Empty for a version-1 file. */
    assets: Record<string, LartAsset>;
}
export type ParseResult = {
    ok: true;
    document: LartDocument;
    warnings: string[];
} | {
    ok: false;
    error: string;
};
export interface DocumentInput {
    name: string;
    width: number;
    height: number;
    graph: LartGraph;
    assets?: Record<string, LartAsset>;
}
/** A stable string: the same document always serialises to the same bytes. */
export declare function serializeLart(input: DocumentInput): string;
/** One embedded asset, or the sentence saying why it was skipped. */
export declare function readAsset(id: string, value: unknown): LartAsset | string;
/** Parses and validates a `.lart`. Every failure is a sentence a surface can show. */
export declare function parseLart(text: string): ParseResult;
/** A safe file name: no separators, no control characters, always `.lart`. */
export declare function projectFileName(name: string): string;
