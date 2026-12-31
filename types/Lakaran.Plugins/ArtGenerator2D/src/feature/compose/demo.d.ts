/**
 * The demo scene: compositing, particles, a tween and sound, in one graph.
 *
 * Four layers bottom-to-top — sky, fire, title, grain — with a keyframe driving the fire layer's
 * vertical offset. Loading it is the fastest way to see the pipeline: a gradient, a particle emitter,
 * a text run, a noise overlay, and motion that scrubs deterministically.
 */
import { type ImageGraph } from '@lakaran/image';
export declare function demoGraph(): ImageGraph;
