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
import { setTimeout as delay } from 'node:timers/promises';
import { test } from 'vitest';
import type { App } from 'obsidian';
import { FileSystemAdapter, memoryApp } from './support/obsidian.ts';
import { memoryIndexedDb } from './support/indexed-db.ts';
import { PresentationReader } from '../src/presentation/reader.ts';
import { PresentationStorage } from '../src/presentation/storage.ts';

const id = '0c3b6a2e-1d4f-4a5b-9c6d-7e8f9a0b1c2d';
const companion = (slides: readonly string[], records: Readonly<Record<string, object>> = {}) =>
    JSON.stringify({
        markdownpoint: '1.0',
        type: 'presentation',
        id,
        theme: 'basic',
        slides: Object.fromEntries(slides.map(slide => [slide, records[slide] ?? { layout: 'title' }]))
    });
/** Slide b's record as it changed after this device first kept it. */
const changed = { layout: 'content', skipped: true };
const markdown = (slides: readonly string[]) =>
    `---\nmarkdownpoint: "1.0"\nid: ${id}\n---\n\n${slides.map(slide => `<!-- slide: ${slide} -->\n`).join('\n')}`;

/** Every read and write the vault's events started, done. */
const settle = async () => {
    for (let turn = 0; turn < 5; turn++) await delay(0);
};

/**
 * The plugin's storage and reader together over a vault of these files, as the plugin runs them: the storage's recovery
 * kept in an in-memory IndexedDB for the vault at /vault, which a later storage over the same database reads again.
 */
function plugin(files: Readonly<Record<string, string>>, database = memoryIndexedDb()) {
    const app = memoryApp(files);
    Object.assign(app.vault, { adapter: new FileSystemAdapter('/vault') });
    Object.assign(app.workspace, { containerEl: { ownerDocument: { defaultView: { indexedDB: database.factory } } } });
    const storage = new PresentationStorage(app as unknown as App);
    storage.load();
    const reader = new PresentationReader(
        app as unknown as App,
        () => undefined,
        () => undefined,
        storage.data
    );
    reader.load();
    /** The slides `folder`'s presentation file has records for. */
    const records = (folder: string) =>
        Object.keys(
            (JSON.parse(new TextDecoder().decode(app.vault.getFileByPath(`${folder}/presentation.mdpoint`)!.bytes)) as { slides: object })
                .slides
        );
    /** The paths this device keeps slide records for, as its recovery database holds them. */
    const recovered = () =>
        ((database.stored('markdownpoint-slide-recovery:/vault', 'recovery', 'slides') as { path: string }[] | undefined) ?? []).map(
            entry => entry.path
        );
    /** Slide `slide`'s record in `folder`'s presentation file. */
    const record = (folder: string, slide: string): unknown =>
        (
            JSON.parse(new TextDecoder().decode(app.vault.getFileByPath(`${folder}/presentation.mdpoint`)!.bytes)) as {
                slides: Record<string, unknown>;
            }
        ).slides[slide];
    /** Slide `slide`'s record as this device keeps it for the presentation at `path`, in its recovery database. */
    const kept = (path: string, slide: string): unknown => {
        const entries = (database.stored('markdownpoint-slide-recovery:/vault', 'recovery', 'slides') ?? []) as {
            path: string;
            records: Record<string, string>;
        }[];
        const text = entries.find(entry => entry.path === path)?.records[slide];
        return text === undefined ? undefined : JSON.parse(text);
    };
    return { app, storage, reader, database, records, record, recovered, kept };
}

test("a presentation's folder renamed keeps its slides' records on this device, and their writes go to the folder's new name", async () => {
    const { app, storage, reader, database, records, record, recovered, kept } = plugin({
        'Talk/slides.md': markdown(['a', 'b']),
        'Talk/presentation.mdpoint': companion(['a', 'b'])
    });
    const data = storage.data!;
    const view = app.open('Talk/slides.md');
    await settle();
    assert.ok(await data.remember('Talk/slides.md', id, companion(['a', 'b']), ['b']));
    app.vault.write('Talk/presentation.mdpoint', companion(['a', 'b'], { b: changed }));
    await settle();
    // Slide b deleted: its record, as it is now, leaves the presentation file once this device's copy of it is committed
    const release = database.hold();
    app.type(view, markdown(['a']));
    await settle();
    assert.deepEqual(records('Talk'), ['a', 'b'], "the device's copy not committed yet");
    release();
    await settle();
    app.save(view);
    await settle();
    assert.deepEqual(records('Talk'), ['a']);
    assert.deepEqual(recovered(), ['Talk/slides.md']);
    assert.deepEqual(kept('Talk/slides.md', 'b'), changed, "the device's copy is the record as it was deleted");

    app.vault.rename('Talk', 'Renamed');
    await settle();
    assert.equal(view.file?.path, 'Renamed/slides.md');
    assert.ok(reader.matchesIdentity(view.file as never, view.getViewData()), 'the renamed presentation reads');
    assert.deepEqual(recovered(), ['Renamed/slides.md']);

    // The deletion undone: the record comes back into the renamed folder's presentation file
    app.type(view, markdown(['a', 'b']));
    await settle();
    assert.deepEqual(records('Renamed'), ['a', 'b']);
    assert.deepEqual(record('Renamed', 'b'), changed);
    app.save(view);
    await settle();
    assert.ok(reader.matchesIdentity(view.file as never, view.getViewData()));

    // After a restart the device still keeps the record for the deck by its new name
    storage.unload();
    reader.unload();
    const restarted = plugin(
        {
            'Renamed/slides.md': new TextDecoder().decode(app.vault.getFileByPath('Renamed/slides.md')!.bytes),
            'Renamed/presentation.mdpoint': new TextDecoder().decode(app.vault.getFileByPath('Renamed/presentation.mdpoint')!.bytes)
        },
        database
    );
    await restarted.storage.data!.ready;
    assert.deepEqual(JSON.parse(restarted.storage.data!.remembered('Renamed/slides.md', id).get('b') ?? 'null'), changed);
});
