/** A film as it is drawn: its cards opened, and a painted picture in the place of each chain of looks. */
import type { ImageGraph } from '@lakaran/image';
import { type Painter } from '../looks';
/** The graph the film is drawn from. One with no cards and no looks is its own. */
export declare const wholeOf: (graph: ImageGraph) => ImageGraph;
/** What the film shows that is not among its pictures: what its cards draw and what its looks paint. */
export interface MadePictures {
    /** Asset id to URL, for the surface. */
    assets: Map<string, string>;
    painted: number;
    /** Pictures that could not be painted. Each is shown as it was. */
    plain: string[];
}
/** True when a film has pictures to be made before it is drawn. */
export declare const needsPictures: (graph: ImageGraph) => boolean;
/** Makes them, from the pictures at hand. */
export declare function makePictures(graph: ImageGraph, pictures: ReadonlyMap<string, string>, paint: Painter): Promise<MadePictures>;
