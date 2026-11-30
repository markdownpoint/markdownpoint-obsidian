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
import type { PreparedPart } from './insert.ts';
import { isStableId } from './recognition.ts';
import { placeRecord } from './structure.ts';

export function layoutName(key: string, value: Record<string, unknown>): string {
    if (typeof value.name === 'string' && value.name.trim()) return value.name;
    const words = key.replace(/[-_]+/g, ' ');
    return words.charAt(0).toUpperCase() + words.slice(1);
}

/** The theme's layouts in its master's `layout-order`, then those it doesn't list, sorted by key, as the format publishes. */
export function orderedLayouts(theme: EmbeddedTheme): string[] {
    const order = theme.master.value['layout-order'];
    const first = Array.isArray(order) ? order.filter((key): key is string => typeof key === 'string' && theme.layouts.has(key)) : [];
    return [...new Set([...first, ...[...theme.layouts.keys()].sort()])];
}

/**
 * A new slide is its marker and its first placeholder's, where the author starts writing. Every other placeholder
 * gets its marker once it has words, as the MarkdownPoint app writes a slide; sample words stay in the theme.
 */
export function prepareNewSlide(theme: EmbeddedTheme, layoutKey: string, id: string): PreparedPart | null {
    const record = { layout: layoutKey };
    const placeholders = theme.layouts.has(layoutKey) ? (placeRecord(record, theme)?.placeholders ?? null) : null;
    const first = placeholders?.[0];
    if (!isStableId(id) || !placeholders || (first !== undefined && !isStableId(first))) return null;
    const markers = [`<!-- slide: ${id} -->`, ...(first === undefined ? [] : [`<!-- text: ${first} -->`])];
    return { id, record: JSON.stringify(record), markdown: markers.join('\n\n') + '\n' };
}
