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

// A headless stand-in for the elements an editor widget draws, through the helpers Obsidian adds to elements and windows:
// enough to read a widget's parts by class, to find the part a press lands in as `closest` does, and to send an event
// that goes up through the parts it is in, as a browser's does. No layout. Obsidian's `instanceOf(Element)` holds for
// it once a test stubs the global Element with this class.

interface ElementOptions {
    cls?: string | string[];
    text?: string;
    attr?: Record<string, string>;
}

/** What a mouse event carries: its button, where the pointer is, its click count and the modifier keys held. */
export interface Pointer {
    readonly button: number;
    readonly clientX: number;
    readonly clientY: number;
    readonly detail: number;
    readonly shiftKey: boolean;
    readonly altKey: boolean;
    readonly ctrlKey: boolean;
    readonly metaKey: boolean;
}

/** A primary press at 0, 0, once, with no modifier key, with `pointer`'s own values over it. */
export function pointer(values: Partial<Pointer> = {}): Pointer {
    return { button: 0, clientX: 0, clientY: 0, detail: 1, shiftKey: false, altKey: false, ctrlKey: false, metaKey: false, ...values };
}

/** A mouse event as a listener hears it. */
export interface HeadlessEvent extends Pointer {
    preventDefault(): void;
}

export class HeadlessElement {
    readonly classes: string[];
    readonly children: HeadlessElement[] = [];
    readonly dataset: Record<string, string> = {};
    readonly text: string;
    private readonly listeners = new Map<string, ((event: HeadlessEvent) => void)[]>();
    parentElement: HeadlessElement | null = null;

    constructor(
        readonly tag: string,
        options: ElementOptions = {}
    ) {
        this.classes = typeof options.cls === 'string' ? options.cls.split(' ') : [...(options.cls ?? [])];
        this.text = options.text ?? '';
    }

    createEl(tag: string, options?: ElementOptions): HeadlessElement {
        const child = new HeadlessElement(tag, options);
        child.parentElement = this;
        this.children.push(child);
        return child;
    }
    createDiv(options?: ElementOptions): HeadlessElement {
        return this.createEl('div', options);
    }
    createSpan(options?: ElementOptions): HeadlessElement {
        return this.createEl('span', options);
    }
    addEventListener(type: string, listener: (event: HeadlessEvent) => void): void {
        this.listeners.set(type, [...(this.listeners.get(type) ?? []), listener]);
    }
    instanceOf(type: abstract new (...args: never[]) => unknown): boolean {
        return this instanceof type;
    }

    /** This element and every element in it, in document order, that has `cls`. */
    all(cls: string): HeadlessElement[] {
        return [...(this.classes.includes(cls) ? [this] : []), ...this.children.flatMap(child => child.all(cls))];
    }

    /** The nearest of this element and those it is in that one of `selectors` matches: a class, a data attribute, or both. */
    closest(selectors: string): HeadlessElement | null {
        const matches = (selector: string) => {
            const [, cls, data] = /^(?:\.([\w-]+))?(?:\[data-([\w-]+)\])?$/.exec(selector.trim()) ?? [];
            const key = data?.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
            return (!cls || this.classes.includes(cls)) && (!key || key in this.dataset);
        };
        return selectors.split(',').some(matches) ? this : (this.parentElement?.closest(selectors) ?? null);
    }

    /** An event of `type` on this element, which the elements it is in then hear. */
    fire(type: string, values: Partial<Pointer> = {}): void {
        this.hear(type, { ...pointer(values), preventDefault: () => {} });
    }
    private hear(type: string, event: HeadlessEvent): void {
        for (const listener of this.listeners.get(type) ?? []) listener(event);
        this.parentElement?.hear(type, event);
    }
}

/** The window an editor's widgets draw in, through `view.dom.ownerDocument.defaultView`. */
export const headlessWindow = {
    createDiv: (options?: ElementOptions) => new HeadlessElement('div', options),
    createSpan: (options?: ElementOptions) => new HeadlessElement('span', options)
};
