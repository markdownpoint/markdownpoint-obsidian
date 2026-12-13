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

import type { Translations } from '../index.ts';

export const nl: Translations = {
    name: 'MarkdownPoint',
    banner: {
        notes: '{app} voor je notities.',
        slides: '{app} voor je dia’s.',
        platforms: 'Gratis voor Linux, Mac en Windows.'
    },
    outline: 'Overzicht',
    sidebar: 'Zijbalk',
    sidebarDescription: 'Waar het overzicht wordt getoond. Kies “Rechts” als je Notebook Navigator gebruikt.',
    left: 'Links',
    right: 'Rechts',
    emptySlide: 'Dia zonder titel',
    fields: {
        text: 'Tekst',
        numbered: ({ name, number }: { name: string; number: string }) => `${name} ${number}`,
        names: {
            title: 'Titel',
            body: 'Hoofdtekst',
            eyebrow: 'Bovenkop',
            heading: 'Kop',
            subtitle: 'Ondertitel',
            caption: 'Bijschrift',
            quote: 'Citaat',
            attribution: 'Bron',
            code: 'Code',
            label: 'Label',
            footer: 'Voettekst',
            number: 'Getal'
        }
    },
    images: {
        show: 'Afbeeldingen tonen',
        description: 'Toon maximaal vijf afbeeldingen onder de miniatuur van elke dia in de editor.',
        preview: 'Dia-afbeelding'
    },
    notes: { label: 'Presentatornotities', placeholder: 'Notities' },
    clipboard: { copyText: 'Kopiëren', copyFailed: 'Kon de tekst niet kopiëren.' },
    presentations: {
        new: 'Nieuwe presentatie',
        name: 'Naam',
        folder: 'Map',
        theme: 'Thema',
        included: 'Meegeleverd',
        root: 'Kluismap',
        untitled: 'Naamloze presentatie',
        create: 'Aanmaken',
        creating: 'Aanmaken…',
        cancel: 'Annuleren',
        invalidName: 'Voer een naam in zonder schuine strepen of gereserveerde tekens.',
        exists: 'Er bestaat al een bestand of map met deze naam. Voer een andere naam in.',
        insidePresentation: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint kan geen presentatie aanmaken in “${presentation}”. Kies een map buiten “${presentation}”.`,
        nested: ({ presentation, outer }: { presentation: string; outer: string }) =>
            `MarkdownPoint kan de presentatie “${presentation}” niet openen zolang deze in “${outer}” staat. Verplaats de map “${presentation}” uit “${outer}” en open deze daarna.`,
        failed: 'Kon de presentatie niet aanmaken. Probeer het opnieuw.',
        openFailed:
            'MarkdownPoint heeft de presentatie aangemaakt, maar kon deze niet openen. Open slides.md in de map van de presentatie.',
        openChanged: 'De presentatie is gewijzigd voordat MarkdownPoint deze kon openen. Probeer het opnieuw.',
        handoffFailed: 'Kon de presentatie niet opslaan en in MarkdownPoint openen. Probeer het opnieuw.',
        themeChanged: 'Kon geen presentatie aanmaken op basis van het gekozen thema. Open dit venster opnieuw en kies het thema nogmaals.',
        newerFormat: ({ version }: { version: string }) =>
            `Deze presentatie gebruikt een nieuwere MarkdownPoint-indeling, versie ${version}. Werk de MarkdownPoint-plug-in bij om deze als presentatie te openen.`,
        unreadableFile: ({ file, presentation }: { file: string; presentation: string }) =>
            `MarkdownPoint kan “${file}” in “${presentation}” niet lezen. Open de presentatie in de MarkdownPoint-app om te zien wat er hersteld moet worden.`,
        unreadable: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint kan de presentatie in “${presentation}” niet lezen. Open deze in de MarkdownPoint-app om te zien wat er hersteld moet worden.`
    },
    slides: {
        new: 'Dia toevoegen',
        shortcut: 'Sneltoets',
        noShortcut: 'Geen',
        shortcutHint:
            'Druk op de sneltoets van een lay-out om die te kiezen. Klik met de rechtermuisknop op een lay-out om een sneltoets toe te wijzen.',
        shortcutFailed: 'Kon de sneltoets niet opslaan.',
        layoutShortcutLabel: ({ name, digit }: { name: string; digit: string | null }) => (digit ? `${name}, sneltoets ${digit}` : name),
        layoutsUnavailable:
            'MarkdownPoint kon de lay-outs van deze presentatie niet lezen. Open de presentatie in de MarkdownPoint-app om te zien wat er hersteld moet worden.',
        noLayouts: 'Het thema van deze presentatie heeft geen lay-outs. Bewerk in de MarkdownPoint-app het thema en voeg een lay-out toe.',
        layoutChanged: 'De lay-out is gewijzigd voordat MarkdownPoint de dia kon toevoegen. Probeer het opnieuw.',
        newFailed: 'De presentatie is gewijzigd voordat MarkdownPoint de dia kon toevoegen. Probeer het opnieuw.',
        actions: 'Dia-acties',
        copy: 'Dia kopiëren',
        cut: 'Dia knippen',
        cutChanged:
            'De presentatie is gewijzigd voordat MarkdownPoint de dia’s kon knippen. Ze staan op het klembord en nog in de presentatie.',
        cutFailed: 'Kon de dia’s niet knippen. Ze staan op het klembord en nog in de presentatie.',
        paste: 'Dia plakken',
        pasteEmpty: 'Kopieer eerst een dia in Obsidian.',
        pasteNoLayouts: ({ layouts }: { layouts: string }) =>
            `MarkdownPoint kan de dia’s niet plakken, omdat het thema van deze presentatie geen lay-outs heeft. De dia’s gebruiken ${layouts}. Bewerk in de MarkdownPoint-app het thema en voeg een lay-out toe.`,
        pasteLayoutName: ({ name }: { name: string }) => `“${name}”`,
        pasteInApp:
            'MarkdownPoint kan de wijzigingen niet aanbrengen die deze dia’s voor deze presentatie nodig hebben. Kopieer en plak ze in de MarkdownPoint-app.',
        pasteVault: 'Deze dia’s komen uit een andere kluis. Kopieer en plak ze in de MarkdownPoint-app.',
        pasteChanged: 'De presentatie is gewijzigd voordat MarkdownPoint de dia’s kon plakken. Probeer het opnieuw.',
        pasteFailed: 'Kon de dia’s niet plakken.',
        copyFailed: 'Kon de dia’s niet kopiëren.',
        copyUnavailable:
            'MarkdownPoint kon de bestanden van deze presentatie niet lezen. Open de presentatie in de MarkdownPoint-app om te zien wat er hersteld moet worden.',
        copyChanged: 'De presentatie is gewijzigd voordat MarkdownPoint de dia’s kon kopiëren. Probeer het opnieuw.',
        copyNewer:
            'Deze presentatie gebruikt een nieuwere MarkdownPoint-indeling. Werk de MarkdownPoint-plug-in bij om de dia’s te kopiëren of te knippen.',
        delete: 'Dia verwijderen',
        deleteFailed: 'Kon de dia’s niet verwijderen.',
        recoveryUnavailable:
            'MarkdownPoint kan geen dia’s toevoegen of verwijderen, omdat het de kopieën niet kon lezen die het op dit apparaat opslaat om wijzigingen ongedaan te maken. Start Obsidian opnieuw en probeer het nog eens.',
        saveFailed: 'Kon de presentatie niet opslaan.',
        retry: 'Opnieuw proberen',
        empty: 'Geen dia’s'
    },
    commands: {
        newPresentation: 'Nieuwe presentatie…',
        openInMarkdownPoint: 'Openen in MarkdownPoint',
        newSlide: 'Dia toevoegen…',
        focusOutline: 'Focus op het overzicht',
        focusEditor: 'Focus op de editor',
        moveSlidesUp: 'Dia omhoog verplaatsen',
        moveSlidesDown: 'Dia omlaag verplaatsen',
        foldAllNotes: 'Alle presentatornotities invouwen',
        unfoldAllNotes: 'Alle presentatornotities uitvouwen'
    },
    whatsNew: {
        title: 'Nieuw in MarkdownPoint',
        version: ({ version }: { version: string }) => `Versie ${version}`,
        new: 'Nieuw',
        improved: 'Verbeterd',
        changed: 'Gewijzigd',
        fixed: 'Opgelost',
        none: 'Stabiliteitsverbeteringen en bugfixes.',
        close: 'Sluiten',
        section: 'Releasenotes',
        setting: ({ version }: { version: string }) => `Nieuw in MarkdownPoint ${version}`,
        view: 'Releasenotes bekijken',
        showOnUpdate: 'Releasenotes tonen na een update'
    }
};
