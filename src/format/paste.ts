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

import type { CapturedPart } from './capture.ts';
import type { SlideClipboard, ClipboardOrigin } from './clipboard.ts';
import { CompanionDocument } from './companion.ts';
import { copiedSlideIds, prepareSlideCopies } from './copy.ts';
import type { PresentationDocument } from './document.ts';
import type { ThemeDocuments } from './embedded-theme.ts';
import { laterFormatVersion } from './format-version.ts';
import { readJsonObject } from './json.ts';
import { presentationCompanionPath } from './recognition.ts';

export function sameClipboardPresentation(packet: SlideClipboard, origin: ClipboardOrigin): boolean {
    return (
        packet.origin.vault === origin.vault &&
        packet.origin.presentationId === origin.presentationId &&
        presentationCompanionPath(packet.origin.path) === presentationCompanionPath(origin.path)
    );
}

export function sameClipboardTheme(packet: SlideClipboard, theme: ThemeDocuments): boolean {
    return (
        packet.theme.id === theme.id &&
        packet.theme.master.source === theme.master.source &&
        [...packet.theme.layouts].every(([key, layout]) => theme.layouts.get(key)?.source === layout.source)
    );
}

/**
 * The version a presentation that takes the copied slides states at least: the one the file they come from states. Where
 * another theme places them, what their own theme gave them can become theirs, so its files' versions count too.
 */
export function clipboardFormatVersion(packet: SlideClipboard, sameTheme: boolean): string | undefined {
    let latest = packet.version;
    if (!sameTheme)
        for (const { value } of [packet.theme.master, ...packet.theme.layouts.values()])
            if (typeof value.markdownpoint === 'string') latest = laterFormatVersion(latest, value.markdownpoint);
    return latest;
}

/** Every identity the destination reserves, and whether a cut being restored keeps its slides' own ids. */
function clipboardOccupation(
    packet: SlideClipboard,
    document: PresentationDocument,
    companion: string,
    remembered: ReadonlyMap<string, string>,
    restoreCut: boolean
): { occupied: ReadonlySet<string>; preserve: boolean } | null {
    const slides = CompanionDocument.read(companion);
    if (!slides || !readJsonObject(companion)) return null;
    const occupied = new Set([...slides.records.keys(), ...remembered.keys(), ...document.slides.map(part => part.id)]);
    const standing = new Set(document.slides.map(part => part.id));
    const preserve =
        restoreCut &&
        packet.captured.every(
            part =>
                !standing.has(part.id) &&
                (slides.records.get(part.id) === undefined || slides.records.get(part.id) === part.record) &&
                (remembered.get(part.id) === undefined || remembered.get(part.id) === part.record)
        );
    if (preserve) for (const part of packet.captured) occupied.delete(part.id);
    return { occupied, preserve };
}

/** Gather every reserved identity of the destination. */
export function prepareClipboardPaste(
    packet: SlideClipboard,
    document: PresentationDocument,
    companion: string,
    remembered: ReadonlyMap<string, string>,
    mint: (used: ReadonlySet<string>) => string,
    restoreCut = false
): readonly CapturedPart[] | null {
    const occupation = clipboardOccupation(packet, document, companion, remembered, restoreCut);
    return occupation && prepareSlideCopies(packet.captured, occupation.occupied, packet.schemas, mint, occupation.preserve);
}

/** The id each copied slide takes in the destination, in their order, as `prepareClipboardPaste` gives them. */
export function clipboardSlideIds(
    packet: SlideClipboard,
    document: PresentationDocument,
    companion: string,
    remembered: ReadonlyMap<string, string>,
    mint: (used: ReadonlySet<string>) => string,
    restoreCut = false
): readonly string[] | null {
    const occupation = clipboardOccupation(packet, document, companion, remembered, restoreCut);
    const ids = occupation && copiedSlideIds(packet.captured, occupation.occupied, mint, occupation.preserve);
    return ids && packet.captured.map(part => ids.get(part.id)!);
}
