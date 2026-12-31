/** What a host can have done to a cartoon, each piece of work in one call. */
import type { Cartoon, CartoonStudio } from './types';
export type CartoonWork = 
/** From a request to drawings that are ready to be filmed. */
{
    work: 'make';
    request: string;
    seconds: number;
    width: number;
    height: number;
}
/** Draws what is missing, then looks and corrects until nothing gets better. */
 | {
    work: 'finish';
    cartoon: Cartoon;
}
/** Draws one piece again, as the person says. */
 | {
    work: 'redraw';
    cartoon: Cartoon;
    shot: number;
    of: 'character' | 'place';
    note: string;
}
/** Changes nothing, for the report alone. */
 | {
    work: 'report';
    cartoon: Cartoon;
};
/** How a cartoon stands, for the person. */
export interface CartoonReport {
    /** Each shot as one flat picture (SVG), or null while a drawing of it is missing. */
    stills: Array<string | null>;
    /** What stands in the way of each shot; null for one that can be filmed. */
    troubles: Array<string | null>;
    ready: boolean;
    line: string;
}
export declare function reportOf(cartoon: Cartoon, notice?: string | null): CartoonReport;
export declare function workOnCartoon(work: CartoonWork, studio: CartoonStudio): Promise<{
    cartoon: Cartoon;
    report: CartoonReport;
}>;
