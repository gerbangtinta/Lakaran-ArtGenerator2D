/**
 * Self-describing node catalog and cookbook for external AI apps (Cendekia, agents, CLI hosts).
 *
 * Derived directly from `MODEL_NODE_DEFS` and the recipes so the published catalog can never drift from the actual
 * kernel vocabulary. `npm run catalog` writes both into the editor's `public/api`; the tests fail when they are behind.
 */
import { LART_FORMAT, LART_VERSION } from '../project/schema';
import { type DesignRecipe, type RecipeSlot } from '../recipes';
export type CatalogRole = 'component' | 'character' | 'animation' | 'compositor' | 'channel' | 'generator';
export interface CatalogSocket {
    slot: string;
    label: string;
    kind: 'stream' | 'source' | 'value' | 'clip' | 'mask' | 'rig' | 'event';
}
export interface CatalogParam {
    id: string;
    label: string;
    default: number;
    unit: string;
    min?: number;
    step?: number;
    choices?: readonly {
        value: number;
        label: string;
    }[];
    /** False for a number that is read once, before the film is drawn: those of a card and of a look. */
    animatable: boolean;
}
export interface CatalogNodeEntry {
    type: string;
    title: string;
    category: string;
    role: CatalogRole;
    description: string;
    consumes: boolean;
    isValue: boolean;
    inputs: CatalogSocket[];
    text?: {
        id: string;
        label: string;
        default: string;
    };
    params: CatalogParam[];
}
/** A whole scene the generator draws by itself, such as a forest fire. */
export interface CatalogEffectEntry {
    id: string;
    title: string;
    /** What a title stands on, as `0xrrggbb`, and whether words on it have to be light. */
    ground: number;
    dark: boolean;
    /** One stream of particles rather than a whole scene. */
    simple: boolean;
}
export interface CapabilityGroup {
    id: string;
    title: string;
    summary: string;
    highlights: string[];
    nodes: string[];
}
export interface CapabilitiesSummary {
    schema: 'lakaran.capabilities/v1';
    headline: string;
    overview: string;
    categories: CapabilityGroup[];
}
export interface NodeCatalog {
    schema: 'lakaran.catalog/v1';
    lartFormat: typeof LART_FORMAT;
    lartVersion: typeof LART_VERSION;
    capabilities: CapabilitiesSummary;
    taxonomy: Record<CatalogRole, string>;
    bindingRule: string;
    multiLayerSequenceRule: string;
    /** How pictures and fonts travel inside a `.lart` and how nodes name them. */
    assetRule: string;
    /** How a host gets a whole scene, and what to do with it. */
    effectRule: string;
    effects: CatalogEffectEntry[];
    /** How a host gets a machine that runs, with room for its own labels. */
    machineRule: string;
    machines: Array<{
        id: string;
        title: string;
        parts: readonly string[];
    }>;
    /** How a host has its own drawing painted in a style. */
    styleRule: string;
    styles: Array<{
        id: string;
        title: string;
    }>;
    /** How a picture is painted, by one look or by several. */
    cartoonRule: string;
    lookRule: string;
    looks: Array<{
        id: string;
        title: string;
        description: string;
    }>;
    /** How one node stands for a whole effect or machine. */
    cardRule: string;
    /** How a film is told in scenes that follow events instead of one timeline. */
    sceneRule: string;
    nodes: CatalogNodeEntry[];
}
export interface CookbookRecipe {
    id: string;
    title: string;
    /** What it makes: a timed shot, or a still poster, infographic or slide. */
    kind: 'video' | DesignRecipe['kind'];
    style: 'explanatory' | 'stop-motion' | 'anime-sequence' | 'worked-example' | DesignRecipe['style'];
    summary: string;
    /** The words and pictures to replace, with the room each has. Designed recipes only. */
    slots?: RecipeSlot[];
    lart: string;
}
export interface HostProtocolCookbook {
    schema: 'lakaran.cookbook/v1';
    endpoints: {
        catalog: string;
        cookbook: string;
        skill: string;
        samples: string;
        headless: string;
    };
    postMessage: {
        ready: Record<string, unknown>;
        open: Record<string, unknown>;
        render: Record<string, unknown>;
        rendered: Record<string, unknown>;
        revise: Record<string, unknown>;
        revised: Record<string, unknown>;
        catalog: Record<string, unknown>;
        effect: Record<string, unknown>;
        effectResult: Record<string, unknown>;
        machine: Record<string, unknown>;
        machineResult: Record<string, unknown>;
        style: Record<string, unknown>;
        styleResult: Record<string, unknown>;
        look: Record<string, unknown>;
        lookResult: Record<string, unknown>;
        cartoon: Record<string, unknown>;
        ask: Record<string, unknown>;
        answer: Record<string, unknown>;
        cartoonStep: Record<string, unknown>;
        cartoonSoFar: Record<string, unknown>;
        stop: Record<string, unknown>;
        cartoonResult: Record<string, unknown>;
        shot: Record<string, unknown>;
        shotResult: Record<string, unknown>;
    };
    windowApi: string[];
    recipes: CookbookRecipe[];
}
/** Builds the complete, deterministic node catalog from `MODEL_NODE_DEFS`. */
export declare function buildNodeCatalog(): NodeCatalog;
/** Between these two lines of the skill stands the concise "What ArtGenerator can do" overview. */
export declare const CAPABILITIES_FROM = "<!-- capabilities: written by `npm run catalog` -->";
export declare const CAPABILITIES_TO = "<!-- /capabilities -->";
/**
 * Structured overview of what ArtGenerator2D can do, grouped for humans and AI agents answering
 * "what can ArtGenerator do?". Intentionally excludes LK/CAD from the public generator surface.
 */
export declare function buildCapabilities(): CapabilitiesSummary;
/** Concise Markdown overview of capabilities for `skill.md`, ready for AI agents to present to users. */
export declare function capabilitiesForSkill(): string;
/** Between these two lines of the skill stands everything there is, by name. */
export declare const NAMES_FROM = "<!-- names: written by `npm run catalog` -->";
export declare const NAMES_TO = "<!-- /names -->";
/** Everything there is, by name, for the skill an outside AI reads first. */
export declare function namesForSkill(): string;
/** Builds the structured cookbook: designed and filmic recipes, worked examples of every node, and the host protocol messages. */
export declare function buildCookbook(): HostProtocolCookbook;
