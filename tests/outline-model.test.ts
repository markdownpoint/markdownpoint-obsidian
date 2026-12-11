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
import { indexPresentation } from '../src/format/document.ts';
import { outlineRows, outlineSections, outlineSlides } from '../src/outline/model.ts';
import { outlineTitles, themeWith } from './support/theme.ts';

// MarkdownPoint's readers name a slide (core's slide-schematic.test.ts holds the rule's rows); these rows hold what the
// outline gives them: each slide's words up to the next marker, its number among the slides a show presents, its section.
const field = (id: string, y: number, more: Record<string, unknown> = {}) => ({
    id,
    type: 'text',
    frame: { x: 100, y, width: 1400, height: 100 },
    ...more
});
const theme = themeWith({
    title: [
        field('eyebrow', 40, { placeholder: true }),
        field('title', 160, { placeholder: true }),
        field('body', 400, { placeholder: true })
    ],
    content: [field('body', 300, { placeholder: true })],
    // A section layout names its slides by their section, as `section-name` shows it
    section: {
        objects: [field('section-name', 300, { locked: true }), field('body', 500, { placeholder: true })],
        text: { 'section-name': '{{section-name}}' }
    }
});

test('the outline names each slide as MarkdownPoint does, from its words, its number and its section', () => {
    const slides = {
        opening: { layout: 'title' },
        'own-first': { layout: 'content', objects: [field('own', 100)] },
        passed: { layout: 'content', skipped: true },
        numbered: { layout: 'content' },
        titles: { layout: 'content', objects: [field('title-3', 100), field('title-2', 200)] },
        divider: { layout: 'section' },
        stamped: { layout: 'content' },
        empty: { layout: 'content' },
        refused: { layout: 'missing' }
    };
    // The frontmatter's footer, which a field shows
    const front = ['---', 'markdownpoint: "1.0"', 'id: 0f8c4d0e-6a1b-4c2d-9e3f-5a6b7c8d9e0f', 'footer: "Acme"', '---', '', ''].join('\r\n');
    const markdown = [
        front + '<!-- section: opening -->',
        '# Opening',
        '',
        // The title after the body it names the slide over, and a note, which names nothing
        '<!-- slide: opening -->',
        '<!-- notes -->',
        'A private reminder.',
        '<!-- text: body -->',
        'Body words',
        '<!-- text: title -->',
        '',
        '# **A clear [idea](https://example.com)** &amp; `&amp;`',
        '',
        // The slide's own text above the layout's placeholder
        '<!-- slide: own-first -->',
        '<!-- text: own -->',
        'Own words',
        '<!-- text: body -->',
        "Layout's words",
        '<!-- slide: passed -->',
        '<!-- text: body -->',
        'Passed over',
        '<!-- slide: numbered -->',
        '<!-- text: body -->',
        '# Slide {{slide-number}} of {{slide-count}}',
        // `title-2` names the slide before `title-3`, whatever their order
        '<!-- slide: titles -->',
        '<!-- text: title-3 -->',
        'Third',
        '<!-- text: title-2 -->',
        'Second',
        '<!-- section: part -->',
        '# Part *Two*',
        '<!-- slide: divider -->',
        '<!-- text: body -->',
        'Divider words',
        '<!-- slide: stamped -->',
        '<!-- text: body -->',
        '{{footer}}, {{date}}',
        '<!-- slide: empty -->',
        '<!-- text: body -->',
        '<!-- A note in the words -->',
        '<!-- slide: refused -->',
        '<!-- text: body -->',
        'Never named',
        ''
    ].join('\r\n');
    assert.deepEqual(outlineTitles(markdown, { slides, date: '2026-11-29', locale: 'en-US' }, theme, front.length, new Set(['passed'])), [
        'A clear idea & &amp;',
        "Layout's words",
        'Passed over',
        'Slide 3 of 8',
        'Second',
        'Part Two',
        'Acme, 11/29/2026',
        'Untitled',
        'Untitled'
    ]);
});

test("in a newer minor's file a later minor's block names no slide or section in the outline", () => {
    const front = '---\nmarkdownpoint: "1.2"\nid: 0f8c4d0e-6a1b-4c2d-9e3f-5a6b7c8d9e0f\n---\n\n';
    const markdown =
        `${front}<!-- section: intro -->\n# Intro\n\n<!-- aside -->\n[intro]: /elsewhere\n\n` +
        '<!-- slide: first -->\n<!-- text: title -->\n\n<!-- sticker: t -->\nTilted words.\n\n<!-- text: body -->\nThe body.\n';
    const document = indexPresentation(markdown, front.length)!;
    assert.deepEqual(outlineTitles(markdown, { slides: { first: { layout: 'title' } } }, theme, front.length), ['The body.']);
    assert.deepEqual(
        outlineSections(markdown, document).map(section => section.title),
        ['Intro']
    );
});

test('sections keep authored names and empty sections, and a skipped slide keeps its number in parentheses', () => {
    const markdown =
        '<!-- section: intro -->\r\n# *A beginning* &amp; a promise\r\n\r\n<!-- slide: first -->\r\n<!-- text: title -->\r\nFirst idea.\r\n<!-- slide: skipped -->\r\n<!-- text: title -->\r\nAn aside.\r\n<!-- section: empty -->\r\n# Room to think\r\n<!-- section: closing -->\r\n# Closing\r\n<!-- slide: last -->\r\n<!-- text: title -->\r\nA last thought.\r\n<!-- section: trailing -->\r\n# Later\r\n';
    const document = indexPresentation(markdown, 0)!;
    const sections = outlineSections(markdown, document);
    const names = new Map([
        ['first', 'First idea.'],
        ['skipped', 'An aside.'],
        ['last', 'A last thought.']
    ]);
    const slides = outlineSlides(document, names, 'Title', new Set(['skipped']));
    assert.deepEqual(
        outlineRows({ id: 'test-presentation', path: 'slides.md', slides, sections }, String).map(row => [row.kind, row.label]),
        [
            ['section', 'A beginning & a promise'],
            ['slide', '1. First idea.'],
            ['slide', '(2) An aside.'],
            ['section', 'Room to think'],
            ['section', 'Closing'],
            ['slide', '3. A last thought.'],
            ['section', 'Later']
        ]
    );
    const allSkipped = slides.map(slide => ({ ...slide, skipped: true }));
    assert.ok(
        outlineRows({ id: 'test-presentation', path: 'slides.md', slides: allSkipped, sections }, String)
            .filter(row => row.kind === 'slide')
            .every((row, index) => row.label.startsWith(`(${index + 1}) `))
    );
    assert.equal(outlineRows({ id: 'test-presentation', path: 'slides.md', slides: [], sections }, String).length, 4);
});

test("a section heading's superscript reads as its words, as MarkdownPoint reads it", () => {
    const markdown = '<!-- section: energy -->\n# E = mc<sup>2</sup>\n<!-- slide: first -->\n';
    assert.deepEqual(
        outlineSections(markdown, indexPresentation(markdown, 0)!).map(section => section.title),
        ['E = mc2']
    );
});

test('a temporary empty or incomplete section heading keeps the slide structure available', () => {
    for (const words of [
        '',
        '# ',
        'Plain words',
        '## Subheading',
        '# Start <!-- id: s1 -->',
        '# Start <!-- note -->',
        '# *Start <!-- note -->*',
        '# Start <span>',
        '# Start<br>end'
    ]) {
        const markdown = `<!-- section: opening -->\n${words}\n<!-- slide: first -->\n`;
        const document = indexPresentation(markdown, 0)!;
        assert.deepEqual(
            outlineSections(markdown, document).map(section => [section.id, section.title]),
            [['opening', '']],
            words
        );
        assert.equal(document.slides.length, 1);
    }
    // MarkdownPoint takes a control character out of a section's name, as it does from one a paste carries.
    const markdown = '<!-- section: opening -->\n# Invalid\u0007name\n<!-- slide: first -->\n';
    assert.deepEqual(
        outlineSections(markdown, indexPresentation(markdown, 0)!).map(section => section.title),
        ['Invalidname']
    );
});
