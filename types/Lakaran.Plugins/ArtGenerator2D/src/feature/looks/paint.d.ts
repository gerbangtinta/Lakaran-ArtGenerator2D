import { type Picture } from './pixels';
import type { Look, LookType } from './types';
/** Every look, in the order a menu shows them. */
export declare const LOOKS: readonly Look[];
export declare const lookNamed: (type: string) => Look | undefined;
export declare const isLookType: (type: string) => type is LookType;
/** One look of a stack, with the numbers that differ from its definition. */
export interface LookStep {
    type: LookType;
    params?: Readonly<Record<string, number>>;
}
/** Paints a picture with one look after another, the first in the list first. */
export declare function paintLooks(picture: Picture, steps: readonly LookStep[]): Picture;
