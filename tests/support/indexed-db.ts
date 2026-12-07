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

/**
 * The part of IndexedDB the plugin's slide recovery uses, in memory: databases by name, each with object stores of values
 * by key. Requests complete on a later turn, as a browser's do. A transaction's writes stay invisible until it commits, once,
 * after its requests, and `hold` keeps every commit of a write waiting until its release, as a slow disk does. A value is
 * stored as a structured copy, so a later change to the object written doesn't reach it.
 */
export function memoryIndexedDb(): {
    factory: IDBFactory;
    stored: (database: string, store: string, key: string) => unknown;
    hold: () => () => void;
} {
    const databases = new Map<string, Map<string, Map<string, unknown>>>();
    const later = (run: () => void | Promise<void>) => void Promise.resolve().then(run);
    let held: Promise<void> | null = null;

    const transaction = (stores: Map<string, Map<string, unknown>>, name: string) => {
        const done: { oncomplete: (() => void) | null; onerror: (() => void) | null; onabort: (() => void) | null; error: null } = {
            oncomplete: null,
            onerror: null,
            onabort: null,
            error: null
        };
        const store = stores.get(name)!;
        const staged = new Map<string, unknown>();
        let pending = 0;
        let completed = false;
        // Commits once no request is outstanding: the requests a caller makes right after opening it are queued by then
        const complete = () =>
            later(async () => {
                if (completed || pending > 0) return;
                completed = true;
                if (staged.size && held) await held;
                for (const [key, value] of staged) store.set(key, value);
                done.oncomplete?.();
            });
        const objectStore = () => ({
            get(key: string) {
                const request: { result: unknown; onsuccess: (() => void) | null } = { result: undefined, onsuccess: null };
                pending++;
                later(() => {
                    request.result = structuredClone(store.get(key));
                    request.onsuccess?.();
                    pending--;
                    complete();
                });
                return request;
            },
            put(value: unknown, key: string) {
                staged.set(key, structuredClone(value));
                return {};
            }
        });
        complete();
        return Object.assign(done, { objectStore });
    };

    const factory = {
        open(name: string) {
            const request: {
                result: unknown;
                error: null;
                onupgradeneeded: (() => void) | null;
                onsuccess: (() => void) | null;
                onerror: (() => void) | null;
                onblocked: (() => void) | null;
            } = { result: undefined, error: null, onupgradeneeded: null, onsuccess: null, onerror: null, onblocked: null };
            later(() => {
                const fresh = !databases.has(name);
                const stores = databases.get(name) ?? new Map<string, Map<string, unknown>>();
                databases.set(name, stores);
                request.result = {
                    createObjectStore: (store: string) => stores.set(store, new Map()),
                    transaction: (store: string) => transaction(stores, store),
                    close: () => undefined,
                    onversionchange: null
                };
                if (fresh) request.onupgradeneeded?.();
                request.onsuccess?.();
            });
            return request;
        }
    };
    return {
        factory: factory as unknown as IDBFactory,
        stored: (database, store, key) => databases.get(database)?.get(store)?.get(key),
        hold: () => {
            let release!: () => void;
            held = new Promise(resolve => (release = resolve));
            return () => {
                held = null;
                release();
            };
        }
    };
}
