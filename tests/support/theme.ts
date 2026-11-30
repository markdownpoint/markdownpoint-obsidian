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

import { indexPresentation, slideWords } from '../../src/format/document.ts';
import { embeddedThemePaths, readThemeFiles } from '../../src/format/embedded-theme.ts';
import type { EmbeddedTheme } from '../../src/format/embedded-theme.ts';
import { placeRecord } from '../../src/format/structure.ts';
import { outlineSections, outlineSlides, slideNames } from '../../src/outline/model.ts';
import { basicThemeFiles } from '../../src/themes/basic.ts';

/**
 * Basic's master with a layout for each key, read as MarkdownPoint reads a theme's folder: its objects, or the layout's
 * own keys besides its envelope, such as its `text`.
 */
export function themeWith(layouts: Readonly<Record<string, readonly unknown[] | Readonly<Record<string, unknown>>>>): EmbeddedTheme {
    const encoder = new TextEncoder();
    const files = [
        { name: 'master.json', bytes: encoder.encode(basicThemeFiles.get('master.json') as string) },
        ...Object.entries(layouts).map(([key, layout]) => ({
            name: `${key}.json`,
            bytes: encoder.encode(
                JSON.stringify({ markdownpoint: '1.0', type: 'layout', ...(Array.isArray(layout) ? { objects: layout } : layout) })
            )
        }))
    ];
    const theme = readThemeFiles(embeddedThemePaths('deck/slides.md', { theme: 'basic' }, Object.keys(layouts))!, files);
    if (!theme) throw new Error('MarkdownPoint reads no theme of these layouts');
    return theme;
}

/**
 * Each slide's title in the outline, as the reader names it: its record in `presentation`'s slides placed on `theme` with
 * the words `markdown` holds for it, `Untitled` where it shows no words or MarkdownPoint refuses it.
 */
export function outlineTitles(
    markdown: string,
    presentation: { readonly slides: Readonly<Record<string, unknown>>; readonly [key: string]: unknown },
    theme: EmbeddedTheme,
    bodyStart = 0,
    skipped: ReadonlySet<string> = new Set()
): string[] {
    const document = indexPresentation(markdown, bodyStart)!;
    const placed = new Map(
        document.slides.map(slide => [slide.id, placeRecord(presentation.slides[slide.id], theme, slideWords(markdown, slide))])
    );
    const names = slideNames(
        markdown.slice(0, bodyStart),
        document,
        outlineSections(markdown, document),
        presentation,
        skipped,
        id => placed.get(id) ?? null
    );
    return outlineSlides(document, names, 'Untitled', skipped).map(slide => slide.title);
}
