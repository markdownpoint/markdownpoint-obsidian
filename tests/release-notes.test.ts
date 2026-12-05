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
import { readFileSync } from 'node:fs';
import { test } from 'vitest';
import {
    compareVersions,
    getLatestReleaseNotes,
    getReleaseNotesForUpdate,
    normalizeVersion,
    opensOnUpdate,
    shouldAutoDisplayReleaseNotesForUpdate
} from '../src/release-notes.ts';
import { SharedSettings } from '../src/settings/shared.ts';

const manifest: unknown = JSON.parse(readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'));

test('versions are ordered segment by segment as numbers, a missing segment counting as zero', () => {
    assert.equal(compareVersions('1.2.0', '1.10.0'), -1);
    assert.equal(compareVersions('2.0.0', '1.9.9'), 1);
    assert.equal(compareVersions('1.0.0', '1.0.0'), 0);
    assert.equal(compareVersions('1.2', '1.2.0'), 0);
    assert.equal(compareVersions('', '1.0.0'), -1);
});

test('a stored marker that is not a plain version is discarded', () => {
    assert.equal(normalizeVersion(' 1.0.0 '), '1.0.0');
    for (const value of ['1.0.0-beta', 'latest', '', 7, null, undefined]) assert.equal(normalizeVersion(value), '', String(value));
});

test('releases are listed newest first with dates the dialog can read and no blank notes, the newest at the manifest version or past it', () => {
    assert.ok(typeof manifest === 'object' && manifest !== null && 'version' in manifest);
    const notes = getLatestReleaseNotes(50);
    const versions = notes.map(note => note.version);
    assert.deepEqual(
        [...versions].sort((a, b) => compareVersions(b, a)),
        versions
    );
    for (const note of notes) {
        assert.match(note.date, /^\d{4}-\d{2}-\d{2}$/, note.version);
        // A released entry may have no notes, as the release of code with none writes it (scripts/read-release-notes.js),
        // but a note says something, and an entry written ahead of its release, which asks the nightly for it, has notes
        const said = [
            ...(note.info === undefined ? [] : [note.info]),
            ...(note.new ?? []),
            ...(note.improved ?? []),
            ...(note.changed ?? []),
            ...(note.fixed ?? [])
        ];
        assert.ok(
            said.every(text => text.trim() !== ''),
            `Write ${note.version}'s blank note, or leave it out`
        );
        if (compareVersions(note.version, String(manifest.version)) > 0) {
            assert.ok(said.length > 0, `Give ${note.version} its notes, or delete its entry and the release says it has none`);
        }
    }
    // Earlier releases' entries may be gone, and the release needs only the entry of the version it releases
    assert.ok(versions[0] !== undefined && compareVersions(versions[0], String(manifest.version)) >= 0);
});

// Fixed lists only a fix for an issue reported on markdownpoint.com's feedback board, and the fix ends with a link to
// each post it answers. The link is written out, since GitHub's release page reads a bare #12 as this repository's issue.
const POST_LINKS = /(?:\s+\[#(\d+)\]\(https:\/\/markdownpoint\.com\/feedback\/\1\/\))+$/;

// A fix is one sentence of about 20 words. Past one sentence or 25 words, it has grown a second symptom or a sentence that
// says what happens now. It is read as the dialog shows it, without the links to its posts at its end: a link outside
// code is its label, and bold and emphasis marks are gone. A stop followed by a space, after any closing quote or
// bracket, ends a sentence, an abbreviation's too, since a fix spells its words out. A name in curly quotes is one
// name, whatever stops it holds, and keeps a stop that ends its sentence, as a quoted message's does. A code span is
// one name with no stop of its own, since its stops are the code's, as in a list's `1.`. A mark with no letter, such
// as a menu path's "›", is no word.
const asName = (name: string) => `“N${/[.!?]$/.test(name.slice(0, -1)) ? name.at(-2) : ''}”`;
const isLongFix = (fix: string) => {
    const shown = fix
        .replace(POST_LINKS, '')
        .trimEnd()
        .replace(/(`[^`\n]*`)|\[([^\]\n]+)\]\([^\s)]+\)/g, (_, code?: string, label?: string) => code ?? label ?? '')
        .replace(/\*\*|==/g, '');
    return (
        /[.!?][”")]*\s/.test(shown.replace(/`[^`\n]*`/g, 'N').replace(/“[^”\n]*”/g, asName)) ||
        shown.split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length > 25
    );
};

test('a fix is long for a stop followed by a space as the dialog shows it, an abbreviation’s included, or past 25 words', () => {
    const passing = [
        'Live Preview no longer shows the backslash that makes a line break.',
        'Live Preview no longer shows the backslash. [#12](https://markdownpoint.com/feedback/12/) [#3](https://markdownpoint.com/feedback/3/)',
        `${'word '.repeat(21)}“Insert › LaTeX formula…” end.`,
        'A text area named “Fig. 2” no longer moves.',
        'Notes open again, as [the issue](https://example.com/2) asked.',
        `${'word '.repeat(24)}end [→](https://example.com/3).`,
        'A list that starts at `1.` no longer loses its numbers.'
    ];
    const long = [
        'The curve could jump back. Now it stays.',
        '**The curve could jump back.** Now it stays.',
        'The curve could jump back. ==Now it stays.==',
        'The button said “Saved.” Now it says nothing.',
        'The curve jumped back. [The issue](https://example.com/1) says more.',
        'The curve jumped back on a Mac. macOS showed it.',
        'Keys on a U.S. keyboard type their letters again.',
        `${'word '.repeat(25)}end.`,
        `${'word '.repeat(24)}\`[→](#slide-2)\` end.`
    ];
    assert.deepEqual([...passing, ...long].filter(isLongFix), long);
});

test('the newest release says each fix in one sentence of at most 25 words, ending with a link to its feedback board post', () => {
    // Earlier releases keep the notes they shipped with
    const [newest] = getLatestReleaseNotes(1);
    assert.ok(newest);
    assert.deepEqual((newest.fixed ?? []).filter(isLongFix), [], `Make each fix in ${newest.version} one sentence of about 20 words`);
    assert.deepEqual(
        (newest.fixed ?? []).filter(fix => !POST_LINKS.test(fix)),
        [],
        `End each fix in ${newest.version} with a link to its feedback board post, such as [#12](https://markdownpoint.com/feedback/12/), or leave it out`
    );
});

test('a fix names its posts only by links to the feedback board at its end', () => {
    const named = [
        'It works again. [#12](https://markdownpoint.com/feedback/12/)',
        'It works. [#1](https://markdownpoint.com/feedback/1/) [#2](https://markdownpoint.com/feedback/2/)'
    ];
    const unnamed = [
        'It works again.',
        'It works again. #12',
        'It works. [#12](https://markdownpoint.com/feedback/13/)',
        '[#12](https://markdownpoint.com/feedback/12/) It works.'
    ];
    assert.deepEqual(
        [...named, ...unnamed].filter(fix => POST_LINKS.test(fix)),
        named
    );
});

test('a release opens the dialog by itself for its Info, or an item under New, Improved, or Changed, never for fixes alone or no notes', () => {
    const release = { version: '1.0.0', date: '2026-12-05' };
    const fix = 'The outline scrolls again. [#12](https://markdownpoint.com/feedback/12/)';
    const opening = [
        { info: 'Welcome.' },
        { new: ['Slides.'] },
        { improved: ['Faster.'] },
        { changed: ['Moved.'] },
        { changed: ['Moved.'], fixed: [fix] }
    ];
    const closed = [{}, { fixed: [fix] }, { info: '', new: [], improved: [], changed: [] }];
    assert.deepEqual(
        [...opening, ...closed].map(notes => opensOnUpdate({ ...release, ...notes })),
        [...opening.map(() => true), ...closed.map(() => false)]
    );
});

test('an upgrade shows the releases since the marker and none newer than the running version', () => {
    // The oldest release listed, since earlier releases' entries may be gone
    const oldest = getLatestReleaseNotes(50).at(-1);
    assert.ok(oldest);
    assert.deepEqual(
        getReleaseNotesForUpdate('0.9.0', oldest.version).map(note => note.version),
        [oldest.version]
    );
    assert.deepEqual(getReleaseNotesForUpdate('0.9.0', '0.9.5'), []);
    assert.equal(shouldAutoDisplayReleaseNotesForUpdate('0.9.0', oldest.version), opensOnUpdate(oldest));
    assert.equal(shouldAutoDisplayReleaseNotesForUpdate(oldest.version, oldest.version), false);
});

test('recording the shown release never replaces a newer marker that synced in meanwhile', async () => {
    let disk: Record<string, unknown> = { lastShownVersion: '0.9.0', showSlideImages: false };
    const settings = new SharedSettings({
        loadData: () => Promise.resolve(structuredClone(disk)),
        saveData: data => {
            disk = structuredClone(data as Record<string, unknown>);
            return Promise.resolve();
        }
    });
    await settings.ready;
    // Another device records 2.0.0, and this one closes its dialog before the reload has read it
    const reloading = settings.reload();
    disk = { ...disk, lastShownVersion: '2.0.0' };
    await Promise.all([reloading, settings.advanceLastShownVersion('1.0.0')]);
    assert.equal(disk.lastShownVersion, '2.0.0');
    assert.equal(disk.showSlideImages, false);
    await settings.advanceLastShownVersion('2.1.0');
    assert.equal(settings.lastShownVersion, '2.1.0');
});
