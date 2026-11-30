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

import type { ChangeSet, ChangeSpec, Text } from '@codemirror/state';
import { indexPresentation } from '../format/document.ts';
import type { DocumentBlock, DocumentSlide, PresentationDocument } from '../format/document.ts';
import { payloadContentEnd } from '../format/payload.ts';
import { textBindingLabel, textBindingName } from '../format/text-binding.ts';
import type { TextFieldLabels } from '../format/text-binding.ts';

export interface WritingField {
    readonly key: string;
    readonly opening: boolean;
    readonly role: 'title' | 'body' | 'eyebrow';
    readonly label: string;
    readonly from: number;
    readonly contentFrom: number;
    readonly contentTo: number;
    readonly to: number;
    readonly markerText: string;
    readonly populated: boolean;
}

/**
 * The empty field whose words would start at `position` right before the next marker's line or at the end of the file,
 * where entering it writes the line break those words end with, so they never stand on a marker's line, nor at the end
 * of the file, where native redo would put the caret past a line break written after them.
 */
export function compactFieldAt(fields: readonly WritingField[], position: number): WritingField | undefined {
    return fields.find(field => field.contentFrom === position && field.contentFrom === field.to);
}

/** Where a block's words stand, up to the next marker or the file's end: a field's, or the line of a slide with no blocks. */
export interface WritingStretch {
    readonly from: number;
    readonly to: number;
    /** A field's blank lines are rows the author wrote; a slide's line is held by its boundary. */
    readonly field: boolean;
}

/**
 * The blank line MarkdownPoint writes between a block's words and the next marker, kept through an edit that fills an
 * empty stretch or empties a filled one; a block with no words is that blank line alone. The draft folds that blank line
 * only below words, and shows a field's other blank lines as the rows the author wrote, so a field's first words always
 * get one more line break, and where it had that blank line, its last ones take one back, the one that ends its last
 * empty line: the field keeps its rows, filling and emptying it give each other's bytes back, the caret stays on its line
 * and spaces on a line stay off the next marker's line. A
 * slide's line with no blocks gives words a line break only where they took the blank line before the next marker, so a
 * pasted block with its own marker stands as pasted. Words that end the file stay as typed: their line break would
 * stand where they were typed, and native history would map a redo's caret past it. `changes` take `before` to `after`.
 */
export function separatorChanges(
    before: Text,
    after: Text,
    changes: ChangeSet,
    stretches: readonly WritingStretch[],
    lineBreak: string
): ChangeSpec[] {
    const kept: ChangeSpec[] = [];
    for (const stretch of stretches) {
        if (!changes.touchesRange(stretch.from, stretch.to)) continue;
        const from = changes.mapPos(stretch.from, -1);
        const to = changes.mapPos(stretch.to, 1);
        const words = after.sliceString(from, to);
        const was = before.sliceString(stretch.from, stretch.to);
        const filled = /\S/.test(words);
        // Words of the field that ends the file, edited together with the line break they ended with, or all taken away,
        // keep a line break after them, so the field keeps its line and words written there end with it
        let removesEnd = false;
        changes.iterChangedRanges((fromA, toA) => (removesEnd ||= fromA < stretch.to && toA === stretch.to));
        const keepsLine = (removesEnd && was.endsWith('\n')) || !filled;
        if (to === after.length && stretch.field && /\S/.test(was) && keepsLine && !words.endsWith('\n')) {
            kept.push({ from: to, insert: lineBreak });
            continue;
        }
        if (to === after.length || filled === /\S/.test(was)) continue;
        // A document's positions count each line break as one, whatever the file's line ends
        const separated = /\n[ \t]*\n$/;
        if (filled && (stretch.field || !separated.test(words))) kept.push({ from: to, insert: lineBreak });
        else if (!filled && separated.test(was) && words.split('\n').length > 2) {
            let at = words.lastIndexOf('\n');
            while (at > 0 && words[at - 1] !== '\n') at = words.lastIndexOf('\n', at - 1);
            if (at >= 0) kept.push({ from: from + at, to: from + at + 1 });
        }
    }
    return kept;
}

/** Every authored text block keeps its identity and source order in the draft. */
export function writingFields(markdown: string, document: PresentationDocument, labels: TextFieldLabels): WritingField[] {
    const fields: WritingField[] = [];
    for (const slide of document.slides)
        for (const block of slide.blocks) {
            if (block.kind !== 'text' || !block.id) continue;
            const name = textBindingName(block.id);
            const role = name.name === 'title' || name.name === 'eyebrow' ? name.name : 'body';
            fields.push({
                key: `${slide.id}:text:${block.id}`,
                opening: block === slide.blocks[0],
                role,
                label: textBindingLabel(name, labels),
                from: block.from,
                contentFrom: block.contentFrom,
                to: block.to,
                contentTo: payloadContentEnd(markdown, block.contentFrom, block.to),
                markerText: markdown.slice(block.from, block.contentFrom),
                populated: markdown.slice(block.contentFrom, block.to).trim().length > 0
            });
        }
    return fields;
}

/** A layout's placeholder a slide gives no block yet: it shows as its empty field, and writing there writes its marker. */
export interface MissingPlaceholder {
    readonly key: string;
    readonly slideId: string;
    readonly id: string;
    readonly role: WritingField['role'];
    readonly label: string;
    /** Where its block goes: in the layout's reading order among the placeholder blocks, else after the slide's words, before its notes. */
    readonly at: number;
    readonly opening: boolean;
}

function placeholderPosition(slide: DocumentSlide, order: readonly string[], index: number): number {
    const rank = (id: string | null) => (id === null ? -1 : order.indexOf(id));
    const words = slide.blocks.filter(block => block.kind !== 'notes');
    // What stands after a block up to the next one stays after it: a later minor's block stays after the block it follows
    const following = (block: DocumentBlock) => slide.blocks[slide.blocks.indexOf(block) + 1]?.from ?? slide.to;
    const before = words.filter(block => rank(block.id) >= 0 && rank(block.id) < index).at(-1);
    if (before) return following(before);
    const after = words.find(block => rank(block.id) > index);
    const last = words.at(-1);
    return after?.from ?? (last ? following(last) : (slide.blocks[0]?.from ?? slide.to));
}

/** The placeholders each slide's layout gives it, `placeholders` by slide, that its source has no text block for. */
export function missingPlaceholders(
    document: PresentationDocument,
    placeholders: ReadonlyMap<string, readonly string[]>,
    labels: TextFieldLabels
): MissingPlaceholder[] {
    const missing: MissingPlaceholder[] = [];
    for (const slide of document.slides) {
        const order = placeholders.get(slide.id) ?? [];
        const written = new Set(slide.blocks.flatMap(block => (block.kind === 'text' && block.id ? [block.id] : [])));
        for (const [index, id] of order.entries()) {
            if (written.has(id)) continue;
            const name = textBindingName(id);
            const at = placeholderPosition(slide, order, index);
            missing.push({
                key: `${slide.id}:text:${id}`,
                slideId: slide.id,
                id,
                role: name.name === 'title' || name.name === 'eyebrow' ? name.name : 'body',
                label: textBindingLabel(name, labels),
                at,
                opening: at === (slide.blocks[0]?.from ?? slide.to)
            });
        }
    }
    return missing;
}

export interface BlockInsertion {
    readonly from: number;
    readonly insert: string;
    readonly cursor: number;
    /** The line break the end of the file first gets, outside history, as entering its empty writing writes it */
    readonly endLine?: string;
}

/**
 * A block's marker at `at`, its caret on the block's writable line; all existing bytes and the companion stay intact.
 * `emptyEnd` says the file ends with an empty writing's marker, whose line break is that marker's own.
 */
export function blockInsertion(markdown: string, at: number, marker: string, emptyEnd = false): BlockInsertion {
    const newline = markdown.includes('\r\n') ? '\r\n' : '\n';
    // That empty writing first gets the line break entering it writes, which the block then takes as its writable line,
    // so undo leaves the caret on the writing's own line and the line break with it, as entering it does
    if (emptyEnd && at === markdown.length) return { ...blockInsertion(markdown + newline, at + newline.length, marker), endLine: newline };
    // The line break before `at`, the one before the next marker or the one that ends the file, moves after the block as
    // its writable line, and every line break before it stays. Redo then maps the insertion caret into the block, before
    // that line break, so its words end with it.
    const keeps = markdown.slice(at - newline.length, at) === newline;
    const written = markdown.slice(0, at);
    const gap = written.endsWith(newline + newline) ? '' : written.endsWith(newline) ? newline : newline + newline;
    const from = keeps ? at - newline.length : at;
    const prefix = (keeps ? newline : '') + gap + marker + newline;
    return { from, insert: prefix, cursor: from + prefix.length };
}

/** Whether the file ends with an empty writing's marker: a last slide with no blocks, or its empty last block. */
export function endsWithEmptyWriting(document: PresentationDocument, length: number): boolean {
    const slide = document.slides.at(-1);
    return slide?.to === length && (slide.blocks.at(-1)?.contentFrom ?? slide.markerTo) === length;
}

/** The marker a missing placeholder gets when the author starts writing there, checked against the whole source. */
export function validatedPlaceholderInsertion(
    markdown: string,
    document: PresentationDocument,
    placeholder: MissingPlaceholder
): BlockInsertion | null {
    const slide = document.slides.find(slide => slide.id === placeholder.slideId);
    if (!slide || slide.blocks.some(block => block.kind === 'text' && block.id === placeholder.id)) return null;
    const marker = `<!-- text: ${placeholder.id} -->`;
    const insertion = blockInsertion(markdown, placeholder.at, marker, endsWithEmptyWriting(document, markdown.length));
    const source = markdown + (insertion.endLine ?? '');
    const proposed = source.slice(0, insertion.from) + insertion.insert + source.slice(insertion.from);
    const start = Math.min(document.slides[0]?.from ?? 0, document.sections[0]?.from ?? Infinity);
    const indexed = indexPresentation(proposed, start);
    const blocks = indexed?.slides
        .find(slide => slide.id === placeholder.slideId)
        ?.blocks.filter(block => block.kind === 'text' && block.id === placeholder.id);
    return blocks?.length === 1 && blocks[0]!.contentFrom === insertion.cursor ? insertion : null;
}
