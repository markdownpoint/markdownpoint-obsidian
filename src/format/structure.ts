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

import type { EmbeddedTheme } from './embedded-theme.ts';
import { placeSlide } from '../readers/markdownpoint-readers.js';
import type { PlacedSlide, SchematicRegion } from '../readers/markdownpoint-readers.js';

export interface SlideStructure {
    readonly width: number;
    readonly height: number;
    readonly regions: readonly SchematicRegion[];
    readonly key: string;
}

/** The most columns a thumbnail tells apart: a denser grid draws as no area. */
const MAX_DRAWN_COLUMNS = 12;

/** No words: a slide placed for its record alone, as a layout's thumbnail or a new slide is. */
const NO_WORDS: Readonly<Record<string, string>> = Object.freeze({});

/**
 * A slide placed as MarkdownPoint places it on `theme`, from its record as a presentation file of `version` holds it and
 * `words`, each text block's words by its object's id: what it draws, the text placeholders it keeps and its name. Null
 * where MarkdownPoint refuses the slide or no theme was read.
 */
export function placeRecord(
    record: unknown,
    theme: EmbeddedTheme | null,
    words: Readonly<Record<string, string>> = NO_WORDS,
    version?: string
): PlacedSlide | null {
    return theme && placeSlide(theme.schematics, record, words, version);
}

/**
 * A placed slide's areas, as MarkdownPoint places them: each text it fills or holds, chart, picture and video, back to
 * front. Null for a slide MarkdownPoint refuses.
 */
export function slideStructure(placed: PlacedSlide | null): SlideStructure | null {
    if (!placed) return null;
    const { width, height } = placed.schematic;
    const regions = placed.schematic.regions.filter(
        ({ columns, gutter, width }) => columns <= MAX_DRAWN_COLUMNS && width > gutter * (columns - 1)
    );
    const geometry = { width, height, regions };
    return { ...geometry, key: JSON.stringify(geometry) };
}
