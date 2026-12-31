/** What the tests of effects and machines read a finished scene with. */
import type { DrawnNode, DrawnScene } from '../drawing';
/** Finds its way in a finished scene as the art generator does. */
export declare function reading({ nodes, edges }: Pick<DrawnScene, 'nodes' | 'edges'>): {
    byId: Map<string, DrawnNode>;
    into: (id: string, slot?: string) => string | undefined;
    held: (node: DrawnNode, param: string, time: number) => number;
    asleep: (layer: DrawnNode, time: number) => boolean;
};
/** All that would keep the art generator from drawing a scene: names, values, sockets and pictures that are not right. */
export declare function faultsOf(scene: DrawnScene, name: string, under: string): string[];
