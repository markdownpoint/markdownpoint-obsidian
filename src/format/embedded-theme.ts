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

import { isLayoutKey, isThemeFilePath, isThemeKey } from './file-paths.ts';
import { readJsonObject } from './json.ts';
import { opensFormatVersion } from './format-version.ts';
import { isRecord, isUuid, presentationCompanionPath } from './recognition.ts';
import { readPresentationTheme } from '../readers/markdownpoint-readers.js';
import type { FolderFile, ThemeSchematics } from '../readers/markdownpoint-readers.js';

export interface EmbeddedThemeDocument {
    readonly path: string;
    readonly source: string;
    readonly value: Readonly<Record<string, unknown>>;
}

/** A theme's documents, by their paths in the presentation's folder. */
export interface ThemeDocuments {
    readonly key: string;
    readonly id: string;
    readonly root: string;
    readonly master: EmbeddedThemeDocument;
    readonly layouts: ReadonlyMap<string, EmbeddedThemeDocument>;
}

/** A presentation's theme as MarkdownPoint reads it: its documents, and what MarkdownPoint places a slide's objects on. */
export interface EmbeddedTheme extends ThemeDocuments {
    readonly schematics: ThemeSchematics;
    /** Every file of its folder, which MarkdownPoint read it from. */
    readonly files: readonly FolderFile[];
}

export interface EmbeddedThemePaths {
    readonly key: string;
    readonly root: string;
    readonly master: string;
    readonly layouts: ReadonlyMap<string, string>;
}

/** Current format1 embedded snapshot paths; global Theme discovery is separate. */
export function embeddedThemePaths(markdownPath: string, companion: unknown, layoutKeys: Iterable<string>): EmbeddedThemePaths | null {
    if (
        !presentationCompanionPath(markdownPath) ||
        markdownPath.includes('\\') ||
        markdownPath.split('/').some(part => !part || part === '.' || part === '..') ||
        !isRecord(companion) ||
        !isThemeKey(companion.theme)
    )
        return null;
    const keys = new Set(layoutKeys);
    for (const key of keys) if (!isLayoutKey(key)) return null;
    const root = markdownPath.slice(0, markdownPath.lastIndexOf('/') + 1) + `themes/${companion.theme}`;
    return {
        key: companion.theme,
        root,
        master: root + '/master.json',
        layouts: new Map([...keys].map(key => [key, `${root}/${key}.json`]))
    };
}

/** Validate the supported Theme envelope while keeping its original source separately. */
export function themeDocument(source: string, type: 'master' | 'layout'): Record<string, unknown> | null {
    const value = readJsonObject(source);
    if (!value || !opensFormatVersion(value.markdownpoint) || value.type !== type || (type === 'master' && !isUuid(value.id))) return null;
    return value;
}

/** A theme file's text as Obsidian reads it, a byte order mark kept. */
const themeText = (bytes: Uint8Array) => new TextDecoder('utf-8', { ignoreBOM: true }).decode(bytes);

/**
 * The theme of `paths` as MarkdownPoint reads it from `files`, every file of its folder, with each of its layouts the
 * theme has and MarkdownPoint reads: none when MarkdownPoint reads no master there, as it then refuses every slide.
 */
export function readThemeFiles(paths: EmbeddedThemePaths, files: readonly FolderFile[]): EmbeddedTheme | null {
    const reading = readPresentationTheme(paths.key, files);
    if (!reading.reads) return null;
    const reads = new Set(reading.theme.layouts.flatMap(layout => (layout.reads ? [layout.key] : [])));
    const document = (path: string, type: 'master' | 'layout'): EmbeddedThemeDocument | null => {
        const file = files.find(file => `${paths.root}/${file.name}` === path);
        const source = file && themeText(file.bytes);
        const value = source !== undefined && themeDocument(source, type);
        return value ? { path, source, value } : null;
    };
    const master = document(paths.master, 'master');
    if (!master || !isUuid(master.value.id)) return null;
    // A layout MarkdownPoint reads that the plugin doesn't is left out, as one it doesn't read
    const layouts = [...paths.layouts].flatMap(([key, path]) => {
        const layout = reads.has(key) && document(path, 'layout');
        return layout ? [[key, layout] as const] : [];
    });
    return {
        key: paths.key,
        id: master.value.id,
        root: paths.root,
        master,
        layouts: new Map(layouts),
        schematics: reading.schematics,
        files
    };
}

/** Files declared by a theme's media objects, overrides, and embedded fonts. */
export function themeFilePaths(theme: ThemeDocuments): readonly string[] | null {
    const paths = new Set<string>();
    const add = (value: unknown): boolean => {
        if (value === undefined || value === null) return true;
        if (!isThemeFilePath(value)) return false;
        paths.add(value);
        return true;
    };
    for (const document of [theme.master, ...theme.layouts.values()]) {
        const level = document.value;
        const own: readonly unknown[] = Array.isArray(level.objects) ? level.objects : [];
        const objects = [...own, ...(isRecord(level.overrides) ? Object.values(level.overrides) : [])];
        for (const object of objects) {
            if (!isRecord(object)) continue;
            const files = isRecord(object.file) ? Object.values(object.file) : [object.file];
            if (!files.every(add)) return null;
            if (typeof object.poster === 'string' && !add(object.poster)) return null;
        }
    }
    const fonts = theme.master.value['font-files'];
    if (isRecord(fonts)) for (const files of Object.values(fonts)) if (!Array.isArray(files) || !files.every(add)) return null;
    return [...paths];
}
