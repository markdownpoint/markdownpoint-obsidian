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
import { indexPresentation } from '../src/format/document.ts';
import { readFileSync } from 'node:fs';
import { embeddedThemePaths, readThemeFiles } from '../src/format/embedded-theme.ts';
import type { EmbeddedTheme } from '../src/format/embedded-theme.ts';
import { prepareClipboardPaste, sameClipboardTheme } from '../src/format/paste.ts';
import { planClipboardSlides, planCopiedSlides } from '../src/format/paste-plan.ts';
import { readPresentationTheme } from '../src/readers/markdownpoint-readers.js';
import { basicTheme, basicThemeFiles } from '../src/themes/basic.ts';

const uuid = '11111111-1111-4111-8111-111111111111';
const origin = { vault: uuid, path: 'deck/slides.md', presentationId: uuid };
const encoder = new TextEncoder();

/** Basic as a copy carries it from a presentation that holds every one of its files as MarkdownPoint ships them. */
function copiedBasic(keys: readonly string[], theme: EmbeddedTheme = basicTheme) {
    return { ...theme, layouts: new Map(keys.map(key => [key, theme.layouts.get(key)!])) };
}

/**
 * Basic as plugin 3aba423 shipped it, before Basic took its layouts with two and three pictures (a8bb333) and painted its
 * Image & text with header layouts' picture first (a66d717): every file as today but those, its master listing fewer.
 */
const olderBasic: EmbeddedTheme = (() => {
    const changed = ['master.json', 'image-text-with-header.json', 'text-image-with-header.json'];
    const files = [...basicThemeFiles].flatMap(([name, source]) =>
        typeof source !== 'string' || ['two-images-with-header.json', 'three-images-with-header.json'].includes(name)
            ? []
            : [
                  {
                      name,
                      bytes: changed.includes(name)
                          ? readFileSync(new URL(`fixtures/basic-3aba423/${name}`, import.meta.url))
                          : encoder.encode(source)
                  }
              ]
    );
    const keys = files.flatMap(file => (file.name === 'master.json' ? [] : [file.name.slice(0, -'.json'.length)]));
    return readThemeFiles(embeddedThemePaths('deck/slides.md', { theme: 'basic' }, keys)!, files)!;
})();

/** The text blocks' ids a page's markers name, in their order. */
const textMarkers = (markdown: string) => [...markdown.matchAll(/^<!-- text: (\S+) -->$/gm)].map(match => match[1]);

const captured = [
    {
        id: 'one',
        markdown:
            '<!-- slide: one -->\n<!-- text: body -->\nThe first point, and [the next](slide:two).\n\n<!-- notes -->\nSay it slowly.\n\n',
        record: '{\n      "layout": "content"\n    }'
    },
    {
        id: 'two',
        markdown: '<!-- slide: two -->\n<!-- text: body -->\nBeside the picture. [Back](slide:one)\n\n',
        record: '{\n      "layout": "image-text",\n      "overrides": {\n        "image": {\n          "file": "media/photo.jpg"\n        }\n      }\n    }'
    },
    {
        id: 'three',
        markdown: '<!-- slide: three -->\n<!-- text: title -->\nWords kept from a header\n\n',
        record: '{\n      "layout": "blank",\n      "overrides": {\n        "title": {\n          "placeholder-layout": "content-with-header"\n        }\n      }\n    }'
    }
];

test('on a byte-identical theme the plan writes what the plugin paste writes, every slide on its own layout', () => {
    const theme = copiedBasic(['content', 'image-text', 'blank', 'content-with-header']);
    const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, captured, theme)!)!;
    let serial = 0;
    const prepared = prepareClipboardPaste(
        packet,
        indexPresentation('', 0)!,
        '{"markdownpoint":"1.0","type":"presentation","slides":{}}',
        new Map(),
        () => `pasted-${serial++}`
    )!;
    const plan = planCopiedSlides(
        packet.theme,
        packet.captured,
        basicTheme.schematics,
        prepared.map(part => part.id)
    );
    assert.ok(plan?.pastes, JSON.stringify(plan));
    assert.deepEqual(
        plan.slides.map(slide => slide.layout),
        ['content', 'image-text', 'blank']
    );
    assert.deepEqual(
        plan.slides.map(slide => ({ id: slide.id, cameFrom: { ...slide.cameFrom }, appWork: slide.appWork })),
        prepared.map(part => ({ id: part.id, cameFrom: {}, appWork: [] }))
    );
    // The plan spells each page as MarkdownPoint writes it: a blank line after the slide's marker, and none after its last
    // words, which the insertion adds between slides. Words, notes, links and records are the plugin paste's.
    assert.deepEqual(
        plan.slides.map(slide => ({ markdown: slide.markdown, record: slide.record })),
        prepared.map(part => ({
            markdown: part.markdown.replace(/^(<!-- slide: \S+ -->\n)/, '$1\n').replace(/\n+$/, '\n'),
            record: part.record
        }))
    );
});

test('a slide copied from an older Basic lands on its own layout in the current Basic, where the plugin refused it', () => {
    const slide = {
        id: 'older',
        markdown:
            '<!-- slide: older -->\n<!-- text: title -->\nA long title over the picture\n\n<!-- text: body -->\nThe words beside it.\n\n',
        record: '{\n      "layout": "image-text-with-header",\n      "overrides": {\n        "image": {\n          "file": "media/photo.jpg"\n        }\n      }\n    }'
    };
    const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, [slide], copiedBasic(['image-text-with-header'], olderBasic))!)!;
    assert.equal(sameClipboardTheme(packet, basicTheme), false);
    const plan = planCopiedSlides(packet.theme, packet.captured, basicTheme.schematics, ['pasted']);
    assert.ok(plan?.pastes, JSON.stringify(plan));
    const [pasted] = plan.slides;
    assert.equal(pasted!.layout, 'image-text-with-header');
    assert.deepEqual(pasted!.appWork, []);
    assert.deepEqual(textMarkers(pasted!.markdown), ['title', 'body']);
    assert.match(pasted!.markdown, /A long title over the picture\n/);
    assert.match(pasted!.markdown, /The words beside it\.\n/);
    assert.deepEqual(JSON.parse(pasted!.record), JSON.parse(slide.record));
});

test('a slide with three pictures pasted into the older Basic lands on a layout it has, every text marker following its id', () => {
    const slide = {
        id: 'three',
        markdown: '<!-- slide: three -->\n<!-- text: title -->\nThree places\n\n',
        record: JSON.stringify({
            layout: 'three-images-with-header',
            overrides: { image: { file: 'media/a.jpg' }, 'image-2': { file: 'media/b.jpg' }, 'image-3': { file: 'media/c.jpg' } }
        })
    };
    const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, [slide], copiedBasic(['three-images-with-header']))!)!;
    const plan = planCopiedSlides(packet.theme, packet.captured, olderBasic.schematics, ['pasted']);
    assert.ok(plan?.pastes, JSON.stringify(plan));
    const [pasted] = plan.slides;
    assert.ok(pasted!.layout && olderBasic.layouts.has(pasted!.layout), pasted!.layout);
    assert.notEqual(pasted!.layout, 'three-images-with-header');
    const record = JSON.parse(pasted!.record) as { layout?: string };
    assert.equal(record.layout, pasted!.layout);
    const markers = textMarkers(pasted!.markdown);
    assert.deepEqual(markers.sort(), Object.keys(pasted!.schemas).sort());
    for (const [now, was] of Object.entries(pasted!.cameFrom)) {
        assert.ok(!markers.includes(was) || Object.hasOwn(pasted!.cameFrom, was), `${was} is still named after it became ${now}`);
    }
    assert.match(pasted!.markdown, /Three places\n/);
});

test('a destination theme with no layout refuses the paste', () => {
    const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, captured.slice(0, 1), copiedBasic(['content']))!)!;
    const reading = readPresentationTheme('bare', [
        { name: 'master.json', bytes: encoder.encode(basicThemeFiles.get('master.json') as string) }
    ]);
    assert.ok(reading.reads);
    assert.deepEqual(planCopiedSlides(packet.theme, packet.captured, reading.schematics, ['pasted']), {
        pastes: false,
        refusal: 'no-layouts'
    });
});

test('a pasted field keeps its Obsidian footnote while its link follows the slide it names', () => {
    const slides = [
        {
            id: 'one',
            markdown: '<!-- slide: one -->\n<!-- text: body -->\nSee [the next](slide:two).[^why]\n\n[^why]: Because it follows.\n\n',
            record: '{\n      "layout": "content"\n    }'
        },
        {
            id: 'two',
            markdown: '<!-- slide: two -->\n<!-- text: body -->\nThe next point.\n\n',
            record: '{\n      "layout": "content"\n    }'
        }
    ];
    const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, slides, copiedBasic(['content'], olderBasic))!)!;
    const plan = planClipboardSlides(packet, packet.captured, basicTheme.schematics, ['first', 'second']);
    assert.ok(plan?.pastes, JSON.stringify(plan));
    assert.match(plan.slides[0]!.markdown, /See \[the next\]\(slide:second\)\.\[\^why\]\n\n\[\^why\]: Because it follows\.\n/);
    assert.deepEqual(
        plan.slides.map(slide => slide.id),
        ['first', 'second']
    );
});

test('a slide that keeps its layout and blocks keeps its page as written and its record’s text as spaced', () => {
    const slide = {
        id: 'spaced',
        markdown: '<!-- slide: spaced -->\n<!-- text: body -->\n\n\nWords with room around them.\n\n\n\n<!-- notes -->\n\nA note.\n\n\n',
        record: '{ "layout" :   "content" }'
    };
    const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, [slide], copiedBasic(['content'], olderBasic))!)!;
    const plan = planClipboardSlides(packet, packet.captured, basicTheme.schematics, ['pasted']);
    assert.ok(plan?.pastes, JSON.stringify(plan));
    assert.equal(plan.slides[0]!.markdown, slide.markdown.replace('slide: spaced', 'slide: pasted'));
    assert.equal(plan.slides[0]!.record, slide.record);
});

test('a pasted slide follows its destination layout’s order of writing fields', () => {
    const slide = {
        id: 'ordered',
        markdown: '<!-- slide: ordered -->\n<!-- text: title -->\nThe title\n\n<!-- text: body -->\nThe body\n\n',
        record: '{"layout":"content-with-header"}'
    };
    const packet = decodeSlideClipboard(encodeSlideClipboard(uuid, origin, [slide], copiedBasic(['content-with-header']))!)!;
    // Body above Title: the two placeholders trade places on the slide
    const upended = JSON.parse(basicThemeFiles.get('content-with-header.json') as string) as {
        objects: { id: string; frame: { y: number } }[];
    };
    const [title, body] = ['title', 'body'].map(id => upended.objects.find(object => object.id === id)!);
    [title!.frame.y, body!.frame.y] = [body!.frame.y, title!.frame.y];
    const destination = readPresentationTheme('basic', [
        { name: 'master.json', bytes: encoder.encode(basicThemeFiles.get('master.json') as string) },
        { name: 'content-with-header.json', bytes: encoder.encode(JSON.stringify(upended)) }
    ]);
    assert.ok(destination.reads);
    const plan = planClipboardSlides(packet, packet.captured, destination.schematics, ['pasted']);
    assert.ok(plan?.pastes, JSON.stringify(plan));
    assert.deepEqual(textMarkers(plan.slides[0]!.markdown), ['body', 'title']);
});
