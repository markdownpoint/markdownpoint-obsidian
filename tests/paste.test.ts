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
import { decodeSlideClipboard, encodeSlideClipboard } from '../src/format/clipboard.ts';
import { clipboardFormatVersion, prepareClipboardPaste, sameClipboardPresentation, sameClipboardTheme } from '../src/format/paste.ts';
import { indexPresentation } from '../src/format/document.ts';
import { planSlideInsertion } from '../src/format/insert.ts';
import { embeddedThemePaths, themeDocument } from '../src/format/embedded-theme.ts';

const uuid = '11111111-1111-4111-8111-111111111111';
const path = 'deck/slides.md';
const origin = { vault: uuid, path, presentationId: uuid };
const paths = embeddedThemePaths(path, { theme: 'basic' }, ['title'])!;
const master = '{"markdownpoint":"1.0","type":"master","id":"11111111-1111-4111-8111-111111111111"}';
const layout = '{"markdownpoint":"1.0","type":"layout","objects":[{"id":"body","type":"text","placeholder":true}]}';
const theme = {
    key: 'basic',
    id: uuid,
    root: paths.root,
    master: { path: paths.master, source: master, value: themeDocument(master, 'master')! },
    layouts: new Map([['title', { path: paths.layouts.get('title')!, source: layout, value: themeDocument(layout, 'layout')! }]])
};
const markdown = '<!-- slide: first -->\n<!-- text: body -->\nFirst words.\n<!-- notes -->\nRemember this.\n';
const record = '{"layout":"title","unknown":{"value":9007199254740993},"objects":[{"id":"photo","type":"image","file":"media/photo.jpg"}]}';
const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, [{ id: 'first', markdown, record }], theme)!)!;

test('same-presentation paste keeps raw fields, notes and metadata while creating independent IDs', () => {
    let source = markdown;
    let companion = '{"slides":{"first":' + record + '}}';
    for (let count = 0; count < 3; count++) {
        const document = indexPresentation(source, 0)!;
        const prepared = prepareClipboardPaste(packet, document, companion, new Map(), () => `new-${count}`)!;
        assert.equal(prepared[0]!.record, record);
        assert.equal(prepared[0]!.markdown, markdown.replace('slide: first', `slide: new-${count}`));
        const plan = planSlideInsertion(source, document, companion, prepared, 'first', 0)!;
        source = [...plan.changes]
            .reverse()
            .reduce((text, change) => text.slice(0, change.from) + change.insert + text.slice(change.to), source);
        companion = plan.companion;
    }
    assert.deepEqual(
        indexPresentation(source, 0)!.slides.map(part => part.id),
        ['first', 'new-2', 'new-1', 'new-0']
    );
});

test('an empty presentation accepts the first pasted slide', () => {
    const document = indexPresentation('', 0)!;
    const prepared = prepareClipboardPaste(packet, document, '{"slides":{}}', new Map(), () => 'fresh')!;
    assert.ok(planSlideInsertion('', document, '{"slides":{}}', prepared, null, 0));
});

test('orphaned and recoverable identities are not recycled by a copied slide', () => {
    const document = indexPresentation(markdown, 0)!;
    assert.equal(
        prepareClipboardPaste(packet, document, '{"slides":{"first":{},"orphan":{}}}', new Map(), () => 'orphan'),
        null
    );
    assert.equal(
        prepareClipboardPaste(packet, document, '{"slides":{"first":{}}}', new Map([['recoverable', '{}']]), () => 'recoverable'),
        null
    );
});

test('same-origin file references require the original vault, presentation, path and theme sources', () => {
    assert.equal(sameClipboardPresentation(packet, origin), true);
    assert.equal(sameClipboardPresentation(packet, { ...origin, path: 'deck/Slides.MD' }), true);
    assert.equal(sameClipboardPresentation(packet, { ...origin, path: 'other/slides.md' }), false);
    for (const key of ['vault', 'path', 'presentationId'] as const)
        assert.equal(sameClipboardPresentation(packet, { ...origin, [key]: 'different' }), false);
    assert.equal(sameClipboardTheme(packet, theme), true);
    assert.equal(sameClipboardTheme(packet, { ...theme, root: 'other/themes/basic' }), true);
    assert.equal(sameClipboardTheme(packet, { ...theme, master: { ...theme.master, source: master + ' ' } }), false);
    assert.equal(sameClipboardTheme(packet, { ...theme, layouts: new Map() }), false);
});

test("a copy brings its file's version, and its theme's files' too where another theme places its slides", () => {
    const later = layout.replace('"1.0"', '"1.1"');
    const placed = { ...theme, layouts: new Map([['title', { ...theme.layouts.get('title')!, source: later }]]) };
    const copy = (version: string | undefined, from: typeof theme) =>
        decodeSlideClipboard(encodeSlideClipboard(uuid, origin, [{ id: 'first', markdown, record }], from, version)!)!;
    for (const [version, from, sameTheme, stated] of [
        ['1.1', theme, true, '1.1'],
        ['1.1', theme, false, '1.1'],
        ['1.0', placed, true, '1.0'],
        ['1.0', placed, false, '1.1'],
        [undefined, theme, true, undefined]
    ] as const)
        assert.equal(clipboardFormatVersion(copy(version, from), sameTheme), stated);
});

test('a locally owned Cut restores identity once; repeated Paste and Undo Cut clone instead', () => {
    const empty = indexPresentation('', 0)!;
    const companion = '{"slides":{}}';
    const restored = prepareClipboardPaste(packet, empty, companion, new Map([['first', record]]), () => 'copy', true)!;
    assert.equal(restored[0]!.id, 'first');
    const standing = indexPresentation(markdown, 0)!;
    const repeated = prepareClipboardPaste(packet, standing, '{"slides":{"first":' + record + '}}', new Map(), () => 'copy', true)!;
    assert.equal(repeated[0]!.id, 'copy');
    const newer = prepareClipboardPaste(packet, empty, companion, new Map([['first', '{"newer":true}']]), () => 'copy', true)!;
    assert.equal(newer[0]!.id, 'copy');
    const unauthenticated = prepareClipboardPaste(packet, empty, companion, new Map(), () => 'copy')!;
    assert.equal(unauthenticated[0]!.id, 'copy');
});
