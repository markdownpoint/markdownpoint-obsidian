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

import assert from 'node:assert/strict';
import { afterEach, test, vi } from 'vitest';
import { EditorState } from '@codemirror/state';
import type { TransactionSpec } from '@codemirror/state';
import { EditorView, WidgetType } from '@codemirror/view';
import type { ViewUpdate } from '@codemirror/view';
import { editorInfoField, editorLivePreviewField } from './support/obsidian.ts';
import { HeadlessElement, headlessWindow, pointer } from './support/dom.ts';
import type { Pointer } from './support/dom.ts';
import { indexPresentation } from '../src/format/document.ts';
import { isRecord } from '../src/format/recognition.ts';
import { PresentationEditor } from '../src/editor/presentation-editor.ts';
import { NotesUi } from '../src/settings/notes-ui.ts';
import type { PresentationReader } from '../src/presentation/reader.ts';

// Each slide's Body is empty in its own way: a placeholder with no block yet, as a new slide's, a block with its blank
// line, a block with no line of its own, and the empty writing at the end of the file
const deck =
    '<!-- slide: missing -->\n\n<!-- text: title -->\nHow I take notes\n\n' +
    '<!-- slide: blank -->\n\n<!-- text: title -->\nWith a blank body\n\n<!-- text: body -->\n\n' +
    '<!-- slide: compact -->\n\n<!-- text: title -->\nWith a compact body\n\n<!-- text: body -->\n' +
    '<!-- slide: last -->\n\n<!-- text: title -->\nThe last slide\n\n<!-- text: body -->\n';
const titles: Record<string, string> = {
    missing: 'How I take notes',
    blank: 'With a blank body',
    compact: 'With a compact body',
    last: 'The last slide'
};

afterEach(() => {
    vi.unstubAllGlobals();
});

/**
 * The draft as a view shows it, its caret at `caret`, by default in the title of `slideId`, with the document listeners
 * and timers a press uses, and whether a change scrolled the caret into view.
 */
function draft(slideId: string, caret = deck.indexOf(titles[slideId]!)) {
    const placeholders = new Map(Object.keys(titles).map(id => [id, ['title', 'body']]));
    const reader = {
        snapshot(_file: unknown, markdown: string) {
            const document = indexPresentation(markdown, 0);
            return (
                document && {
                    id: 'presentation',
                    bodyStart: 0,
                    document,
                    images: new Map(),
                    placeholders,
                    outline: { slides: document.slides.map(slide => ({ id: slide.id, skipped: false })), sections: [] }
                }
            );
        },
        matchesIdentity: () => true
    } as unknown as PresentationReader;
    const owner = new PresentationEditor(
        reader,
        new NotesUi({ loadLocalStorage: () => null, saveLocalStorage: () => undefined }),
        () => {}
    );
    owner.load();
    const listeners = new Map<string, (event: Partial<MouseEvent>) => void>();
    const timers: (() => void)[] = [];
    const view = {
        state: EditorState.create({
            doc: deck,
            selection: { anchor: caret },
            extensions: [editorInfoField, editorLivePreviewField, owner.extension]
        }),
        focused: false,
        scrolled: false,
        contentDOM: { contains: () => true },
        dom: {
            ownerDocument: {
                defaultView: { ...headlessWindow, setTimeout: (callback: () => void) => timers.push(callback) },
                addEventListener: (type: string, listener: (event: Partial<MouseEvent>) => void) => listeners.set(type, listener),
                removeEventListener: (type: string) => listeners.delete(type)
            }
        },
        dispatch(...specs: TransactionSpec[]) {
            const transaction = view.state.update(...specs);
            view.scrolled ||= transaction.scrollIntoView;
            view.state = transaction.state;
        },
        focus() {
            view.focused = true;
        }
    };
    // A view the editor drew in, as its view plugin registers each
    (owner as unknown as { views: Set<unknown> }).views.add(view);
    return { view, listeners, timers };
}

type Draft = ReturnType<typeof draft>;

/** The part with class `cls` of what the draft draws for the Body row of `slideId`, and the widget that drew it. */
function bodyPart(draft: Draft, slideId: string, cls: string): { widget: WidgetType; element: HeadlessElement } {
    const { view } = draft;
    const slide = indexPresentation(view.state.doc.toString(), 0)!.slides.find(slide => slide.id === slideId)!;
    const body = slide.blocks.find(block => block.id === 'body');
    // A placeholder with no block stands at its slide's end; a block's header on its marker, its ghost at its words
    const at = body ? [body.from, body.contentFrom] : [slide.to];
    const found: { widget: WidgetType; element: HeadlessElement }[] = [];
    for (const decorations of view.state.facet(EditorView.decorations)) {
        if (typeof decorations === 'function') continue;
        for (const cursor = decorations.iter(); cursor.value; cursor.next()) {
            const spec: unknown = cursor.value.spec;
            const widget = isRecord(spec) ? spec.widget : undefined;
            if (!(widget instanceof WidgetType) || !at.includes(cursor.from)) continue;
            if (!['MissingField', 'FieldHeader', 'FieldGhost'].includes(widget.constructor.name)) continue;
            const drawn = widget.toDOM(view as unknown as EditorView) as unknown as HeadlessElement;
            for (const element of drawn.all(cls)) found.push({ widget, element });
        }
    }
    assert.equal(found.length, 1, `${slideId}: one ${cls}`);
    return found[0]!;
}

/**
 * A press on `part`, as CodeMirror routes it: the widget says whether it takes the press and the editor's styles whether
 * one handles it. In an editor without focus CodeMirror sets the caret it had again, `refocus`. The pointer then moves
 * through `path` and is released at its end, and the timers run.
 */
function press(
    draft: Draft,
    part: { widget: WidgetType; element: HeadlessElement },
    values: Partial<Pointer> = {},
    { path = [], refocus = false }: { path?: readonly (readonly [number, number])[]; refocus?: boolean } = {}
) {
    const { view, listeners, timers } = draft;
    const event = { ...pointer(values), type: 'mousedown', targetNode: part.element } as unknown as MouseEvent;
    if (part.widget.ignoreEvent(event)) return;
    for (const make of view.state.facet(EditorView.mouseSelectionStyle)) {
        const handled = make(view as unknown as EditorView, event);
        if (!handled) continue;
        if (refocus) {
            const transaction = view.state.update({ selection: handled.get(event, false, false), userEvent: 'select.pointer' });
            view.state = transaction.state;
            handled.update({
                docChanged: transaction.docChanged,
                transactions: [transaction],
                state: transaction.state
            } as unknown as ViewUpdate);
        }
        for (const [clientX, clientY] of path) {
            handled.get({ ...event, clientX, clientY }, false, false);
            listeners.get('mousemove')?.({ buttons: 1, clientX, clientY });
        }
        const [clientX, clientY] = path.at(-1) ?? [0, 0];
        listeners.get('mouseup')?.({ button: 0, clientX, clientY });
        for (const timer of timers.splice(0)) timer();
        return;
    }
}

/** Whether the caret writes in the Body of `slideId`, and the editor has the keys. */
function writesInBody({ view }: Draft, slideId: string): boolean {
    const body = indexPresentation(view.state.doc.toString(), 0)!
        .slides.find(slide => slide.id === slideId)!
        .blocks.find(block => block.id === 'body');
    const head = view.state.selection.main.head;
    return view.focused && body !== undefined && head >= body.contentFrom && head <= body.to;
}

test("a plain press released on an empty field's row, the space its hidden header keeps above the ghost included, writes in it", () => {
    // Obsidian's instanceOf(Element) test, for the parts these tests draw without a DOM
    vi.stubGlobal('Element', HeadlessElement);
    for (const slideId of Object.keys(titles)) {
        const unchanged = (draft: Draft, what: string) => {
            assert.equal(draft.view.state.doc.toString(), deck, `${slideId}: ${what} writes nothing`);
            assert.equal(draft.view.state.selection.main.head, deck.indexOf(titles[slideId]!), `${slideId}: ${what} keeps the caret`);
        };
        // The space above the ghost, which shows nothing while the field is empty
        let row = draft(slideId);
        press(row, bodyPart(row, slideId, 'markdownpoint-field-header'));
        assert.ok(writesInBody(row, slideId), `${slideId}: a press above the ghost writes in Body`);
        assert.ok(row.view.scrolled, `${slideId}: the caret is scrolled into view`);
        // Released on the ghost, a few pixels below, it is the same click
        row = draft(slideId);
        press(row, bodyPart(row, slideId, 'markdownpoint-field-header'), {}, { path: [[0, 3]] });
        assert.ok(writesInBody(row, slideId), `${slideId}: a press above the ghost released on it writes in Body`);
        // The ghost itself, which takes its own press: a placeholder's button its click, as a tap gives it too
        row = draft(slideId);
        const ghost = bodyPart(row, slideId, 'markdownpoint-field-ghost');
        assert.ok(ghost.widget.ignoreEvent({ ...pointer(), type: 'mousedown', targetNode: ghost.element } as unknown as Event));
        ghost.element.fire(slideId === 'missing' ? 'click' : 'mousedown');
        assert.ok(writesInBody(row, slideId), `${slideId}: a press on the ghost writes in Body`);
        // A drag that goes past the threshold and comes back, the other button, a second click and a press that selects with
        // a modifier leave the caret where it was
        for (const [what, values, path] of [
            [
                'a drag out and back',
                {},
                [
                    [20, 0],
                    [0, 0]
                ]
            ],
            ['the other button', { button: 2 }, []],
            ['a second click', { detail: 2 }, []],
            ['a shift-press', { shiftKey: true }, []]
        ] as const) {
            row = draft(slideId);
            press(row, bodyPart(row, slideId, 'markdownpoint-field-header'), values, { path });
            unchanged(row, what);
        }
    }
    // In an editor without focus whose caret stands in the empty writing at the end of the file, CodeMirror sets that caret
    // again as the press starts, and the end of the file takes its line break: the press still enters the field it is on
    let row = draft('blank', deck.length);
    press(row, bodyPart(row, 'blank', 'markdownpoint-field-header'), {}, { refocus: true });
    assert.ok(writesInBody(row, 'blank'), 'a press in an editor without focus writes in Body');
    // A key on a placeholder's button writes its block, as its click does
    row = draft('missing');
    bodyPart(row, 'missing', 'markdownpoint-field-ghost').element.fire('click', { detail: 0 });
    assert.ok(writesInBody(row, 'missing'), 'a key on the ghost writes in Body');
});
