/**
 * Provider registration.
 *
 * The kernel never calls a model. A host registers a `SourceProvider` here, the provider answers a
 * request with an asset, and the asset is attached to the generator node as a plain string param.
 * The image channel then draws it as an `image` op — so a generated picture and a hand-authored one
 * take the same path.
 *
 * The default provider is procedural, not AI: it proves the socket, the cache, multi-layer frame
 * sequences, and alpha compositing without a network. Cendekia registers its own provider under its
 * own id and the same node works unchanged.
 */
import type { ImageGraph } from '@lakaran/image';
import type { GraphNode } from '@lakaran/graph';
import { SpeechRegistry, type SpeechAsset, type SpeechProvider } from '@lakaran/audio';
import { AssetCache, SourceRegistry } from '@lakaran/generator';
import type { SourceProvider } from '@lakaran/generator';
/** The most pictures one frame sequence has by default: thirty seconds at 24 fps. */
export declare const MAX_FRAME_SEQUENCE = 720;
export interface ProviderHost {
    registry: SourceRegistry;
    cache: AssetCache;
    speech: SpeechRegistry;
}
/** A host with the procedural provider already registered as `default`. */
export declare function createProviderHost(providers?: SourceProvider[], speechProviders?: SpeechProvider[]): ProviderHost;
/** Splits a `|`-delimited prompt into individual layer prompts for a multi-layer frame sequence. */
export declare function parseSequenceLayers(prompt: string): string[];
/**
 * A deterministic SVG generator: same request, same bytes.
 * Recognises cinematic sky, forest, and humanoid character prompts for transparent layered
 * compositing; falls back to a clean deterministic poster for generic prompts.
 */
export declare function proceduralSvg(request: {
    prompt: string;
    seed: number;
    width?: number;
    height?: number;
    frame?: number;
}): string;
/**
 * The default provider. It is procedural on purpose: no model, no network, no promise about AI.
 * A real provider is registered under another id by the host that owns the model.
 */
export declare const proceduralProvider: SourceProvider;
export interface ResolveResult {
    /** The same graph with each resolved generator carrying an `asset` / `frameAssets` / `layerAssets` param. */
    graph: ImageGraph;
    /** Asset id → data URL, ready for the surface's asset map. */
    assets: Map<string, string>;
    resolved: string[];
    missing: string[];
}
/**
 * Resolves every generator node in the graph, lazily and in one pass.
 * A `frame-sequence` with `|`-delimited layer prompts resolves every layer per frame inside the
 * single node (`layerAssets`), assigning ascending parallax depths from background to foreground.
 */
export declare function resolveGeneratorAssets(graph: ImageGraph, host: ProviderHost, preResolved?: ReadonlyMap<string, string> | Record<string, string>): Promise<ResolveResult>;
/** The provider ids a host can offer the inspector. */
export declare function providerIds(host: ProviderHost): string[];
/** The registered speech provider ids. */
export declare function speechProviderIds(host: ProviderHost): string[];
/** Decodes a Cendekia-supplied speech payload (WAV data URL, raw WAV base64, Float32Array, or SpeechAsset). */
export declare function decodeSpeechInput(input: string | Float32Array | SpeechAsset, fallbackRate?: number): SpeechAsset | null;
/**
 * Resolves `voice` nodes from speech the host supplied, or from a provider the host registered. A voice
 * spoken by one of `VOICE_ENGINES` is left to `speakVoices`, since that may have to download a model.
 */
export declare function resolveSpeechAssets(graph: ImageGraph, host: ProviderHost, sampleRate?: number, preResolved?: Record<string, string | Float32Array | SpeechAsset>): Promise<Map<string, SpeechAsset>>;
/** Speaks one voice with the engine it asks for. Null when it asks for the built-in voice, or none is there. */
export declare function speakVoice(node: GraphNode, host: ProviderHost): Promise<SpeechAsset | null>;
/**
 * Speaks every voice in the sound of a graph that asks for an engine, on top of what is `resolved` already.
 * Call it when the sound is wanted and not when a project opens. A voice that could not be spoken is in
 * `unspoken` with the reason, and the built-in voice takes its place.
 */
export declare function speakVoices(graph: ImageGraph, host: ProviderHost, resolved?: ReadonlyMap<string, SpeechAsset>): Promise<{
    assets: Map<string, SpeechAsset>;
    unspoken: string[];
}>;
