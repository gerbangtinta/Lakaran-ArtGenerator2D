/**
 * The loop between the artist and the picture. The host's AI looks at every still, scores it and says what is wrong; those
 * pieces are corrected and looked at again; a correction that makes a picture worse is taken back. It ends by itself: when
 * every shot is good, or when nothing that is weak still gets better.
 */
import type { Cartoon, CartoonStudio } from './types';
export declare const ANYTHING_BETTER = "Draw it better: truer shapes, richer cloth and light, more care for detail.";
export interface Improved {
    cartoon: Cartoon;
    /** Rounds in which something was corrected. */
    rounds: number;
    /** Why it stopped early; null when it came to its own end. */
    notice: string | null;
}
/** Looks and corrects until every shot is good or nothing gets better. A failed look never costs the drawings. */
export declare function improve(cartoon: Cartoon, studio: CartoonStudio): Promise<Improved>;
/** Draws what is missing, then corrects. With a piece missing the person decides first: the rounds are not spent on half a film. */
export declare function finish(cartoon: Cartoon, studio: CartoonStudio): Promise<Improved>;
