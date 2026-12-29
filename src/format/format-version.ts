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

// The latest format version the plugin reads in full, as the MarkdownPoint app's format-version.ts states its own.
// Change it here when the format moves, in the release that reads the new version.
const FORMAT_MAJOR = 1;
const READ_MINOR = 1;

/**
 * The version a file the plugin makes states as `markdownpoint`: the first, since it writes nothing a later minor added.
 * A major and a minor, always a string, since 1.10 and 1.1 are one number.
 */
export const FORMAT_VERSION = `${FORMAT_MAJOR}.0`;

/** A stated version's major and minor: whole numbers without leading zeros, as the MarkdownPoint app reads them. */
function versionParts(value: unknown): { major: number; minor: number } | null {
    const parts = typeof value === 'string' ? /^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/.exec(value) : null;
    return parts ? { major: Number(parts[1]), minor: Number(parts[2]) } : null;
}

/**
 * How a stated version stands to the plugin, ranked as the MarkdownPoint app ranks it: one it reads fully, its own
 * minor or an earlier one; a newer minor of its major, which only adds what an earlier reader passes over; a newer
 * major, which needs a newer plugin; or no version.
 */
export function formatStanding(value: unknown): 'readable' | 'newer-minor' | 'newer' | 'invalid' {
    const parts = versionParts(value);
    if (!parts || parts.major < FORMAT_MAJOR) return 'invalid';
    if (parts.major > FORMAT_MAJOR) return 'newer';
    return parts.minor > READ_MINOR ? 'newer-minor' : 'readable';
}

/** Whether a stated format version opens: any minor of the plugin's major. */
export function opensFormatVersion(value: unknown): boolean {
    const standing = formatStanding(value);
    return standing === 'readable' || standing === 'newer-minor';
}

/**
 * Whether the plugin knows every key of a stated version. A newer minor may hold keys an older file must not receive,
 * so slides are only copied out of a presentation the plugin reads fully.
 */
export function readsFormatFully(value: unknown): boolean {
    return formatStanding(value) === 'readable';
}

/** The later of two stated versions, a text that is no version before any that is one: `first` where neither is later. */
export function laterFormatVersion<T extends string | undefined>(first: T, second: string | undefined): T | string {
    const [a, b] = [versionParts(first), versionParts(second)];
    if (second === undefined || !b) return first;
    return !a || b.major > a.major || (b.major === a.major && b.minor > a.minor) ? second : first;
}
