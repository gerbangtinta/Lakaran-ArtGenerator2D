/** A belt round two pulleys: both turn the same way, and the smaller one faster by as much as it is smaller. */
import { type Point } from '../drawing';
import type { Blueprint } from './kit';
import type { MachineFrame } from './types';
/** The middle of the belt, once round both pulleys the way they turn, from the middle of its upper run. The first pulley is at (0, 0), the last to its right. */
export declare function beltRound(first: number, last: number, apart: number): Point[];
export declare const lengthOf: (points: readonly Point[]) => number;
export declare function belts({ settings, fps }: Pick<MachineFrame, 'settings' | 'fps'>): Blueprint[];
