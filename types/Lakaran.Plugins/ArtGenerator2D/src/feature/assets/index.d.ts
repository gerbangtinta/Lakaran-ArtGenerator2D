/**
 * The project's embedded pictures and fonts, as the renderer and the editor need them.
 *
 * The `.lart` keeps each asset as a `data:` URL (see `project/schema`). Here they become what a surface
 * takes — a picture map by id, font bytes by family — and the graph is read for what it names: a
 * `picture` node by its asset id, an `ai-source` or `frame-sequence` by its own node id (an embedded
 * picture under that id is used instead of generating one), a `text-style` by its family.
 */
import type { GraphNode } from '@lakaran/graph';
import { type LartAsset } from '../project/schema';
export type AssetMap = Record<string, LartAsset>;
/** A readable, unique id for a new asset: `figure-2`, then `figure-2-2`. */
export declare function uniqueAssetId(name: string, taken: Iterable<string>): string;
/** The font MIME type a file name implies, or `null` when it is not a font file Lakaran loads. */
export declare function fontMimeOf(fileName: string): string | null;
/** Restamps a `data:` URL with a MIME type: a browser often reads a font file as octet-stream. */
export declare function withMime(data: string, mime: string): string;
/** A family name from a font file name: `Inter-Display_Bold.woff2` → `Inter Display Bold`. */
export declare function familyFromFileName(fileName: string): string;
/** Every embedded picture as id → `data:` URL, the shape a surface's asset map takes. */
export declare function pictureUrls(assets: AssetMap): Map<string, string>;
/**
 * The pictures a render uses: the embedded ones, then the host's. A host-supplied picture with the same
 * id draws instead of the embedded one (the file still keeps its own), so a host can refresh a
 * picture without rewriting the project.
 */
export declare function mergePictureUrls(assets: AssetMap, host?: ReadonlyMap<string, string> | Record<string, string>): Map<string, string>;
/** A `data:` URL's bytes. Base64 and percent-encoded payloads both decode. */
export declare function dataUrlBytes(data: string): ArrayBuffer;
export interface EmbeddedFont {
    id: string;
    family: string;
    data: ArrayBuffer;
    weight?: string;
    style?: 'normal' | 'italic';
}
/** Every embedded font, decoded, ready for a surface's `setFont`. */
export declare function embeddedFonts(assets: AssetMap): EmbeddedFont[];
/** The asset ids the graph's picture and paint nodes name, in graph order, without repeats. */
export declare function namedPictureIds(graph: {
    nodes: GraphNode[];
}): string[];
/** The ids picture nodes name that neither the project nor the host supplies: what will draw nothing. */
export declare function missingPictureIds(graph: {
    nodes: GraphNode[];
}, available: ReadonlyMap<string, string>): string[];
/** How many nodes use an asset: picture and paint nodes by id, generators by node id, text styles by family. */
export declare function assetUseCount(graph: {
    nodes: GraphNode[];
}, id: string, asset: LartAsset): number;
/** A one-line credit for the panel and the skill: `pdf · Smith 2021 · p. 4`. */
export declare function sourceLine(asset: LartAsset): string;
/** True when `data` is a `data:` URL of the given kind, the only form an embedded asset takes. */
export declare function isEmbeddable(kind: LartAsset['kind'], data: string): boolean;
