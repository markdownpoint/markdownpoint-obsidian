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
import { placeRecord, slideStructure } from '../src/format/structure.ts';
import type { EmbeddedTheme } from '../src/format/embedded-theme.ts';
import { basicTheme } from '../src/themes/basic.ts';
import { themeWith } from './support/theme.ts';

/** What a slide's thumbnail draws of `record` placed on `theme`, as a presentation file of `version` holds it. */
const structure = (record: unknown, theme: EmbeddedTheme | null, version?: string) =>
    slideStructure(placeRecord(record, theme, {}, version));

// MarkdownPoint's readers place each area (core's slide-schematic.test.ts holds the placement's rows); these rows hold
// what the plugin draws of them.
const field = { id: 'title', type: 'text', placeholder: true, frame: { x: 100, y: 100, width: 800, height: 180 } };

/** A slide on `title`, the master's footer and slide number taken out. */
const slide = (overrides: Record<string, unknown> = {}, more: Record<string, unknown> = {}) => ({
    layout: 'title',
    overrides: { footer: null, 'slide-number': null, ...overrides },
    ...more
});

test("a slide's areas stand where MarkdownPoint places them, at its master's size", () => {
    const preview = structure(slide({ title: { frame: { x: 300 } } }), themeWith({ title: [field] }))!;
    assert.deepEqual([preview.width, preview.height], [1920, 1080]);
    assert.deepEqual(preview.regions, [
        { x: 300, y: 100, width: 800, height: 180, rotation: 0, pivot: { x: 700, y: 190 }, kind: 'text', columns: 1, gutter: 48 }
    ]);
    assert.equal(preview.key, JSON.stringify({ width: 1920, height: 1080, regions: preview.regions }));
});

test('an anchor point a slide gives a turned area moves only the point it turns about, so its thumbnail stays put', () => {
    const picture = {
        id: 'photo',
        type: 'image',
        file: 'media/photo.png',
        frame: { x: 100, y: 100, width: 400, height: 200 },
        rotation: 90
    };
    const corners = (overrides: Record<string, unknown>) =>
        structure(slide(overrides), themeWith({ title: [picture] }))!.regions.map(({ x, y, width, height, rotation, pivot }) => {
            const turn = (rotation * Math.PI) / 180;
            return [
                [x, y],
                [x + width, y + height]
            ].map(([cx, cy]) => [
                // Whole units, -0 as 0.
                Math.round(pivot.x + (cx! - pivot.x) * Math.cos(turn) - (cy! - pivot.y) * Math.sin(turn)) + 0,
                Math.round(pivot.y + (cx! - pivot.x) * Math.sin(turn) + (cy! - pivot.y) * Math.cos(turn)) + 0
            ]);
        });
    assert.deepEqual(corners({ photo: { 'anchor-point': { x: 0, y: 0 } } }), corners({}));
});

test('a thumbnail draws a text in up to twelve columns that fit their gutters, and no denser grid', () => {
    const columns = (count: number, gutter: number) =>
        structure(slide({ title: { 'column-count': count, 'column-gutter': gutter } }), themeWith({ title: [field] }))!.regions.map(
            region => [region.columns, region.gutter]
        );
    assert.deepEqual(columns(2, 40), [[2, 40]]);
    assert.deepEqual(columns(12, 10), [[12, 10]]);
    assert.deepEqual(columns(13, 10), []);
    assert.deepEqual(columns(3, 400), [], 'gutters wider than the box');
});

test("a slide MarkdownPoint refuses, or a theme it doesn't read, has no schematic", () => {
    assert.equal(structure({ layout: 'missing' }, basicTheme), null);
    assert.equal(structure({ layout: 'title' }, null), null);
    assert.equal(structure(slide({}, { 'no-such-key': 1 }), themeWith({ title: [field] })), null);
    assert.ok(structure(slide({}, { 'no-such-key': 1 }), themeWith({ title: [field] }), '1.1'), "a newer minor's key is passed over");
});

test("a layout's placeholders, a slide's own texts and pictures stand in a thumbnail, and its file names don't", () => {
    const preview = structure(
        slide(
            {},
            {
                objects: [
                    { id: 'card', type: 'shape', frame: { x: 80, y: 40, width: 1440, height: 820 } },
                    { id: 'headline', type: 'text', frame: { x: 100, y: 400, width: 800, height: 120 } },
                    {
                        id: 'photo',
                        type: 'image',
                        rotation: 15,
                        file: 'media/private-name.jpg',
                        frame: { x: 960, y: 100, width: 480, height: 580 }
                    }
                ]
            }
        ),
        themeWith({ title: [field] })
    )!;
    assert.deepEqual(
        preview.regions.map(region => [region.kind, region.y, region.rotation]),
        [
            ['text', 100, 0],
            ['text', 400, 0],
            ['media', 100, 15]
        ]
    );
    assert.equal(preview.key.includes('private-name'), false);
    // Basic's own title layout, as a new presentation holds it.
    assert.deepEqual(
        structure({ layout: 'title' }, basicTheme)!.regions.map(region => region.y),
        [470, 800, 112]
    );
});
