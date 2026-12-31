/**
 * A drawn 2D mouth: visemes for speech and reactions, seen from nine angles and anything between.
 *
 * It is flat shapes only. A turn of the head narrows the far side and slides the mouth a little; a look up or down bends
 * the line of the lips. The mouth shape comes from a track of cues (`0:rest, 0.2:a, 1-2:shock`), so speech can be
 * matched to a voice and a reaction can be laid over it.
 */
import type { FrameOp } from '@lakaran/compositor';
import type { GraphNode, NodeDef } from '@lakaran/graph';
export declare const MOUTH_TYPE = "mouth";
/** The voice a mouth is matched to. */
export declare const VOICE_SLOT = "voice";
export declare const MOUTH_STYLE_TYPE = "mouth-style";
/** Where a mouth takes a `mouth-style`, a preset of one's own. */
export declare const MOUTH_STYLE_SLOT = "style";
/** Where a mouth takes a `track-point` that says where the face is. */
export declare const MOUTH_FACE_SLOT = "face";
/** How a mouth looks, as against what it is doing. A preset is exactly these. */
export interface MouthLook {
    lipUpper: number;
    lipLower: number;
    bow: number;
    bowWidth: number;
    seam: number;
    cleft: number;
    shade: number;
    lipColor: number;
    lineColor: number;
    line: number;
    stretchX: number;
    stretchY: number;
    corners: number;
    gloss: number;
    teeth: number;
    tongue: number;
    insideColor: number;
    teethColor: number;
    tongueColor: number;
}
/** The presets that come with Lakaran. They live in code, so no project can change them; a project edits copies. */
export declare const MOUTH_PRESETS: readonly {
    name: string;
    look: MouthLook;
}[];
/** The sounds of speech, in the order they are saved. */
export declare const VISEMES: readonly ["rest", "m", "a", "e", "i", "o", "u", "f", "l", "s"];
export declare const REACTIONS: readonly ["smile", "laugh", "shout", "shock", "sad", "angry", "smirk", "fear"];
export declare const MOUTH_SHAPES: readonly ["rest", "m", "a", "e", "i", "o", "u", "f", "l", "s", "smile", "laugh", "shout", "shock", "sad", "angry", "smirk", "fear"];
export type MouthShape = (typeof MOUTH_SHAPES)[number];
export declare const MOUTH_VIEWS: readonly ["Front", "Left", "Right", "Up", "Down", "Up left", "Up right", "Down left", "Down right"];
export declare const MOUTH_NODE_DEF: NodeDef<typeof MOUTH_TYPE, 'vector'>;
export declare const MOUTH_STYLE_DEF: NodeDef<typeof MOUTH_STYLE_TYPE, 'vector'>;
/** The look a mouth is drawn with: its own preset if one is wired, else the built-in it names, else its own settings. */
export declare function mouthLook(node: GraphNode, style?: GraphNode): MouthLook;
export interface MouthCue {
    time: number;
    shape: MouthShape;
    /** Set for a cue that holds from `time` to here, whatever else the track says. */
    until?: number;
}
/** Reads `"0:rest, 0.2:a, 1-2:shock"`. What cannot be read is left out. */
export declare function parseMouthCues(text: string | undefined): MouthCue[];
export declare const writeMouthCues: (cues: readonly MouthCue[]) => string;
/** The shape at a time: a held cue first, else the last one begun. */
export declare function mouthShapeAt(node: GraphNode, time: number): MouthShape;
export declare function evaluateMouth(node: GraphNode, time?: number, style?: GraphNode): FrameOp[];
