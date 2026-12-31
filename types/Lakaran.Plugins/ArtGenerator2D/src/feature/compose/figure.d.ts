/**
 * Light and shadow on a figure from the menu.
 *
 * `light` and `floor-shadow` read the shape of everything on their stream, so they belong on the figure's own stream, before
 * it is joined to the place. A layer that lies in the main line is lifted out of it here and joined again after the node.
 */
import { CROWD_TYPE, FLOOR_SHADOW_TYPE, LIGHT_TYPE } from '@lakaran/compositor';
import { type GraphNode } from '@lakaran/graph';
import { type ImageGraph } from '@lakaran/image';
import type { Store } from './store';
export type FigureNode = typeof LIGHT_TYPE | typeof FLOOR_SHADOW_TYPE | typeof CROWD_TYPE;
/** Puts a light, a floor shadow or a crowd on the figure the selected layer belongs to. Null, with a message, when no layer is selected. */
export declare function addToFigure(store: Store, type: FigureNode): string | null;
/** Adds a person in silhouette in front of the picture so far, to be swapped for a picture of your own. */
export declare function addSilhouetteCharacter(store: Store): string;
/** Makes the figure of the selected layer a silhouette character. Null, with a message, when there is no such figure. */
export declare function makeSilhouette(store: Store): string | null;
/** The one drawing a group shows, if a picture may take its place. */
export declare function drawingOf(graph: ImageGraph, group: string): GraphNode | null;
/** Shows a picture of the project in a group, as high as its figure was and on the same feet. */
export declare function setGroupPicture(store: Store, group: string, asset: string): void;
