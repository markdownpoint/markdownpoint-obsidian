/*
 * MarkdownPoint - Plugin for Obsidian
 * Copyright (c) 2026 Johan Sanneblad
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import { TFile } from 'obsidian';
import type { Vault } from 'obsidian';
import { embeddedThemePaths, readThemeFiles } from '../format/embedded-theme.ts';
import type { EmbeddedTheme } from '../format/embedded-theme.ts';

/** Whether two reads, of one file or of two, gave the same bytes. */
export function sameBytes(first: ArrayBuffer | Uint8Array, second: ArrayBuffer | Uint8Array): boolean {
    if (first.byteLength !== second.byteLength) return false;
    const view = (bytes: ArrayBuffer | Uint8Array) => (bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
    const [left, right] = [view(first), view(second)];
    // A loop, since a callback per byte takes seconds over a video's bytes.
    for (let at = 0; at < left.length; at++) if (left[at] !== right[at]) return false;
    return true;
}

/** Whether two reads of a theme read the same files, on which MarkdownPoint then places every slide alike. */
export function readsAlike(first: EmbeddedTheme, second: EmbeddedTheme): boolean {
    const files = new Map(second.files.map(file => [file.name, file.bytes]));
    return (
        first === second ||
        (first.key === second.key &&
            first.files.length === files.size &&
            first.files.every(file => {
                const bytes = files.get(file.name);
                return bytes !== undefined && sameBytes(file.bytes, bytes);
            }))
    );
}

/**
 * A presentation's theme as MarkdownPoint reads it, from every JSON file of its folder, with each of `layoutKeys` the theme
 * has and MarkdownPoint reads: none when MarkdownPoint reads no master there, as it then refuses every slide. Every file
 * of the folder decides that, so a folder whose files changed while they were read gives `changed`, with no poll or retry,
 * and a read started again can give the theme.
 */
export async function readEmbeddedThemeOrChange(
    vault: Vault,
    markdownPath: string,
    companion: unknown,
    layoutKeys: Iterable<string>
): Promise<EmbeddedTheme | 'changed' | null> {
    const paths = embeddedThemePaths(markdownPath, companion, layoutKeys);
    if (!paths) return null;
    const listed = () =>
        (vault.getFolderByPath(paths.root)?.children ?? []).filter(
            (file): file is TFile => file instanceof TFile && file.name.toLowerCase().endsWith('.json')
        );
    const files = listed();
    // Before the read, since a rename changes a file's path in place
    const named = files.map(file => file.path);
    /** Whether a JSON file was added to the folder, removed or renamed since it was listed; a renamed file keeps its object. */
    const moved = () => {
        const now = listed();
        return now.length !== files.length || files.some((file, at) => file.path !== named[at] || !now.includes(file));
    };
    const read = () => Promise.all(files.map(file => vault.readBinary(file)));
    let first: ArrayBuffer[];
    let theme: EmbeddedTheme | null;
    try {
        first = await read();
        theme = readThemeFiles(
            paths,
            files.map((file, at) => ({ name: file.name, bytes: new Uint8Array(first[at]!) }))
        );
    } catch {
        return moved() ? 'changed' : null;
    }
    // Read again whether or not the theme read, since a file caught while a sync writes it can be what refused it
    try {
        const again = await read();
        return moved() || again.some((bytes, at) => !sameBytes(bytes, first[at]!)) ? 'changed' : theme;
    } catch {
        // Each file read once already, so one that no longer reads was removed or replaced since, though the folder may
        // not list it so yet
        return 'changed';
    }
}

/** The theme `readEmbeddedThemeOrChange` reads, or none, whether it can't be read or changed while it was read. */
export async function readEmbeddedTheme(
    vault: Vault,
    markdownPath: string,
    companion: unknown,
    layoutKeys: Iterable<string>
): Promise<EmbeddedTheme | null> {
    const theme = await readEmbeddedThemeOrChange(vault, markdownPath, companion, layoutKeys);
    return theme === 'changed' ? null : theme;
}
