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
import { planSlideDeletion } from '../src/format/delete.ts';
import { indexPresentation } from '../src/format/document.ts';
import { planSlideInsertion } from '../src/format/insert.ts';
import { reorderSlideSource } from '../src/format/reorder.ts';

// The author's own words before the first marker, as a heading Obsidian Linter adds after the frontmatter: on no slide,
// and kept as written by every edit of the slides
const header = '---\nmarkdownpoint: "1.0"\nid: 11111111-1111-4111-8111-111111111111\n---\n\n';
const preamble = '# Talk\n\nWords before the slides.\n\n';
const slide = (id: string) => `<!-- slide: ${id} -->\n<!-- text: title -->\n${id}\n\n`;
const markdown = header + preamble + slide('a') + slide('b');
const companion = '{"slides":{"a":{},"b":{}}}';
type Change = { readonly from: number; readonly to: number; readonly insert: string };
const apply = (source: string, changes: readonly Change[]) =>
    [...changes]
        .sort((x, y) => y.from - x.from)
        .reduce((text, change) => text.slice(0, change.from) + change.insert + text.slice(change.to), source);
const ids = (source: string) => indexPresentation(source, header.length)!.slides.map(part => part.id);

test('words before the first slide stand on no slide', () => {
    const document = indexPresentation(markdown, header.length)!;
    assert.deepEqual(
        document.slides.map(part => [part.id, part.from]),
        [
            ['a', header.length + preamble.length],
            ['b', header.length + preamble.length + slide('a').length]
        ]
    );
});

test('moving, deleting and adding slides keep the words before the first slide as written', () => {
    const moved = apply(markdown, [
        reorderSlideSource(markdown, indexPresentation(markdown, header.length)!, ['b'], { kind: 'step', direction: 'up' })!
    ]);
    assert.ok(moved.startsWith(header + preamble), moved);
    assert.deepEqual(ids(moved), ['b', 'a']);

    const deletion = planSlideDeletion(markdown, indexPresentation(markdown, header.length)!, companion, ['a', 'b'])!;
    const emptied = apply(markdown, deletion.changes);
    assert.equal(emptied, header + preamble);

    const insertion = planSlideInsertion(
        emptied,
        indexPresentation(emptied, header.length)!,
        deletion.companion,
        [{ id: 'c', markdown: slide('c'), record: '{}' }],
        null,
        header.length
    )!;
    const added = apply(emptied, insertion.changes);
    assert.ok(added.startsWith(header + preamble), added);
    assert.deepEqual(ids(added), ['c']);
});
