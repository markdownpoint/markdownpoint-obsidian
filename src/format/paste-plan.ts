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

import { planSlidePaste } from '../readers/markdownpoint-readers.js';
import type { PasteSlideSource, PasteSourceTheme, SlidePastePlan, ThemeSchematics } from '../readers/markdownpoint-readers.js';
import type { CapturedPart } from './capture.ts';
import type { SlideClipboard } from './clipboard.ts';
import { indexPresentation, slideWords } from './document.ts';
import type { ThemeDocuments } from './embedded-theme.ts';
import { readJsonObject } from './json.ts';
import { prepareCopiedPart } from './prepare-copy.ts';

/** The theme slides were copied from, as a copy carries its texts: its master, and the layouts it carries, by key. */
function pasteSourceTheme(theme: ThemeDocuments): PasteSourceTheme {
    return {
        themeKey: theme.key,
        master: theme.master.source,
        layouts: [...theme.layouts].map(([key, layout]) => ({ key, source: layout.source }))
    };
}

/** Each copied slide as its files hold it: its record, and its words and notes as they stand under their markers. */
function pasteSlideSources(captured: readonly CapturedPart[]): PasteSlideSource[] | null {
    const slides: PasteSlideSource[] = [];
    for (const part of captured) {
        const document = indexPresentation(part.markdown, 0);
        const slide = document?.slides[0];
        const record = readJsonObject(part.record);
        if (!document || document.slides.length !== 1 || document.sections.length || !slide || slide.id !== part.id || !record) return null;
        const notes = slide.blocks.find(block => block.kind === 'notes');
        slides.push({
            id: part.id,
            record,
            words: slideWords(part.markdown, slide),
            ...(notes ? { notes: part.markdown.slice(notes.contentFrom, notes.to) } : {})
        });
    }
    return slides;
}

/**
 * Copied slides pasted onto `destination`, the theme of the presentation they go into, as MarkdownPoint's paste lays them
 * out, each taking the id `slideIds` gives it, in their order: null where a copied slide doesn't read as one slide.
 * `from` names each slide as it was copied, where its words already name the ids it takes.
 */
export function planCopiedSlides(
    theme: ThemeDocuments,
    captured: readonly CapturedPart[],
    destination: ThemeSchematics,
    slideIds: readonly string[],
    version?: string,
    from: readonly string[] = captured.map(part => part.id)
): SlidePastePlan | null {
    const sources = pasteSlideSources(captured);
    const slides = sources && sources.map((slide, at) => ({ ...slide, id: from[at]! }));
    return (
        slides &&
        planSlidePaste({ source: pasteSourceTheme(theme), destination, slides, slideIds, ...(version === undefined ? {} : { version }) })
    );
}

/** Whether two slide records' texts hold the same JSON value, however their keys are ordered and spaced. */
export function sameRecord(first: string, second: string): boolean {
    const canonical = (value: unknown): unknown =>
        Array.isArray(value)
            ? value.map(canonical)
            : value !== null && typeof value === 'object'
              ? Object.fromEntries(
                    Object.keys(value)
                        .sort()
                        .map(key => [key, canonical((value as Record<string, unknown>)[key])])
                )
              : value;
    const [a, b] = [readJsonObject(first), readJsonObject(second)];
    return a !== null && b !== null && JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
}

/** The text blocks' ids a page's markers name, in the page's order, which is the writing fields' order. */
const textMarkers = (markdown: string) => {
    const slide = indexPresentation(markdown, 0)?.slides[0];
    return slide ? slide.blocks.flatMap(block => (block.kind === 'text' && block.id !== null ? [block.id] : [])) : null;
};

/**
 * A clipboard's slides, `captured` as its files name them now, pasted onto `destination` with the ids `slideIds` gives
 * them. Their links to one another and their markers take those ids first, as the plugin prepares a copy, which changes
 * nothing else in their words, so the plan leaves the words it places as they stand, such as an Obsidian footnote; the
 * plan still knows each slide by its copied id, for a link it finds as a placeholder becomes an object. A slide the plan
 * leaves on its own layout with every block where it was keeps its page as written, its authored blank lines among it,
 * and a record the plan only respells keeps its text, its unknown keys and numbers as they were.
 */
export function planClipboardSlides(
    packet: SlideClipboard,
    captured: readonly CapturedPart[],
    destination: ThemeSchematics,
    slideIds: readonly string[]
): SlidePastePlan | null {
    const ids = new Map(captured.map((part, at) => [part.id, slideIds[at]!]));
    const prepared: CapturedPart[] = [];
    for (const part of captured) {
        const schemas = packet.schemas.get(part.id);
        const copy = schemas && prepareCopiedPart(part, ids, schemas);
        if (!copy) return null;
        prepared.push(copy);
    }
    const plan = planCopiedSlides(
        packet.theme,
        prepared,
        destination,
        slideIds,
        packet.version,
        captured.map(part => part.id)
    );
    if (!plan?.pastes) return plan;
    return {
        pastes: true,
        slides: plan.slides.map((slide, at) => {
            const own = prepared[at]!;
            const record = sameRecord(slide.record, own.record) ? own.record : slide.record;
            const layout = readJsonObject(own.record)?.layout;
            const markers = textMarkers(slide.markdown);
            const unmoved =
                slide.layout === layout &&
                !Object.keys(slide.cameFrom).length &&
                markers !== null &&
                markers.join(' ') === textMarkers(own.markdown)?.join(' ');
            return { ...slide, record, markdown: unmoved ? own.markdown : slide.markdown };
        })
    };
}
