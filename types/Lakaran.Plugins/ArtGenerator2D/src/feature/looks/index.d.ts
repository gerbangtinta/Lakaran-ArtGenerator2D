/** The looks: ways to paint a picture, each a node, so they can be laid one on another. */
export { LOOK_NODE_DEFS, LOOK_SLOT } from './Nodes';
export { isLookType, lookNamed, LOOKS, paintLooks, type LookStep } from './paint';
export { paintingsOf, resolveLooks, withLooks, type PaintedPictures, type Painter, type Painting } from './chain';
export type { Picture } from './pixels';
export type { LookType } from './types';
