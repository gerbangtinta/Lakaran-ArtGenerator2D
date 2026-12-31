/** A cartoon film as data: one character drawn once in flat layers, and the shots it is set into. Purely 2D. */
/** How the character can be seen. `full` is head to feet; the others are cut by the foot of the frame. */
export declare const VIEWS: readonly ["front", "side", "back", "full"];
export type ViewId = (typeof VIEWS)[number];
export declare const CAMERAS: readonly ["hold", "push-in", "pull-back", "pan-left", "pan-right", "rise"];
export type CartoonCamera = (typeof CAMERAS)[number];
export declare const LIGHTS: readonly ["plain", "morning", "dusk", "night"];
export type CartoonLight = (typeof LIGHTS)[number];
export declare const AIRS: readonly ["none", "petals", "dust", "snow", "rain"];
export type CartoonAir = (typeof AIRS)[number];
/** How the places are finished by the art generator's own looks; the character keeps its clean lines. */
export declare const FINISHES: readonly ["painted", "flat", "paper"];
export type CartoonFinish = (typeof FINISHES)[number];
export declare const MOODS: readonly ["calm", "cinematic", "bright"];
export type CartoonMood = (typeof MOODS)[number];
export declare const MOVES: readonly ["still", "sway", "float", "drift"];
export type LayerMove = (typeof MOVES)[number];
/** One flat layer of a drawing, as its artist marked it. */
export interface DrawnLayer {
    id: string;
    /** SVG, without the drawing's shared `defs`. */
    svg: string;
    move: LayerMove;
    /** How strongly it moves; 1 is gentle. */
    amount: number;
    /** The point it swings round, in units of the drawing. */
    pivot: readonly [x: number, y: number] | null;
    /** How far away it is: 0.2 is the sky, 1 the character, more is nearer than that. */
    depth: number;
    /** True for what stands before the character. */
    front: boolean;
    /** Drawn only while the eyes are open, or only while they are closed. */
    eyes: 'open' | 'closed' | null;
    /** The layer it moves together with. */
    follows: string | null;
    /** One of several drawings of the same thing that are shown in turn. */
    cel: {
        name: string;
        frame: number;
        once: boolean;
    } | null;
}
export interface Drawing {
    w: number;
    h: number;
    defs: string;
    /** From the back to the front. */
    layers: DrawnLayer[];
}
/** A drawing that was asked for: it is there, or it says why it is not. */
export interface Drawn {
    drawing: Drawing | null;
    trouble: string | null;
}
export interface CartoonShot {
    id: string;
    /** What the voice says in it; it may say nothing. */
    words: string;
    seconds: number;
    view: ViewId | null;
    /** Where the character stands: its middle and its foot, and its height, all in shares of the frame. */
    x: number;
    foot: number;
    height: number;
    /** Where it has walked to by the end of the shot; the same as `x` when it stays. */
    toX: number;
    flip: boolean;
    place: string;
    action: string;
    /** Large words on the picture, such as the name of what is advertised. */
    sign: string;
    camera: CartoonCamera;
    light: CartoonLight;
    air: CartoonAir;
    drawn: Drawn;
    /** What the host's AI gave its still, 1 to 10; null while nobody has looked. */
    score: number | null;
}
export interface Cartoon {
    title: string;
    /** The film's frame, in pixels. */
    width: number;
    height: number;
    /** What the character looks like, in the words every drawing is made from. */
    character: string;
    palette: string[];
    finish: CartoonFinish;
    mood: CartoonMood;
    views: Partial<Record<ViewId, Drawn>>;
    shots: CartoonShot[];
}
/** A question for the AI of the host, which has the accounts and the keys; the art generator has none. */
export interface CartoonQuestion {
    /** What the answer is for: the shots, a drawing, or what is seen on the stills. */
    about: 'script' | 'drawing' | 'look';
    system: string;
    prompt: string;
    /** Data URLs of the pictures it has to see. */
    pictures: string[];
    maxTokens: number;
}
/** What the work leans on: the host's AI, and the page that can show and photograph a drawing. */
export interface CartoonStudio {
    /** Rejects with a `NoAnswer` when the AI took too long, and with any other error when it cannot be asked at all. */
    ask(question: CartoonQuestion): Promise<string>;
    signal: AbortSignal;
    /** Whether the browser can show the drawing. */
    shows(svg: string): Promise<boolean>;
    /** The sheets as JPEG data URLs, each cell with the still of its shot. */
    photograph(sheets: readonly CartoonSheet[], stillOf: (shot: number) => string): Promise<string[]>;
    /** What is being done now. */
    onStep?(line: string): void;
    /** The cartoon so far, each time a piece is done, so that a stop loses nothing. */
    onCartoon?(cartoon: Cartoon): void;
}
/** The AI took too long. A simpler drawing may still come. */
export declare class NoAnswer extends Error {
}
export interface CartoonSheet {
    width: number;
    height: number;
    /** Stands on the picture and nowhere in the question: only one who saw the picture can give it back. */
    code: string;
    cells: Array<{
        shot: number;
        x: number;
        y: number;
        w: number;
        h: number;
    }>;
}
/** The drawings of one piece as pictures, cut to the box that holds all of them. */
export interface CartoonSprite {
    x: number;
    y: number;
    w: number;
    h: number;
    frames: string[];
}
