/** Has the host's AI write a cartoon and draw it, piece by piece. A piece that fails says so; nothing is put in its place. */
import { type ScriptAsk } from './ask';
import { type Cartoon, type CartoonStudio, type Drawn, type ViewId } from './types';
/** One thing that is drawn by itself: a view of the character, or the place of a shot. */
export type Part = {
    view: ViewId;
} | {
    shot: number;
};
/** What to make of a piece that is there: corrected layer by layer, or drawn anew. */
export interface Order {
    part: Part;
    note?: string;
    anew?: boolean;
}
export declare const partName: (part: Part) => string;
export declare const shows: (part: Part, view: ViewId | null, shot: number) => boolean;
export declare const drawnOf: (cartoon: Cartoon, part: Part) => Drawn;
/** The cartoon with a piece in its place. The scores of the shots that show it no longer hold. */
export declare function withDrawn(cartoon: Cartoon, part: Part, drawn: Drawn): Cartoon;
/** Draws a piece, or corrects it when `note` says how. Asked twice; a second failure leaves what was there and says why. */
export declare function drawPart(cartoon: Cartoon, { part, note, anew }: Order, studio: CartoonStudio): Promise<Drawn>;
/** Draws several pieces, a few at a time, and puts each into the cartoon as it comes. */
export declare function drawParts(cartoon: Cartoon, orders: readonly Order[], studio: CartoonStudio): Promise<Cartoon>;
/** What has not been drawn yet, the character first: its first view shows the others what it looks like. */
export declare function undrawn(cartoon: Cartoon): Part[];
/** Draws what is missing. */
export declare function drawMissing(cartoon: Cartoon, studio: CartoonStudio): Promise<Cartoon>;
/** The shots of a cartoon with nothing drawn yet. */
export declare function writeCartoon(ask: ScriptAsk, studio: CartoonStudio): Promise<Cartoon>;
