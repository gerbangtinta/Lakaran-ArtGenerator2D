/**
 * Where a project lives.
 *
 * Browser storage is the default: the origin's own file system (OPFS) where it exists, `localStorage`
 * as the fallback so a browser without OPFS still keeps work. A download is the explicit copy you take
 * to another machine. No server is involved.
 */
export type StoreKind = 'opfs' | 'browser';
export declare function saveProject(name: string, text: string): Promise<StoreKind>;
export declare function loadProject(name: string): Promise<{
    text: string;
    kind: StoreKind;
} | null>;
export interface ProjectEntry {
    name: string;
    kind: StoreKind;
}
export declare function listProjects(): Promise<ProjectEntry[]>;
/** The explicit copy: a real download, named after the project. */
export declare function downloadProject(name: string, text: string): void;
/** Opens a `.lart` from disk. Resolves `null` when the picker is dismissed. */
export declare function pickProject(): Promise<{
    name: string;
    text: string;
} | null>;
