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
import {
    finishOutlineReveal,
    loadLocalUi,
    loadOutlineReveal,
    saveLocalUi,
    LOCAL_UI_KEY,
    OUTLINE_REVEAL_KEY
} from '../src/settings/local-ui.ts';
import type { LocalStorageHost } from '../src/settings/local-ui.ts';

function device(initial?: unknown): LocalStorageHost {
    const values = new Map<string, unknown>([[LOCAL_UI_KEY, initial]]);
    return {
        loadLocalStorage: key => values.get(key),
        saveLocalStorage: (key, value) => {
            values.set(key, value);
        }
    };
}

test("choosing the left sidebar survives reloading the same device's local state", () => {
    const host = device();
    assert.equal(loadLocalUi(host).outlineSide, 'right');
    saveLocalUi(host, { outlineSide: 'left' });
    assert.equal(loadLocalUi(host).outlineSide, 'left');
    saveLocalUi(host, { outlineSide: 'right' });
    assert.equal(loadLocalUi(host).outlineSide, 'right');
});

test('an unset or invalid local value uses the right sidebar', () => {
    for (const value of [undefined, null, false, 1, 'left', {}, { outlineSide: 'bottom' }]) {
        assert.equal(loadLocalUi(device(value)).outlineSide, 'right');
    }
});

test('sidebar placement belongs to one device and vault storage host', () => {
    const first = device();
    const second = device();
    saveLocalUi(first, { outlineSide: 'left' });
    assert.equal(loadLocalUi(first).outlineSide, 'left');
    assert.equal(loadLocalUi(second).outlineSide, 'right');
});

test('a first run reveals the outline once, even when its first presentation opens in a later session', () => {
    const host = device();
    assert.equal(loadOutlineReveal(host, false), 'pending');
    // The next session finds the first one's What's new marker; the stored state still decides
    assert.equal(loadOutlineReveal(host, true), 'pending');
    finishOutlineReveal(host);
    assert.equal(loadOutlineReveal(host, false), 'done');
    assert.equal(loadOutlineReveal(host, true), 'done');
});

test('a device that ran an earlier version keeps its layout', () => {
    const host = device();
    assert.equal(loadOutlineReveal(host, true), 'done');
    assert.equal(loadOutlineReveal(host, false), 'done');
});

test('changing sides keeps the reveal state, and an invalid one is decided again', () => {
    const host = device();
    assert.equal(loadOutlineReveal(host, false), 'pending');
    saveLocalUi(host, { outlineSide: 'left' });
    assert.equal(loadOutlineReveal(host, true), 'pending');
    for (const value of [null, false, true, 0, 'shown', {}]) {
        const stored = device();
        stored.saveLocalStorage(OUTLINE_REVEAL_KEY, value);
        assert.equal(loadOutlineReveal(stored, false), 'pending');
        assert.equal(loadOutlineReveal(stored, true), 'pending');
    }
});
