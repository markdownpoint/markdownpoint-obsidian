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

/*
 * What the What's new dialog shows, and which releases open it by themselves. The release
 * workflow publishes the same entry as the GitHub release notes.
 *
 * The version last shown is recorded after the dialog closes, so an upgrade shows every
 * release since that marker rather than only the newest one. A first run, a same-version
 * start and a downgrade never open it.
 *
 * Note text carries a small amount of inline formatting, rendered by the dialog:
 * **bold**, `code`, ==emphasis==, [label](https://example.com) and a bare link. A single
 * newline becomes a line break. Nothing else is interpreted.
 */

export interface ReleaseNote {
    version: string;
    /** ISO date, shown beside the version heading in the reader's own date format. */
    date: string;
    /** When false, updating to this release does not open the dialog by itself. */
    showOnUpdate?: boolean;
    /** Lead paragraph above the lists. */
    info?: string;
    new?: string[];
    improved?: string[];
    changed?: string[];
    fixed?: string[];
}

/** Newest first. A new release goes at the top. */
const RELEASE_NOTES: ReleaseNote[] = [
    {
        version: '1.0.9',
        date: '2026-12-05',
        showOnUpdate: false,
        info: 'Stability improvements and bug fixes.'
    },
    {
        version: '1.0.8',
        date: '2026-12-04',
        showOnUpdate: false,
        info: 'Stability improvements and bug fixes.'
    },
    {
        version: '1.0.7',
        date: '2026-12-03',
        showOnUpdate: false,
        info: 'Stability improvements and bug fixes.'
    },
    {
        version: '1.0.6',
        date: '2026-12-02',
        showOnUpdate: false,
        info: 'Stability improvements and bug fixes.'
    },
    {
        version: '1.0.5',
        date: '2026-12-01',
        changed: [
            'In slide thumbnails, text in 3D now appears where the slide’s camera sees it.',
            'Objects set to 0% opacity no longer appear in slide thumbnails.',
            'In the outline, a slide without a title is now named after its layout’s text areas first, then after text areas you added.',
            'In the outline, a section slide is now named after its section.',
            'Fields such as `{{slide-number}}` now show their values in the outline.',
            'A slide that the MarkdownPoint app can’t read is now named “Untitled slide” in the outline.'
        ]
    }
];

const VERSION_PATTERN = /^\d+(\.\d+)*$/;

/**
 * Validates a stored version marker, returning '' for anything that is not a version.
 * A hand-edited or half-written data.json would otherwise either suppress the dialog for
 * good or reopen it on every start.
 */
export function normalizeVersion(value: unknown): string {
    if (typeof value !== 'string') return '';

    const trimmed = value.trim();
    return VERSION_PATTERN.test(trimmed) ? trimmed : '';
}

/** Orders two versions: 1 when `a` is newer, -1 when `b` is newer, 0 when they match. */
export function compareVersions(a: string, b: string): number {
    const left = a.split('.').map(Number);
    const right = b.split('.').map(Number);

    for (let index = 0; index < Math.max(left.length, right.length); index++) {
        // A missing or unparsable segment counts as 0, so "1.2" and "1.2.0" are equal
        const difference = (left[index] || 0) - (right[index] || 0);
        if (difference !== 0) return difference > 0 ? 1 : -1;
    }

    return 0;
}

/** The most recent releases, for the button in settings. */
export function getLatestReleaseNotes(count = 5): ReleaseNote[] {
    return RELEASE_NOTES.slice(0, count);
}

/** Every release after `fromVersion` and up to `toVersion`, newest first. */
function getReleaseNotesBetweenVersions(fromVersion: string, toVersion: string): ReleaseNote[] {
    return RELEASE_NOTES.filter(note => compareVersions(note.version, fromVersion) > 0 && compareVersions(note.version, toVersion) <= 0);
}

/**
 * The releases the upgrade dialog shows: everything after `fromVersion`, padded with the
 * releases below it so the dialog always holds a few for context. Releases above
 * `toVersion` stay hidden, because a note can sit in the code before its release ships.
 */
export function getReleaseNotesForUpdate(fromVersion: string, toVersion: string, minimum = 5): ReleaseNote[] {
    const released = RELEASE_NOTES.filter(note => compareVersions(note.version, toVersion) <= 0);
    const unseen = released.filter(note => compareVersions(note.version, fromVersion) > 0).length;
    return released.slice(0, Math.max(unseen, minimum));
}

/**
 * Whether an upgrade should open the dialog on its own.
 *
 * A release marked `showOnUpdate: false` is passed over silently, and because the marker
 * is only advanced once the dialog has actually been shown, its notes still appear later
 * alongside the next release that does open it.
 */
export function shouldAutoDisplayReleaseNotesForUpdate(fromVersion: string, toVersion: string): boolean {
    return getReleaseNotesBetweenVersions(fromVersion, toVersion).some(note => note.showOnUpdate !== false);
}
