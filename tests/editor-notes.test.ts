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
import { test } from 'vitest';
import { EditorSelection, EditorState, StateEffect } from '@codemirror/state';
import type { SelectionRange, TransactionSpec } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import { codeFolding, foldEffect, foldedRanges } from '@codemirror/language';
import { editorInfoField, editorLivePreviewField } from './support/obsidian.ts';
import { indexPresentation } from '../src/format/document.ts';
import { isRecord } from '../src/format/recognition.ts';
import { slideNotes } from '../src/editor/notes.ts';
import { notesDecorations } from '../src/editor/notes-widgets.ts';
import { PresentationEditor } from '../src/editor/presentation-editor.ts';
import { NotesUi } from '../src/settings/notes-ui.ts';
import type { PresentationReader } from '../src/presentation/reader.ts';

/** Where the notes decorations let a line take the direction of its own text. */
function autoDirectionLines(markdown: string, open: boolean): number[] {
    const slots = slideNotes(markdown, indexPresentation(markdown, 0)!, 'Notes');
    const opened = new Set(open ? slots.map(slot => slot.slideId) : []);
    const actions = { toggle: () => undefined, edit: () => undefined };
    return notesDecorations(EditorState.create({ doc: markdown }), slots, opened, false, new Set(), actions, new Set())
        .filter(range => {
            const spec: unknown = range.value.spec;
            return isRecord(spec) && isRecord(spec.attributes) && spec.attributes.dir === 'auto';
        })
        .map(range => range.from);
}

test("an open note's first line takes its own text direction beside the hidden notes marker", () => {
    const markdown =
        '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n<!-- notes -->\nPause here.\nThen go on.\n<!-- slide: second -->\n';
    assert.deepEqual(autoDirectionLines(markdown, true), [markdown.indexOf('Pause here.')]);
    assert.deepEqual(autoDirectionLines(markdown, false), []);
    assert.deepEqual(autoDirectionLines('<!-- slide: first -->\n<!-- notes -->\n<!-- slide: second -->\n', true), []);
});

/** The draft's presenter notes rows; the widget class is internal to the editor. */
function notesRows(state: EditorState): number {
    let rows = 0;
    for (const decorations of state.facet(EditorView.decorations)) {
        if (typeof decorations === 'function') continue;
        for (const cursor = decorations.iter(); cursor.value; cursor.next()) {
            const spec: unknown = cursor.value.spec;
            if (isRecord(spec) && spec.widget?.constructor.name === 'NotesDisclosure') rows++;
        }
    }
    return rows;
}

/** The editor over `source` in Live Preview, reading it as MarkdownPoint does. */
function presentationState(source: string, notes: NotesUi): EditorState {
    return presentation(source, notes).state;
}

/** The editor over `source` in Live Preview, whose body starts at `bodyStart`, below its properties, and the draft's owner. */
function presentation(source: string, notes: NotesUi, bodyStart = 0): { state: EditorState; owner: PresentationEditor } {
    const reader = {
        snapshot(_file: unknown, markdown: string) {
            const document = indexPresentation(markdown, bodyStart);
            return (
                document && {
                    id: 'presentation',
                    bodyStart,
                    document,
                    images: new Map(),
                    placeholders: new Map(),
                    outline: { slides: document.slides.map(slide => ({ id: slide.id, skipped: false })), sections: [] }
                }
            );
        },
        matchesIdentity: () => true
    } as unknown as PresentationReader;
    const owner = new PresentationEditor(reader, notes, () => undefined);
    const extensions = [editorInfoField, editorLivePreviewField, owner.extension, EditorState.allowMultipleSelections.of(true)];
    return { state: EditorState.create({ doc: source, extensions }), owner };
}

/** A caret's step by one position the way it goes, over the ranges the editor holds atomic, as the editor's own step goes. */
function charStep(state: EditorState): (range: SelectionRange, forward: boolean) => SelectionRange {
    const atomic = state.facet(EditorView.atomicRanges).map(ranges => ranges({ state } as unknown as EditorView));
    return (range, forward) => {
        let at = Math.max(0, Math.min(state.doc.length, range.head + (forward ? 1 : -1)));
        for (const set of atomic)
            set.between(at, at, (from, to) => {
                if (from < at && at < to) at = forward ? to : from;
            });
        return EditorSelection.cursor(at);
    };
}

/** Where Left or Right leaves the carets at `heads`, a selection's anchor and head as a pair, in `state`. */
function press(state: EditorState, owner: PresentationEditor, forward: boolean, ...heads: (number | [number, number])[]): EditorState {
    const ranges = heads.map(head => (typeof head === 'number' ? EditorSelection.cursor(head) : EditorSelection.range(...head)));
    const start = state.update({ selection: EditorSelection.create(ranges) }).state;
    const step = charStep(start);
    const selection =
        owner.passHiddenLines(start, forward, step) ??
        EditorSelection.create(
            start.selection.ranges.map(range =>
                range.empty ? step(range, forward) : EditorSelection.cursor(forward ? range.to : range.from)
            )
        );
    return start.update({ selection, userEvent: 'select' }).state;
}

const closedNotesUi = () => new NotesUi({ loadLocalStorage: () => null, saveLocalStorage: () => undefined });

test('slides without notes keep their notes row while an unclosed fence stops parsing', () => {
    const source = '<!-- slide: first -->\n<!-- text: body -->\nWords.\n\n<!-- slide: second -->\n<!-- text: body -->\nMore.\n';
    let state = presentationState(source, closedNotesUi());
    assert.equal(notesRows(state), 2);
    state = state.update({ changes: { from: source.indexOf('Words.'), insert: '~~~js\n' } }).state;
    assert.equal(indexPresentation(state.doc.toString(), 0), null);
    assert.equal(notesRows(state), 2);
});

test("the author's keys and pointer stop on the last line shown, not at the file's end inside closed notes", () => {
    const first = '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n';
    const source = `${first}<!-- slide: last -->\n<!-- text: body -->\nLast words.\n\n<!-- notes -->\nPause.\n`;
    const end = source.indexOf('Last words.') + 'Last words.'.length;
    const notes = closedNotesUi();
    let state = presentationState(source, notes);
    const at = (spec: TransactionSpec) => state.update(spec).state.selection.main;
    for (const userEvent of ['select', 'select.pointer']) assert.equal(at({ selection: { anchor: source.length }, userEvent }).head, end);
    // Right past the words: the folded blank line and the notes' row are no stops either
    for (const anchor of [end + 1, source.indexOf('<!-- notes -->')])
        assert.equal(at({ selection: { anchor }, userEvent: 'select' }).head, end);
    // Up from there goes back to the column Down left
    const down = at({ selection: EditorSelection.create([EditorSelection.cursor(source.length, 0, undefined, 37)]), userEvent: 'select' });
    assert.deepEqual([down.head, down.goalColumn], [end, 37]);
    // A selection that runs through the notes, as Select All's, keeps them; the editor's own caret goes where it is put
    assert.equal(at({ selection: { anchor: 0, head: source.length }, userEvent: 'select' }).head, source.length);
    assert.equal(at({ selection: { anchor: source.length } }).head, source.length);
    notes.setOpen('presentation', 'last', true);
    state = state.update({ selection: { anchor: 0 } }).state;
    assert.equal(at({ selection: { anchor: source.length }, userEvent: 'select' }).head, source.length);
    // The last line shown: an empty field's ghost line; a compact field's ghost, which the keys enter by giving it its
    // line; the blank line a field shows, not the one it folds; the blank line under a section's heading, above a slide
    // of notes alone
    const title = `${first}<!-- slide: last -->\n<!-- text: title -->\nLast words.\n\n`;
    const part = `<!-- section: one -->\n# One\n\n${first}<!-- section: part -->\n# Part\n\n`;
    for (const [above, landing] of [
        [`${title}<!-- text: body -->\n\n`, `${title}<!-- text: body -->\n`.length],
        [`${title}<!-- text: body -->\n`, `${title}<!-- text: body -->\n`.length],
        [`${title}\n`, title.length - '\n'.length],
        [`${part}<!-- slide: last -->\n\n`, `${part.trimEnd()}\n`.length]
    ] as const) {
        const markdown = `${above}<!-- notes -->\nPause.\n`;
        state = presentationState(markdown, closedNotesUi());
        assert.equal(at({ selection: { anchor: markdown.length }, userEvent: 'select' }).head, landing, above);
    }
    // Right from the title's words reaches the compact field past the hidden stops between, and gives it its line
    const compact = `${title}<!-- text: body -->\n<!-- notes -->\nPause.\n`;
    state = presentationState(compact, closedNotesUi());
    assert.equal(at({ selection: { anchor: title.length - 1 }, userEvent: 'select' }).head, title.length - 1);
    const entered = state.update({ selection: { anchor: compact.indexOf('<!-- notes -->') }, userEvent: 'select' }).state;
    assert.equal(entered.doc.toString(), compact.replace('-->\n<!-- notes', '-->\n\n<!-- notes'));
    // A click, which gives no compact field its line, stops on the title's words
    assert.equal(at({ selection: { anchor: compact.length }, userEvent: 'select.pointer' }).head, title.length - '\n\n'.length);
    // A compact field a fold hides is passed: the keys stop on the folded heading's line
    const hidden = `${first}<!-- slide: last -->\n<!-- text: title -->\n## Steps\nOne.\n\n<!-- text: body -->\n<!-- notes -->\nPause.\n`;
    const steps = hidden.indexOf('## Steps') + '## Steps'.length;
    state = presentationState(hidden, closedNotesUi());
    state = state.update({ effects: StateEffect.appendConfig.of(codeFolding()) }).state;
    state = state.update({ effects: foldEffect.of({ from: steps, to: hidden.length }) }).state;
    assert.equal(at({ selection: { anchor: hidden.length }, userEvent: 'select' }).head, steps);
    // A heading folded to the end of the file keeps its fold: the keys stop on its line
    const folded = `${first}<!-- slide: last -->\n<!-- text: body -->\n## Steps\nOne.\nTwo.\n\n<!-- notes -->\nPause.\n`;
    const heading = folded.indexOf('## Steps') + '## Steps'.length;
    state = presentationState(folded, closedNotesUi());
    state = state.update({ effects: StateEffect.appendConfig.of(codeFolding()) }).state;
    state = state.update({ effects: foldEffect.of({ from: heading, to: folded.length }) }).state;
    assert.equal(at({ selection: { anchor: folded.length }, userEvent: 'select' }).head, heading);
});

test('Left and Right pass every line the draft hides in one press, so the caret stands only where it shows', () => {
    const source =
        '<!-- section: one -->\n# One\n\n<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n<!-- text: body -->\nWords.\n\n' +
        '<!-- notes -->\nPause here.\n\n<!-- slide: blank -->\n\n<!-- section: two -->\n# Two\n\n' +
        '<!-- slide: second -->\n<!-- text: title -->\nMore.\n\n<!-- notes -->\nLast.\n';
    const end = (words: string) => source.indexOf(words) + words.length;
    const opening = end('<!-- slide: blank -->\n');
    const notes = closedNotesUi();
    const { state, owner } = presentation(source, notes);
    const head = (forward: boolean, ...heads: (number | [number, number])[]) => press(state, owner, forward, ...heads).selection.main.head;
    // Right, then Left, over: a field's folded blank line and the next field's header; a field's blank line, closed
    // notes and the marker of a slide with no blocks, to its opening line, where words are written; the marker of a
    // section, to its heading's line, as in Obsidian; from the blank line under the heading, which shows, a slide's
    // marker and a field's header
    for (const [from, to] of [
        [end('Idea.'), source.indexOf('Words.')],
        [end('Words.'), opening],
        [opening, source.indexOf('# Two')],
        [end('# Two\n'), source.indexOf('More.')]
    ] as const) {
        assert.equal(head(true, from), to, `Right from ${from}`);
        assert.equal(head(false, to), from, `Left from ${to}`);
    }
    // Where the editor's own step shows, it takes the key
    assert.equal(
        owner.passHiddenLines(state.update({ selection: { anchor: source.indexOf('# Two') + 2 } }).state, false, charStep(state)),
        null
    );
    // A selection that ends on a hidden line collapses to it and goes on; each caret goes the key's way
    assert.equal(head(false, [source.indexOf('# Two'), source.indexOf('<!-- section: two -->')]), opening);
    assert.deepEqual(
        press(state, owner, true, end('Idea.'), source.indexOf('More.')).selection.ranges.map(range => range.head),
        [source.indexOf('Words.'), source.indexOf('More.') + 1]
    );
    // Open notes show their words: Right from the body reaches them, Left goes back. A landing belongs to the line it
    // reached, where the caret draws, not to the hidden block it passed
    notes.setOpen('presentation', 'first', true);
    const open = presentation(source, notes);
    const into = press(open.state, open.owner, true, end('Words.')).selection.main;
    const back = press(open.state, open.owner, false, source.indexOf('Pause here.')).selection.main;
    assert.deepEqual([into.head, into.assoc, back.head], [source.indexOf('Pause here.'), 1, end('Words.')]);
    assert.equal(press(state, owner, true, opening).selection.main.assoc, 1);
    // A note that is no presentation keeps the editor's own keys
    const note = presentation('# Heading\n\nOne.\n', closedNotesUi());
    assert.equal(note.owner.passHiddenLines(note.state.update({ selection: { anchor: 9 } }).state, true, charStep(note.state)), null);
});

test('a fold among the hidden lines stays folded, and a compact field takes the caret from a caret alone', () => {
    // A heading's fold that runs to the next heading ends on the body's hidden header, which takes no words: Left from
    // the body passes it to the folded heading's end, and the fold stays
    const source =
        '<!-- slide: first -->\n<!-- text: title -->\n## A\nOne.\n\n<!-- text: body -->\n## B\nTwo.\n\n<!-- slide: last -->\n<!-- text: title -->\nEnd.\n';
    const headingA = source.indexOf('## A') + '## A'.length;
    const headingB = source.indexOf('## B');
    let { state, owner } = presentation(source, closedNotesUi());
    state = state.update({ effects: StateEffect.appendConfig.of(codeFolding()) }).state;
    state = state.update({ effects: foldEffect.of({ from: headingA, to: headingB - 1 }) }).state;
    const left = press(state, owner, false, headingB);
    assert.equal(left.selection.main.head, headingA);
    assert.equal(foldedRanges(left).size, 1);
    // One that ends inside closed notes is passed to its edge, where it stays folded, from the next slide
    const notes =
        '<!-- slide: first -->\n<!-- text: title -->\n## A\nOne.\n\n<!-- notes -->\nPause.\nMore.\n\n<!-- slide: last -->\n<!-- text: title -->\nEnd.\n';
    const heading = notes.indexOf('## A') + '## A'.length;
    ({ state, owner } = presentation(notes, closedNotesUi()));
    state = state.update({ effects: StateEffect.appendConfig.of(codeFolding()) }).state;
    state = state.update({ effects: foldEffect.of({ from: heading, to: notes.indexOf('Pause.') + 'Pause.'.length }) }).state;
    assert.equal(press(state, owner, false, notes.indexOf('End.')).selection.main.head, heading);
    // Right from a title's words reaches the compact field below and gives it its line; beside another caret it passes
    // over it, and the end of the file inside closed notes stops after the title's words
    const title = '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n<!-- slide: last -->\n<!-- text: title -->\nLast words.\n\n';
    const compact = `${title}<!-- text: body -->\n<!-- notes -->\nPause.\n`;
    ({ state, owner } = presentation(compact, closedNotesUi()));
    const entered = press(state, owner, true, title.length - '\n\n'.length);
    assert.equal(entered.doc.toString(), compact.replace('-->\n<!-- notes', '-->\n\n<!-- notes'));
    const both = press(state, owner, true, compact.indexOf('Idea.'), title.length - '\n\n'.length);
    assert.equal(both.doc.toString(), compact);
    assert.deepEqual(
        both.selection.ranges.map(range => range.head),
        [compact.indexOf('Idea.') + 1, title.length - '\n\n'.length]
    );
});

test('where no line shows the way a key goes, the caret stays, as at the end of a document', () => {
    // Through right-to-left words in closed notes that end the file, the editor's own step goes back and forth between
    // the notes' row and the end of the file
    const source =
        '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n<!-- slide: last -->\n<!-- text: body -->\nLast words.\n\n<!-- notes -->\nשלום';
    const words = source.indexOf('Last words.') + 'Last words.'.length;
    let { state, owner } = presentation(source, closedNotesUi());
    const row = source.indexOf('<!-- notes -->');
    let start = state.update({ selection: { anchor: words } }).state;
    const back = (range: SelectionRange) => EditorSelection.cursor(range.head === row ? source.length : row);
    assert.equal(owner.passHiddenLines(start, true, back)?.main.head, words);
    // A heading that ends the last field, above a line of spaces and no last line break: Right stays after the heading,
    // where typing goes on with it
    const heading = '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n<!-- slide: last -->\n<!-- text: body -->\n## Steps\n    ';
    ({ state, owner } = presentation(heading, closedNotesUi()));
    start = state.update({ selection: { anchor: heading.indexOf('## Steps') + '## Steps'.length } }).state;
    assert.equal(owner.passHiddenLines(start, true, charStep(start))?.main.head, heading.indexOf('## Steps') + '## Steps'.length);
    // A selection through closed notes that end the file, with no last line break, collapses on the last words shown
    const tail = source.replace('שלום', 'Pause.');
    ({ state, owner } = presentation(tail, closedNotesUi()));
    start = state.update({ selection: { anchor: tail.indexOf('Last words.'), head: tail.length } }).state;
    const collapsed = owner.passHiddenLines(start, true, charStep(start))?.main;
    assert.deepEqual([collapsed?.empty, collapsed?.head], [true, words]);
    // Left from the first field of a body that starts right below its properties stays there: Obsidian keeps the caret
    // out of the properties, and would put it back on the hidden slide marker
    const properties = '---\nmarkdownpoint: "1.0"\n---\n<!-- slide: first -->\n<!-- text: title -->\nIdea.\n';
    ({ state, owner } = presentation(properties, closedNotesUi(), properties.indexOf('<!-- slide')));
    start = state.update({ selection: { anchor: properties.indexOf('Idea.') } }).state;
    assert.equal(owner.passHiddenLines(start, false, charStep(start))?.main.head, properties.indexOf('Idea.'));
    // Properties shown as source take it: Left reaches the end of their last line
    assert.equal(owner.passHiddenLines(start, false, charStep(start), 0)?.main.head, properties.indexOf('<!-- slide') - 1);
});

/**
 * Where Fold all leaves the selection of `ranges` in `state`, as anchor and head pairs, when it closes the notes of
 * `closing`, every slide's by default; null where it leaves the selection be.
 */
function leave(state: EditorState, owner: PresentationEditor, ...ranges: SelectionRange[]): [number, number][] | null {
    return leaveClosing(state, owner, null, ...ranges);
}

function leaveClosing(
    state: EditorState,
    owner: PresentationEditor,
    closing: string[] | null,
    ...ranges: SelectionRange[]
): [number, number][] | null {
    const ids = closing ?? [...state.doc.toString().matchAll(/<!-- slide: ([^ ]+) -->/g)].map(match => match[1]!);
    const selection = owner.leaveClosedNotes(state.update({ selection: EditorSelection.create(ranges) }).state, new Set(ids));
    return selection?.ranges.map(range => [range.anchor, range.head]) ?? null;
}

test('Fold all takes each caret out of the notes it closes, to the end of the words shown above them', () => {
    const source =
        '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n<!-- notes -->\nPause here.\n\n' +
        '<!-- slide: last -->\n<!-- text: body -->\nLast words.\n\n<!-- notes -->\nThen go on.\n';
    const { state, owner } = presentation(source, closedNotesUi());
    const idea = source.indexOf('Idea.') + 'Idea.'.length;
    const last = source.indexOf('Last words.') + 'Last words.'.length;
    const at = (text: string) => source.indexOf(text);
    // In a note's words, at its row, and at the end of the file in the last slide's notes, which run to it
    assert.deepEqual(leave(state, owner, EditorSelection.cursor(at('here'))), [[idea, idea]]);
    assert.deepEqual(leave(state, owner, EditorSelection.cursor(at('<!-- notes -->'))), [[idea, idea]]);
    assert.deepEqual(leave(state, owner, EditorSelection.cursor(source.length)), [[last, last]]);
    // A selection that reaches into notes collapses to its head, which stands beside them where it was in them
    assert.deepEqual(leave(state, owner, EditorSelection.range(at('Idea.'), at('Pause'))), [[idea, idea]]);
    assert.deepEqual(leave(state, owner, EditorSelection.range(at('Pause'), at('Last'))), [[at('Last'), at('Last')]]);
    // Of two carets only the one in notes moves, and a selection in none of them stays as it is
    assert.deepEqual(leave(state, owner, EditorSelection.cursor(at('Then')), EditorSelection.cursor(at('Idea.'))), [
        [at('Idea.'), at('Idea.')],
        [last, last]
    ]);
    assert.equal(leave(state, owner, EditorSelection.cursor(at('Last'))), null);
    assert.equal(leave(state, owner, EditorSelection.range(at('Idea.'), idea)), null);
    // A selection that ends where the notes start, as a triple click on the line above them selects, reaches none of them
    assert.equal(leave(state, owner, EditorSelection.range(at('Idea.'), at('<!-- notes -->'))), null);
});

test('a caret in notes with no words shown above them goes to the first line shown below', () => {
    const source = '<!-- slide: first -->\n<!-- notes -->\nPause.\n\n<!-- slide: second -->\n<!-- text: title -->\nNext.\n';
    const { state, owner } = presentation(source, closedNotesUi());
    const next = source.indexOf('Next.');
    assert.deepEqual(leave(state, owner, EditorSelection.cursor(source.indexOf('Pause'))), [[next, next]]);
});

test('a selection that reaches no notes Fold all closes stays as it is, across notes already folded', () => {
    const source =
        '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n<!-- notes -->\nPause here.\n\n' +
        '<!-- slide: last -->\n<!-- text: body -->\nLast words.\n\n<!-- notes -->\nThen go on.\n';
    const { state, owner } = presentation(source, closedNotesUi());
    const across = EditorSelection.range(source.indexOf('Idea.'), source.indexOf('Last words.') + 4);
    assert.equal(leaveClosing(state, owner, ['last'], across), null);
    assert.equal(leaveClosing(state, owner, [], across), null);
    // Reaching into notes it closes, it collapses to its head as before
    assert.deepEqual(leaveClosing(state, owner, ['first'], across), [
        [source.indexOf('Last words.') + 4, source.indexOf('Last words.') + 4]
    ]);
});

test('in a presentation of one slide of notes alone, where no line shows, the caret stays in them', () => {
    const source = '<!-- slide: only -->\n<!-- notes -->\nPause.\n';
    const { state, owner } = presentation(source, closedNotesUi());
    for (const at of [source.indexOf('Pause'), source.length])
        assert.deepEqual(leave(state, owner, EditorSelection.cursor(at)), [[at, at]]);
    // As the editor's own keys leave a caret there
    assert.equal(state.update({ selection: { anchor: source.length }, userEvent: 'select' }).state.selection.main.head, source.length);
});

test('below notes with no words above them, a caret takes an empty field at the end of the file', () => {
    const source = '<!-- slide: first -->\n<!-- notes -->\nPause.\n\n<!-- slide: second -->\n<!-- text: title -->\n';
    const { state, owner } = presentation(source, closedNotesUi());
    assert.deepEqual(leave(state, owner, EditorSelection.cursor(source.indexOf('Pause'))), [[source.length, source.length]]);
});

test('Fold all leaves the caret be while the presentation can’t be read, as with a fence left open in notes', () => {
    const source =
        '<!-- slide: first -->\n<!-- text: title -->\nIdea.\n\n<!-- notes -->\nPause here.\n\n' +
        '<!-- slide: last -->\n<!-- text: body -->\nLast words.\n';
    let { state, owner } = presentation(source, closedNotesUi());
    state = state.update({ changes: { from: source.indexOf('Pause'), insert: '~~~js\n' } }).state;
    assert.equal(indexPresentation(state.doc.toString(), 0), null);
    assert.equal(leave(state, owner, EditorSelection.cursor(state.doc.toString().indexOf('Pause'))), null);
});
