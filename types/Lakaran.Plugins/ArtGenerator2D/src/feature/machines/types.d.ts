/** What a machine is drawn for, and what comes back. A frame goes in as plain values and nodes come out. */
import type { GraphNode } from '@lakaran/graph';
import type { DrawnScene, Point } from '../drawing';
export interface Box {
    x: number;
    y: number;
    w: number;
    h: number;
}
/** A value over the scene: seconds from its start and the value there, straight in between. */
export type Track = ReadonlyArray<readonly [at: number, value: number]>;
export type Side = 'above' | 'below' | 'left' | 'right';
/** A label the host will write: the part it names, the room its words take, and when it comes. */
export interface LabelRequest {
    part: string;
    width: number;
    height: number;
    /** Seconds from the scene's start; there from the first frame when left out. */
    at?: number;
}
export interface MachineSettings {
    /** Gears: the teeth of each, two to four of them, from the one that drives to the last. */
    teeth?: readonly number[];
    /** Gears and belts: turns of the first wheel for one turn of the last, where no teeth are given. */
    ratio?: number;
    /** Engines: when each of the four strokes begins, in seconds from the scene's start. */
    strokes?: readonly number[];
}
export interface MachineFrame {
    /** Every node's id starts with it, so that many scenes can share one graph. */
    id: string;
    /** The room it may take, labels included, in the film's pixels. */
    box: Box;
    /** One design pixel: what the host counts its margins and letters in. */
    unit: number;
    /** When the scene begins in the film and how long it lasts, in seconds. */
    start: number;
    seconds: number;
    /** Frames a second. A wheel that passes too many teeth from one frame to the next seems to stand still or run backwards. */
    fps: number;
    /** How long it takes to come and to go; a third of a second when left out. */
    fade?: number;
    /** The node that heads the film's picture so far, for the machine to go on from. */
    under?: string;
    dark: boolean;
    /** The film's colours as `0xrrggbb`. */
    colors: Readonly<{
        ground: number;
        ink: number;
        accent: number;
        second: number;
    }>;
    labels?: readonly LabelRequest[];
    settings?: MachineSettings;
    /** Paints it in one of the drawing styles. */
    style?: string;
}
/** Where the words of a label go. The line from them to the part is drawn with the machine. */
export interface LabelPlace extends Box {
    part: string;
}
export interface MachineReply {
    scene: DrawnScene;
    /** The same scene as one node, with what lies under it still to be wired in. It needs no pictures. */
    card: GraphNode;
    /** One for each label asked for whose part the machine has and that found room. */
    labels: LabelPlace[];
    /** The machine as it stands in the middle of the scene, with its lines: a fragment of SVG in the film's pixels. */
    still: string;
    /** Engines: when each stroke begins, from the first to the last of the scene. After the exhaust comes an intake again. */
    strokes?: readonly number[];
}
/** Where the line of a label ends on its part, for each side the label may stand on, the best side first. */
export type Part = Readonly<Partial<Record<Side, Point>>>;
/** A machine in its own units, before it is known how large it will be. */
export interface Outline {
    w: number;
    h: number;
    /** What a label may not cover. */
    solids: readonly Box[];
    parts: Readonly<Record<string, Part>>;
    /** The most design pixels one of its units may take: a small machine is not blown up. */
    most?: number;
}
