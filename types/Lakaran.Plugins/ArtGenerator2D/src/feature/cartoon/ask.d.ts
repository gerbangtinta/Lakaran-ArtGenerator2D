/** What the host's AI is asked: the shots, the character, each place, and how good the stills are. */
import { type Cartoon, type CartoonQuestion, type ViewId } from './types';
/** The sheet the character is drawn on. */
export declare const FIGURE: {
    readonly w: 1000;
    readonly h: 1400;
};
/** The sheet a place is drawn on: the film's own shape, its short side 720. */
export declare function stageOf({ width, height }: {
    width: number;
    height: number;
}): {
    w: number;
    h: number;
};
export interface ScriptAsk {
    request: string;
    seconds: number;
    width: number;
    height: number;
}
export declare function scriptQuestion({ request, seconds, width, height }: ScriptAsk): CartoonQuestion;
/** Reads the script. Its shots are made to fill the length that was asked for. Null for an answer that is none. */
export declare function readScript(answer: string, { request, seconds: asked, width, height }: ScriptAsk): Cartoon | null;
/** What is said of a drawing that came out wrong, or that the person wants otherwise. */
export interface Change {
    /** What to change, in the person's or the checker's words. */
    note: string;
    /** The drawing as it is, when there is one worth keeping. */
    before?: string;
}
export declare function figureQuestion(cartoon: Cartoon, view: ViewId, example: string | null, change?: Change): CartoonQuestion;
export declare function placeQuestion(cartoon: Cartoon, index: number, change?: Change): CartoonQuestion;
/** A shorter way to ask again, for an answer that did not come out whole. */
export declare const again: (reason: string) => string;
/** From here on a still is good enough to be left alone. */
export declare const GOOD_SCORE = 9;
/** What is said of one still. */
export interface ShotRemark {
    shot: number;
    /** 1 to 10. */
    score: number;
    /** What to correct, in a sentence or two to the artist; empty where all is good. */
    character: string;
    place: string;
}
export declare function lookQuestion(cartoon: Cartoon, pictures: string[]): CartoonQuestion;
export declare function readLook(answer: string, shots: number): {
    codes: string[];
    remarks: ShotRemark[];
} | null;
