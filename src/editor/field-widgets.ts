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

import { Transaction } from '@codemirror/state';
import type { EditorState, Range, TransactionSpec } from '@codemirror/state';
import { Decoration, WidgetType } from '@codemirror/view';
import type { EditorView } from '@codemirror/view';
import type { MissingPlaceholder, WritingField } from './writing-fields.ts';

export function focusWritingField(view: EditorView, field: WritingField): void {
    const position = field.contentFrom;
    if (position === field.to && position === view.state.doc.length) {
        view.dispatch(endLineBreak(position));
        view.focus();
    } else if (position === field.to) insertWritingBlock(view, { from: position - 1, insert: '\n', cursor: position });
    else {
        view.dispatch({ selection: { anchor: position } });
        view.focus();
    }
}

/**
 * The line break that words written at the end of the file end with, put after the caret at `position` when the caret
 * enters that empty writing, a field's or the line of a slide with no blocks. Words then never stand at the end of the
 * file, where native redo would put the caret past a line break written after them. The line break is no edit of the
 * author's: undo leaves it, as erasing the words does, and the redo history stays as it was.
 */
export function endLineBreak(position: number): TransactionSpec {
    return {
        changes: { from: position, insert: '\n' },
        selection: { anchor: position },
        annotations: Transaction.addToHistory.of(false)
    };
}

export function insertWritingBlock(view: EditorView, insertion: { from: number; insert: string; cursor: number; endLine?: string }): void {
    if (insertion.endLine) view.dispatch(endLineBreak(view.state.doc.length));
    // Native history maps this insertion caret on redo. The previous caret may
    // belong to another field or hidden presentation metadata.
    view.dispatch({ selection: { anchor: insertion.from } });
    view.dispatch({ changes: { from: insertion.from, insert: insertion.insert }, selection: { anchor: insertion.cursor } });
    // A block written at the end of the file gets the line break its words end with, as entering it would
    if (insertion.cursor === view.state.doc.length) view.dispatch(endLineBreak(insertion.cursor));
    view.focus();
}

/** Whether a press landed in a field's header, the space it keeps above the field's ghost while the field is empty. */
function onHeader(press: MouseEvent): boolean {
    const node = press.targetNode;
    const element = node?.instanceOf(Element) ? node : node?.parentElement;
    return !!element?.closest('.markdownpoint-field-header');
}

/** A press with the primary button alone, once, which a slide's boundary and an empty field's row take. */
export function plainPress(event: MouseEvent): boolean {
    return event.button === 0 && event.detail <= 1 && !event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey;
}

class FieldHeader extends WidgetType {
    constructor(
        private readonly label: string,
        private readonly populated: boolean,
        private readonly reveal: boolean,
        private readonly opening: boolean,
        private readonly key: string
    ) {
        super();
    }
    eq(other: FieldHeader): boolean {
        return this.label === other.label && this.populated === other.populated && this.opening === other.opening && this.key === other.key;
    }
    toDOM(view: EditorView): HTMLElement {
        const element = view.dom.ownerDocument.defaultView!.createDiv({
            cls: [
                'markdownpoint-field-header',
                ...(this.populated ? [] : ['is-empty']),
                ...(this.reveal ? ['is-revealing'] : []),
                ...(this.opening ? ['is-opening'] : [])
            ]
        });
        element.createDiv({ cls: 'markdownpoint-field-label', text: this.label });
        // The space an empty field's hidden header keeps above its ghost is the field's row too: a plain press released
        // there enters the field, as a press on the ghost does
        if (!this.populated) element.dataset.emptyField = this.key;
        return element;
    }
    // A plain press reaches CodeMirror, whose style for it enters an empty field; menus listen on the DOM
    ignoreEvent(event: Event): boolean {
        return !(!this.populated && event.type === 'mousedown' && plainPress(event as MouseEvent));
    }
}

class FieldGhost extends WidgetType {
    constructor(
        private readonly field: WritingField,
        private readonly compact: boolean,
        private readonly extraClass = ''
    ) {
        super();
    }
    eq(other: FieldGhost): boolean {
        return (
            this.field.label === other.field.label &&
            this.field.contentFrom === other.field.contentFrom &&
            // A press reads the field this ghost was made for: one that gained a line, as the end of the file's does, is another
            this.field.to === other.field.to &&
            this.compact === other.compact &&
            this.extraClass === other.extraClass
        );
    }
    toDOM(view: EditorView): HTMLElement {
        const element = view.dom.ownerDocument.defaultView!.createSpan({
            cls: [
                'markdownpoint-field-ghost',
                `markdownpoint-field-${this.field.role}`,
                ...(this.compact ? ['is-compact'] : []),
                ...(this.extraClass ? [this.extraClass] : [])
            ],
            text: this.field.label,
            attr: { 'aria-hidden': 'true' }
        });
        element.addEventListener('mousedown', event => {
            if (event.button !== 0) return;
            event.preventDefault();
            // A compact empty block needs one native blank line for its caret, and an empty one at the end of the file a
            // line break after it. No placeholder words are inserted.
            focusWritingField(view, this.field);
        });
        return element;
    }
}

/** A placeholder without a block looks like its empty field; choosing it writes the marker and puts the caret in it. */
class MissingField extends WidgetType {
    constructor(
        private readonly placeholder: MissingPlaceholder,
        private readonly write: (view: EditorView, key: string) => void
    ) {
        super();
    }
    eq(other: MissingField): boolean {
        return (
            this.placeholder.key === other.placeholder.key &&
            this.placeholder.label === other.placeholder.label &&
            this.placeholder.role === other.placeholder.role &&
            this.placeholder.opening === other.placeholder.opening
        );
    }
    toDOM(view: EditorView): HTMLElement {
        const element = view.dom.ownerDocument.defaultView!.createDiv({ cls: 'markdownpoint-missing-field' });
        const header = element.createDiv({
            cls: ['markdownpoint-field-header', 'is-empty', ...(this.placeholder.opening ? ['is-opening'] : [])]
        });
        // The space the hidden header keeps above the ghost is the row's too: a plain press released there writes the block
        header.dataset.placeholder = this.placeholder.key;
        header.createDiv({ cls: 'markdownpoint-field-label', text: this.placeholder.label });
        // A button, as the missing notes' is, so the keyboard reaches it too.
        const ghost = element.createEl('button', {
            cls: ['markdownpoint-field-ghost', `markdownpoint-field-${this.placeholder.role}`, 'is-compact'],
            text: this.placeholder.label,
            attr: { type: 'button' }
        });
        ghost.addEventListener('click', () => this.write(view, this.placeholder.key));
        return element;
    }
    // A plain press above the ghost reaches CodeMirror, whose style for it writes the block; the button takes its own
    // presses, a tap's included, and menus listen on the DOM
    ignoreEvent(event: Event): boolean {
        return !(event.type === 'mousedown' && plainPress(event as MouseEvent) && onHeader(event as MouseEvent));
    }
}

export function missingFieldDecorations(
    state: EditorState,
    placeholders: readonly MissingPlaceholder[],
    write: (view: EditorView, key: string) => void
): Range<Decoration>[] {
    return placeholders.map(placeholder =>
        Decoration.widget({
            block: true,
            side: placeholder.at < state.doc.length ? -1 : 1,
            widget: new MissingField(placeholder, write)
        }).range(placeholder.at)
    );
}

export function fieldDecorations(
    state: EditorState,
    fields: readonly WritingField[],
    previous: readonly WritingField[],
    focused: boolean,
    entryPoints: ReadonlySet<number>,
    openBlanks: ReadonlySet<number>
): Range<Decoration>[] {
    const ranges: Range<Decoration>[] = [];
    const prior = new Map(previous.map(field => [field.key, field]));
    for (const field of fields) {
        const old = prior.get(field.key);
        ranges.push(
            Decoration.replace({
                block: true,
                inclusiveStart: !entryPoints.has(field.from),
                widget: new FieldHeader(field.label, field.populated, old?.populated === false && field.populated, field.opening, field.key)
            }).range(field.from, state.doc.lineAt(field.from).to)
        );
        ranges.push(...writingAreaDecorations(state, field, focused, openBlanks));
    }
    return ranges;
}

/**
 * Where a block's organizational blank line starts, the one blank line that ends it and adds no height, folded with its
 * own line break; each blank line before it is the author's spacing, and spaces after the file's last line break are a
 * row of their own, as the file's last row is. Where only such spaces follow the words, they fold, as before. Null
 * where it has none.
 */
export function blankFold(state: EditorState, field: WritingField): number | null {
    if (field.contentTo <= field.contentFrom || field.contentTo >= field.to || state.doc.lineAt(field.contentTo).from !== field.contentTo)
        return null;
    const lastBreak = state.doc.sliceString(field.contentTo, field.to).lastIndexOf('\n');
    return lastBreak < 0 ? field.contentTo : state.doc.lineAt(field.contentTo + lastBreak).from;
}

/** Where the fold from `from` ends: after the blank line's own line break, at the block's end at the latest. */
function blankFoldEnd(state: EditorState, field: WritingField, from: number): number {
    return Math.min(field.to, state.doc.lineAt(from).to + 1);
}

/**
 * Whether a selection's end stands on a block's organizational blank line, from `from`, as a caret does. A selection that
 * only passes over the line leaves it as it is.
 */
export function selectionOnBlank(state: EditorState, field: WritingField, from: number): boolean {
    const end = blankFoldEnd(state, field, from);
    const on = (position: number) => position >= from && position < end;
    return state.selection.ranges.some(range => on(range.anchor) || on(range.head));
}

/** A block's writing area. `openBlanks` names the organizational blank lines an edit left a caret on, shown until it leaves. */
export function writingAreaDecorations(
    state: EditorState,
    field: WritingField,
    focused: boolean,
    openBlanks: ReadonlySet<number>,
    accessibleName = field.label,
    extraClass = ''
): Range<Decoration>[] {
    const ranges: Range<Decoration>[] = [];
    const cursor = state.selection.main.head;
    const compact = field.contentFrom === field.to && field.to < state.doc.length;
    const active = focused && cursor >= field.contentFrom && (cursor < field.to || (field.to === state.doc.length && cursor === field.to));
    const fold = blankFold(state, field);
    const collapsedFrom = fold === null || openBlanks.has(fold) ? field.to : fold;
    const collapsedTo = collapsedFrom < field.to ? blankFoldEnd(state, field, collapsedFrom) : field.to;
    if (collapsedFrom < field.to) {
        ranges.push(Decoration.replace({ block: true, inclusiveEnd: false }).range(collapsedFrom, collapsedTo));
    }
    if (!field.populated && !active)
        ranges.push(
            Decoration.widget({
                widget: new FieldGhost(field, compact, compact ? extraClass : ''),
                block: compact,
                side: compact ? -2 : 1
            }).range(field.contentFrom)
        );
    if (!compact) {
        for (let number = state.doc.lineAt(field.contentFrom).number; number <= state.doc.lines; number++) {
            const line = state.doc.line(number);
            if (line.from > field.to || (line.from === field.to && field.to !== state.doc.length)) break;
            if (line.from >= collapsedFrom && line.from < collapsedTo) continue;
            const terminal =
                line.from === field.to &&
                line.from > field.contentFrom &&
                !(focused && state.selection.ranges.some(range => range.from <= line.to && range.to >= line.from));
            ranges.push(
                Decoration.line({
                    class: `markdownpoint-writing-field markdownpoint-field-${field.role} ${extraClass}${terminal ? ' markdownpoint-terminal-line' : ''}`,
                    ...(line.from === field.contentFrom ? { attributes: { 'aria-label': accessibleName } } : {})
                }).range(line.from)
            );
        }
    }
    return ranges;
}
