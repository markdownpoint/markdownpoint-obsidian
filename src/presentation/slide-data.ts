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

import { CompanionDocument, isSlideRecordSource, reconcileSlideRecords } from '../format/companion.ts';
import { FORMAT_VERSION, opensFormatVersion } from '../format/format-version.ts';
import { readJsonObject, withoutByteOrderMark } from '../format/json.ts';
import { isRecord, isStableId, isUuid, presentationCompanionPath, presentationIdentity } from '../format/recognition.ts';
export interface SlideDataHost {
    loadRecovery(): Promise<unknown>;
    saveRecovery(data: unknown): Promise<void>;
    process(path: string, update: (source: string) => Promise<string>, canCommit: () => boolean): Promise<void>;
    failed(path: string, presentationId: string, error: unknown): void;
    saved?(path: string, presentationId: string): void;
}

interface SavedSlides {
    path: string;
    readonly presentationId: string;
    records: ReadonlyMap<string, string>;
    /** The version of the file each record was in, by its slide: a file it returns to states no earlier one. */
    versions: ReadonlyMap<string, string>;
    present: ReadonlySet<string> | null;
    source: string | null;
    dirty: boolean;
    saving: Promise<void> | null;
}

const empty: ReadonlyMap<string, string> = new Map();
const sameMembers = (first: ReadonlySet<string> | null, second: ReadonlySet<string>) =>
    first !== null && first.size === second.size && [...second].every(id => first.has(id));

function recoveryRecords(value: unknown): ReadonlyMap<string, string> {
    const records = new Map<string, string>();
    if (isRecord(value))
        for (const [id, raw] of Object.entries(value)) {
            if (isStableId(id) && typeof raw === 'string' && isSlideRecordSource(raw) && readJsonObject(raw)) records.set(id, raw);
        }
    return records;
}

/** The version kept for each of `records`: none in what an earlier plugin kept. */
function recoveryVersions(value: unknown, records: ReadonlyMap<string, string>): ReadonlyMap<string, string> {
    const versions = new Map<string, string>();
    if (isRecord(value))
        for (const [id, version] of Object.entries(value)) {
            if (records.has(id) && typeof version === 'string' && opensFormatVersion(version)) versions.set(id, version);
        }
    return versions;
}

/** Local complete records make native text undo recoverable, including after a tab closes. */
export class SlideData {
    private readonly entries = new Map<string, SavedSlides>();
    private readonly host: SlideDataHost;
    private running = true;
    readonly ready: Promise<void>;

    constructor(host: SlideDataHost) {
        this.host = host;
        this.ready = this.load();
    }

    private async load(): Promise<void> {
        const stored = await this.host.loadRecovery();
        if (!Array.isArray(stored)) return;
        for (const value of stored) {
            // A file can be temporarily renamed away from slides.md. Keep its recovery
            // records so a later rename back does not lose native undo's companion data.
            if (
                !isRecord(value) ||
                typeof value.path !== 'string' ||
                value.path.includes('\\') ||
                value.path.split('/').some(part => !part || part === '.' || part === '..') ||
                !isUuid(value.presentationId) ||
                !isRecord(value.records)
            )
                continue;
            const records = recoveryRecords(value.records);
            if (records.size)
                this.entries.set(this.key(value.path, value.presentationId), {
                    path: value.path,
                    presentationId: value.presentationId,
                    records,
                    versions: recoveryVersions(value.versions, records),
                    present: null,
                    source: null,
                    dirty: false,
                    saving: null
                });
        }
    }

    stop(): void {
        this.running = false;
    }

    remembered(path: string, presentationId: string): ReadonlyMap<string, string> {
        return this.entries.get(this.key(path, presentationId))?.records ?? empty;
    }

    /** The version of the file each remembered record was in, by its slide. */
    versions(path: string, presentationId: string): ReadonlyMap<string, string> {
        return this.entries.get(this.key(path, presentationId))?.versions ?? empty;
    }

    /** Save complete current records before any native transaction removes their text. */
    async remember(path: string, presentationId: string, companion: string, ids: Iterable<string>): Promise<boolean> {
        await this.ready;
        if (!this.running || !presentationCompanionPath(path) || !this.matches(companion, presentationId)) return false;
        const data = CompanionDocument.read(companion);
        const selected = new Set(ids);
        if (!data || !selected.size || [...selected].some(id => !data.records.has(id))) return false;
        const key = this.key(path, presentationId);
        const entry = this.entries.get(key) ?? {
            path,
            presentationId,
            records: empty,
            versions: empty,
            present: null,
            source: null,
            dirty: false,
            saving: null
        };
        entry.records = new Map([...entry.records, ...[...selected].map(id => [id, data.records.get(id)!] as const)]);
        const { version } = data;
        if (version !== undefined) entry.versions = new Map([...entry.versions, ...[...selected].map(id => [id, version] as const)]);
        this.entries.set(key, entry);
        await this.persist();
        return true;
    }

    /** Ordinary typing with the same membership does no companion work. */
    observe(path: string, presentationId: string, companion: string, slides: ReadonlySet<string>): void {
        const entry = this.entries.get(this.key(path, presentationId));
        if (
            !this.running ||
            !entry ||
            (entry.source === companion && sameMembers(entry.present, slides)) ||
            !this.matches(companion, presentationId)
        )
            return;
        const next = reconcileSlideRecords(companion, entry.records, slides, entry.versions);
        if (!next) return;
        entry.source = companion;
        const membershipChanged = !sameMembers(entry.present, slides);
        entry.present = new Set(slides);
        // Observed snapshots can precede an in-flight write. Only the atomic disk
        // callback replaces a recovery record with newer external contents.
        if (next.companion !== companion || (entry.saving && membershipChanged)) {
            entry.dirty = true;
            this.save(entry);
        } else if (!entry.saving && entry.dirty) {
            entry.dirty = false;
            this.host.saved?.(entry.path, entry.presentationId);
        }
    }

    retry(path: string, presentationId: string): boolean {
        const entry = this.entries.get(this.key(path, presentationId));
        if (!this.running || !entry?.present || !presentationCompanionPath(path)) return false;
        entry.dirty = true;
        this.save(entry);
        return true;
    }

    /**
     * The companion as this presentation's saves leave it for the slides its Markdown holds: each record kept for it
     * restored or removed. `companion` itself when none is kept for it or it is another presentation's.
     */
    reconciled(path: string, presentationId: string, companion: string, slides: ReadonlySet<string>): string {
        const entry = this.entries.get(this.key(path, presentationId));
        if (!this.running || !entry || !this.matches(companion, presentationId)) return companion;
        return reconcileSlideRecords(companion, entry.records, slides, entry.versions)?.companion ?? companion;
    }

    async settled(path: string, presentationId: string): Promise<boolean> {
        const entry = this.entries.get(this.key(path, presentationId));
        while (entry?.saving) await entry.saving;
        return entry?.dirty !== true;
    }

    async rename(from: string, to: string): Promise<void> {
        await this.ready;
        if (!this.running) return;
        let changed = false;
        for (const [key, entry] of [...this.entries]) {
            if (entry.path !== from && !entry.path.startsWith(from + '/')) continue;
            this.entries.delete(key);
            entry.path = to + entry.path.slice(from.length);
            this.entries.set(this.key(entry.path, entry.presentationId), entry);
            changed = true;
        }
        if (changed) await this.persist();
    }

    private save(entry: SavedSlides): void {
        if (!this.running || entry.saving || !entry.present || !presentationCompanionPath(entry.path)) return;
        // Assign before starting, including when a host completes its callback synchronously.
        let failed = false;
        entry.saving = Promise.resolve()
            .then(async () => {
                while (this.running && entry.dirty && entry.present) {
                    const path = presentationCompanionPath(entry.path);
                    if (!path) return;
                    entry.dirty = false;
                    await this.host.process(
                        path,
                        async source => {
                            if (!this.running || !entry.present) return source;
                            if (!this.matches(source, entry.presentationId))
                                throw new Error('Presentation identity changed before saving slide data');
                            const next = reconcileSlideRecords(source, entry.records, entry.present, entry.versions);
                            if (!next) throw new Error('Cannot update malformed presentation data');
                            // Capture newer external record contents before removing them from disk.
                            entry.records = next.remembered;
                            entry.versions = next.versions;
                            // The backup transaction must complete before the companion is changed.
                            // This also retries a prior failure after updating the in-memory copy.
                            if (next.companion !== source) await this.persist();
                            return this.running ? next.companion : source;
                        },
                        () => this.running
                    );
                }
                if (this.running) this.host.saved?.(entry.path, entry.presentationId);
            })
            .catch((error: unknown) => {
                failed = true;
                entry.dirty = true;
                if (this.running) this.host.failed(entry.path, entry.presentationId, error);
            })
            .finally(() => {
                entry.saving = null;
                if (entry.dirty && !failed) this.save(entry);
            });
    }

    private persist(): Promise<void> {
        return this.host.saveRecovery(
            [...this.entries.values()].map(entry => ({
                path: entry.path,
                presentationId: entry.presentationId,
                records: Object.fromEntries(entry.records),
                versions: Object.fromEntries(entry.versions)
            }))
        );
    }

    private matches(source: string, presentationId: string): boolean {
        try {
            // The companion alone must belong to the presentation; the frontmatter half restates the remembered id
            return (
                presentationIdentity({ markdownpoint: FORMAT_VERSION, id: presentationId }, JSON.parse(withoutByteOrderMark(source))) ===
                presentationId
            );
        } catch {
            return false;
        }
    }

    private key(path: string, presentationId: string): string {
        return JSON.stringify([path, presentationId]);
    }
}
