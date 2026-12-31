/**
 * Official kernel dynamic-CDN model & cutout finder contracts.
 *
 * Lakaran officially supports optional neural helper models (part cutout, pose/silhouette,
 * inpainting, upscaling, depth, Malay/English TTS) through dynamic remote/CDN manifests — never
 * hardcoded or bundled into the repository. The kernel owns the manifest schema, licence validation,
 * cache key, and socket types; workers or host runtimes execute the actual network fetch and cache.
 */
export type ModelTask = 'cutout' | 'pose' | 'silhouette' | 'inpaint' | 'upscale' | 'depth' | 'tts';
export type ModelFormat = 'onnx' | 'safetensors' | 'wasm' | 'http-api';
export interface ModelManifest {
    /** Stable unique identifier (e.g. `see-through-anime-v1` or `mms-tts-zsm`). */
    id: string;
    name: string;
    task: ModelTask;
    version: string;
    /** Remote CDN or local-endpoint URL fetched dynamically on demand (never bundled). */
    cdnUrl: string;
    format: ModelFormat;
    /** SPDX licence identifier for the code/runtime. */
    license: string;
    /** Licence identifier or terms for the model weights (must be checked explicitly). */
    weightsLicense: string;
    /** Optional expected download size in bytes for UI/budget reporting. */
    sizeBytes?: number;
    /** Optional SHA-256 hex digest for integrity checking when cached. */
    sha256?: string;
    /** Optional BCP-47 language tags (e.g. `['ms', 'en']` for TTS models). */
    languages?: readonly string[];
}
export type ManifestValidation = {
    ok: true;
} | {
    ok: false;
    errors: string[];
};
/** Validates a dynamic model manifest before registration: requires valid URL and both licences. */
export declare function validateModelManifest(manifest: ModelManifest): ManifestValidation;
/** Stable cache key for a dynamic model asset (for OPFS / Cache Storage / CLI disk cache). */
export declare function modelCacheKey(manifest: Pick<ModelManifest, 'id' | 'version' | 'cdnUrl' | 'sha256'>): string;
/** Pure in-memory registry of dynamically fetched model manifests. Performs zero network I/O. */
export declare class ModelRegistry {
    private readonly manifests;
    register(manifest: ModelManifest): void;
    get(id: string): ModelManifest | undefined;
    byTask(task: ModelTask): ModelManifest[];
    list(): ModelManifest[];
    remove(id: string): boolean;
}
export type HumanoidPartKind = 'head' | 'hair' | 'hat' | 'torso' | 'upper-arm-l' | 'lower-arm-l' | 'hand-l' | 'upper-arm-r' | 'lower-arm-r' | 'hand-r' | 'finger' | 'upper-leg-l' | 'lower-leg-l' | 'shoe-l' | 'upper-leg-r' | 'lower-leg-r' | 'shoe-r' | 'accessory';
export type JointRole = 'hip' | 'spine' | 'neck' | 'head' | 'shoulder' | 'elbow' | 'wrist' | 'finger' | 'knee' | 'ankle' | 'accessory';
export interface CutoutJoint {
    id: string;
    name: string;
    /** Position in the source sheet's pixels. */
    x: number;
    y: number;
    parentId?: string;
    role?: JointRole;
    minAngle?: number;
    maxAngle?: number;
}
export interface CutoutPart {
    id: string;
    name: string;
    kind: HumanoidPartKind;
    /** Lower draws behind, higher draws in front. */
    zOrder: number;
    /** Polygon outline in sheet pixels around this part. */
    outline: readonly {
        x: number;
        y: number;
    }[];
    /** Joint ids that control this part. */
    jointIds: readonly string[];
    /** Extra joint overlap in pixels for clean bending without gaps. */
    overlapPx?: number;
    /**
     * For hands: count of individually visible fingers in the pose.
     * `0` (closed hand / fist) stays one piece with one controller; never blocks other parts.
     */
    visibleFingers?: number;
}
export interface CutoutResult {
    width: number;
    height: number;
    parts: CutoutPart[];
    joints: CutoutJoint[];
    sourceModelId?: string;
    warnings?: string[];
}
export interface CutoutRequest {
    width: number;
    height: number;
    imageUrl: string;
    hints?: readonly string[];
}
/**
 * The cutout finder socket: a host/worker model, a script, or a user-edited template implements this
 * interface and returns plain `CutoutResult` data to the kernel.
 */
export interface CutoutFinder {
    readonly id: string;
    readonly modelId?: string;
    find(request: CutoutRequest): Promise<CutoutResult>;
}
