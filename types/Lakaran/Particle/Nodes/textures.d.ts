/**
 * Built-in cached procedural soft particle textures (Slice C).
 *
 * Pure TypeScript, zero DOM, deterministic: generates smooth alpha-feathered RGBA sprites
 * (`soft-glow`, `bokeh`, `spark`, `smoke-puff`, `flame`, `water-drop`, `petal`, `mist`)
 * so emitters and AI-authored graphs look cinematic without external sprite files.
 */
export declare const PARTICLE_TEXTURE_IDS: readonly ["soft-glow", "bokeh", "spark", "smoke-puff", "flame", "water-drop", "petal", "mist"];
export type ParticleTextureId = (typeof PARTICLE_TEXTURE_IDS)[number];
export interface SoftParticleTexture {
    id: ParticleTextureId;
    size: number;
    rgba: Uint8ClampedArray;
}
/**
 * Generates (and caches) a white-RGB, alpha-shaped soft particle texture of `size × size`.
 * Tinting is applied by the renderer via the particle's colour ramp.
 */
export declare function generateSoftParticleTexture(id: ParticleTextureId, size?: number): SoftParticleTexture;
/** Convenience list of all built-in soft particle textures with metadata for catalogs/UI. */
export declare const SOFT_PARTICLE_TEXTURES: {
    id: "soft-glow" | "bokeh" | "spark" | "smoke-puff" | "flame" | "water-drop" | "petal" | "mist";
    title: string;
}[];
