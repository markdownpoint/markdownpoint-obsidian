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
import { prepareNewSlide, orderedLayouts, layoutName } from '../src/format/new-slide.ts';
import { placeRecord } from '../src/format/structure.ts';
import type { EmbeddedTheme } from '../src/format/embedded-theme.ts';
import { indexPresentation } from '../src/format/document.ts';
import { planSlideInsertion } from '../src/format/insert.ts';
import { themeWith } from './support/theme.ts';

/** The text placeholders `record` keeps on `theme`, as MarkdownPoint places it: none where it refuses the slide. */
const placeholders = (record: unknown, theme: EmbeddedTheme | null) => placeRecord(record, theme)?.placeholders ?? [];
const field = (id: string, frame: Record<string, number>) => ({ id, type: 'text', placeholder: true, frame });
const layouts = themeWith({
    title: [
        field('body', { x: 80, y: 300, width: 600, height: 240 }),
        field('title', { x: 80, y: 150, width: 600, height: 100 }),
        field('eyebrow', { x: 80, y: 60, width: 600, height: 60 }),
        { id: 'picture', type: 'image', placeholder: true, frame: { x: 800, y: 60, width: 400, height: 400 } },
        { id: 'branding', type: 'text', frame: { x: 80, y: 900, width: 600, height: 60 } }
    ],
    blank: []
});

test("a new slide is its marker and its first placeholder's, the layout giving the other empty placeholders without samples or images", () => {
    const part = prepareNewSlide(layouts, 'title', 'new-slide')!;
    assert.deepEqual(JSON.parse(part.record), { layout: 'title' });
    assert.equal(part.markdown, '<!-- slide: new-slide -->\n\n<!-- text: eyebrow -->\n');
    assert.deepEqual(
        indexPresentation(part.markdown, 0)!.slides[0]!.blocks.map(block => [block.kind, block.id]),
        [['text', 'eyebrow']]
    );
    assert.deepEqual(placeholders({ layout: 'title' }, layouts), ['eyebrow', 'title', 'body']);
    assert.deepEqual(placeholders({ layout: 'blank' }, layouts), []);
    assert.deepEqual(placeholders({ layout: 'title', overrides: { eyebrow: null, title: { frame: {} } } }, layouts), ['title', 'body']);
    assert.deepEqual(placeholders({ layout: 'missing' }, layouts), []);
    assert.deepEqual(placeholders({ layout: 'title' }, null), []);
});

test("a slide's empty placeholders follow the order the slide shows them, one it moves and one in a group included", () => {
    assert.deepEqual(
        placeholders({ layout: 'title', overrides: { body: { frame: { y: 0, height: 40 } } } }, layouts),
        ['body', 'eyebrow', 'title'],
        'one the slide moves above the others'
    );
    const grouped = themeWith({
        title: [
            field('title', { x: 80, y: 60, width: 1200, height: 100 }),
            { id: 'card', type: 'group' },
            { ...field('caption', { x: 80, y: 200, width: 600, height: 100 }), parent: 'card' },
            field('notes', { x: 80, y: 700, width: 1200, height: 100 })
        ]
    });
    assert.deepEqual(placeholders({ layout: 'title' }, grouped), ['title', 'caption', 'notes'], 'one in a group');
});

test('a blank layout creates a valid slide without persisting an empty notes marker', () => {
    const part = prepareNewSlide(layouts, 'blank', 'blank-slide')!;
    const document = indexPresentation(part.markdown, 0)!;
    assert.equal(document.slides.length, 1);
    assert.deepEqual(document.slides[0]!.blocks, []);
    assert.equal(part.markdown, '<!-- slide: blank-slide -->\n');
    assert.ok(planSlideInsertion('', indexPresentation('', 0)!, '{"slides":{}}', [part], null, 0));
});

test('new slide insertion keeps surrounding source and metadata intact', () => {
    const source = '<!-- slide: old -->\n<!-- text: title -->\nExisting words\n<!-- notes -->\nKeep notes.\n';
    const part = prepareNewSlide(layouts, 'title', 'next')!;
    const companion = '{"unknown":9007199254740993,"slides":{"old":{"layout":"title","custom":true}}}';
    const plan = planSlideInsertion(source, indexPresentation(source, 0)!, companion, [part], 'old', 0)!;
    assert.equal(plan.changes[0]!.from, source.length);
    assert.ok(plan.companion.includes('"unknown":9007199254740993'));
    assert.deepEqual(
        plan.document.slides.map(slide => slide.id),
        ['old', 'next']
    );
});

test('layout inventory preserves declared order and rejects unsafe or duplicate writing identities', () => {
    assert.deepEqual(orderedLayouts(layouts), ['title', 'blank']);
    // The layouts `layout-order` leaves out follow by key, not in the order the vault lists their files.
    const unlisted = {
        ...layouts,
        master: { ...layouts.master, value: { ...layouts.master.value, 'layout-order': ['title'] } },
        layouts: new Map([
            ['content-with-header', layouts.layouts.get('blank')!],
            ['quote', layouts.layouts.get('blank')!],
            ['content', layouts.layouts.get('blank')!],
            ['title', layouts.layouts.get('title')!]
        ])
    };
    assert.deepEqual(orderedLayouts(unlisted), ['title', 'content', 'content-with-header', 'quote']);
    assert.equal(layoutName('text-image', {}), 'Text image');
    assert.equal(layoutName('internal', { name: 'Two ideas' }), 'Two ideas');
    assert.equal(layoutName('internal', { name: ' Two ideas ' }), ' Two ideas ', 'as the file spells it');
    assert.equal(prepareNewSlide(layouts, 'missing', 'new'), null);
    assert.equal(prepareNewSlide(layouts, 'title', 'bad -->'), null);
    const same = field('same', { x: 80, y: 60, width: 600, height: 60 });
    assert.equal(prepareNewSlide(themeWith({ title: [same, same] }), 'title', 'new'), null);
});
