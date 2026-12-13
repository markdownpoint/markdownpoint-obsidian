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

export const pl: Translations = {
    name: 'MarkdownPoint',
    banner: {
        notes: '{app} do Twoich notatek.',
        slides: '{app} do Twoich slajdów.',
        platforms: 'Za darmo na Linuksie, Macu i Windowsie.'
    },
    outline: 'Konspekt',
    sidebar: 'Pasek boczny',
    sidebarDescription: 'Gdzie wyświetlać konspekt. Jeśli używasz Notebook Navigator, wybierz „Prawy”.',
    left: 'Lewy',
    right: 'Prawy',
    emptySlide: 'Slajd bez tytułu',
    fields: {
        text: 'Tekst',
        numbered: ({ name, number }: { name: string; number: string }) => `${name} ${number}`,
        names: {
            title: 'Tytuł',
            body: 'Treść',
            eyebrow: 'Nadtytuł',
            heading: 'Nagłówek',
            subtitle: 'Podtytuł',
            caption: 'Podpis',
            quote: 'Cytat',
            attribution: 'Autor',
            code: 'Kod',
            label: 'Etykieta',
            footer: 'Stopka',
            number: 'Liczba'
        }
    },
    images: {
        show: 'Pokaż obrazy',
        description: 'Pokazuje do pięciu obrazów pod miniaturą każdego slajdu w edytorze.',
        preview: 'Obraz slajdu'
    },
    notes: { label: 'Notatki prezentera', placeholder: 'Notatki' },
    clipboard: { copyText: 'Kopiuj', copyFailed: 'Nie udało się skopiować tekstu.' },
    presentations: {
        new: 'Nowa prezentacja',
        name: 'Nazwa',
        folder: 'Folder',
        theme: 'Motyw',
        included: 'Wbudowany',
        root: 'Folder główny',
        untitled: 'Prezentacja bez nazwy',
        create: 'Stwórz',
        creating: 'Tworzenie…',
        cancel: 'Anuluj',
        invalidName: 'Wprowadź nazwę bez ukośników i znaków zastrzeżonych.',
        exists: 'Istnieje już plik lub folder o tej nazwie. Wprowadź inną nazwę.',
        insidePresentation: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint nie może stworzyć prezentacji wewnątrz folderu „${presentation}”. Wybierz folder poza nim.`,
        nested: ({ presentation, outer }: { presentation: string; outer: string }) =>
            `MarkdownPoint nie może otworzyć prezentacji „${presentation}”, dopóki znajduje się ona w folderze „${outer}”. Przenieś folder „${presentation}” poza folder „${outer}”, a następnie otwórz prezentację.`,
        failed: 'Nie udało się stworzyć prezentacji. Spróbuj ponownie.',
        openFailed: 'MarkdownPoint stworzył prezentację, ale nie udało mu się jej otworzyć. Otwórz plik slides.md w jej folderze.',
        openChanged: 'Prezentacja zmieniła się, zanim MarkdownPoint zdążył ją otworzyć. Spróbuj ponownie.',
        handoffFailed: 'Nie udało się zapisać prezentacji i otworzyć jej w MarkdownPoint. Spróbuj ponownie.',
        themeChanged:
            'Nie udało się stworzyć prezentacji na podstawie wybranego motywu. Otwórz ponownie to okno i wybierz motyw jeszcze raz.',
        newerFormat: ({ version }: { version: string }) =>
            `Ta prezentacja używa nowszego formatu MarkdownPoint, w wersji ${version}. Zaktualizuj wtyczkę MarkdownPoint, aby otworzyć ją jako prezentację.`,
        unreadableFile: ({ file, presentation }: { file: string; presentation: string }) =>
            `MarkdownPoint nie może odczytać pliku „${file}” w „${presentation}”. Otwórz prezentację w aplikacji MarkdownPoint, aby zobaczyć, co trzeba poprawić.`,
        unreadable: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint nie może odczytać prezentacji w „${presentation}”. Otwórz ją w aplikacji MarkdownPoint, aby zobaczyć, co trzeba poprawić.`
    },
    slides: {
        new: 'Dodaj slajd',
        shortcut: 'Skrót',
        noShortcut: 'Brak',
        shortcutHint: 'Naciśnij skrót układu, aby go wybrać. Kliknij układ prawym przyciskiem, aby przypisać skrót.',
        shortcutFailed: 'Nie udało się zapisać skrótu.',
        layoutShortcutLabel: ({ name, digit }: { name: string; digit: string | null }) => (digit ? `${name}, skrót ${digit}` : name),
        layoutsUnavailable:
            'MarkdownPoint nie mógł odczytać układów tej prezentacji. Otwórz ją w aplikacji MarkdownPoint, aby zobaczyć, co trzeba poprawić.',
        noLayouts: 'Motyw tej prezentacji nie ma żadnych układów. W aplikacji MarkdownPoint edytuj motyw i dodaj układ.',
        layoutChanged: 'Układ zmienił się, zanim MarkdownPoint zdążył dodać slajd. Spróbuj ponownie.',
        newFailed: 'Prezentacja zmieniła się, zanim MarkdownPoint zdążył dodać slajd. Spróbuj ponownie.',
        actions: 'Opcje slajdu',
        copy: 'Kopiuj slajd',
        cut: 'Wytnij slajd',
        cutChanged: 'Prezentacja zmieniła się, zanim MarkdownPoint zdążył wyciąć slajdy. Są w schowku i nadal znajdują się w prezentacji.',
        cutFailed: 'Nie udało się wyciąć slajdów. Są w schowku i nadal znajdują się w prezentacji.',
        paste: 'Wklej slajd',
        pasteEmpty: 'Najpierw skopiuj slajd w Obsidian.',
        pasteNoLayouts: ({ layouts }: { layouts: string }) =>
            `MarkdownPoint nie może wkleić slajdów, ponieważ motyw tej prezentacji nie ma żadnych układów. Slajdy używają układów ${layouts}. W aplikacji MarkdownPoint edytuj motyw i dodaj układ.`,
        pasteLayoutName: ({ name }: { name: string }) => `„${name}”`,
        pasteInApp:
            'MarkdownPoint nie może wprowadzić zmian, których te slajdy wymagają w tej prezentacji. Skopiuj je i wklej w aplikacji MarkdownPoint.',
        pasteVault: 'Te slajdy pochodzą z innego sejfu. Skopiuj je i wklej w aplikacji MarkdownPoint.',
        pasteChanged: 'Prezentacja zmieniła się, zanim MarkdownPoint zdążył wkleić slajdy. Spróbuj ponownie.',
        pasteFailed: 'Nie udało się wkleić slajdów.',
        copyFailed: 'Nie udało się skopiować slajdów.',
        copyUnavailable:
            'MarkdownPoint nie mógł odczytać plików tej prezentacji. Otwórz ją w aplikacji MarkdownPoint, aby zobaczyć, co trzeba poprawić.',
        copyChanged: 'Prezentacja zmieniła się, zanim MarkdownPoint zdążył skopiować slajdy. Spróbuj ponownie.',
        copyNewer:
            'Ta prezentacja używa nowszego formatu MarkdownPoint. Zaktualizuj wtyczkę MarkdownPoint, aby kopiować lub wycinać jej slajdy.',
        delete: 'Usuń slajd',
        deleteFailed: 'Nie udało się usunąć slajdów.',
        recoveryUnavailable:
            'MarkdownPoint nie może dodawać ani usuwać slajdów, ponieważ nie udało mu się odczytać kopii, które zapisuje na tym urządzeniu na potrzeby cofania zmian. Uruchom ponownie Obsidian i spróbuj jeszcze raz.',
        saveFailed: 'Nie udało się zapisać prezentacji.',
        retry: 'Ponów',
        empty: 'Brak slajdów'
    },
    commands: {
        newPresentation: 'Nowa prezentacja…',
        openInMarkdownPoint: 'Otwórz w MarkdownPoint',
        newSlide: 'Dodaj slajd…',
        focusOutline: 'Aktywuj konspekt',
        focusEditor: 'Aktywuj edytor',
        moveSlidesUp: 'Przesuń slajd w górę',
        moveSlidesDown: 'Przesuń slajd w dół',
        foldAllNotes: 'Zwiń wszystkie notatki prezentera',
        unfoldAllNotes: 'Rozwiń wszystkie notatki prezentera'
    },
    whatsNew: {
        title: 'Co nowego w MarkdownPoint',
        version: ({ version }: { version: string }) => `Wersja ${version}`,
        new: 'Nowe',
        improved: 'Ulepszone',
        changed: 'Zmienione',
        fixed: 'Poprawione',
        none: 'Ulepszenia stabilności i poprawki błędów.',
        close: 'Zamknij',
        section: 'Informacje o wersji',
        setting: ({ version }: { version: string }) => `Co nowego w MarkdownPoint ${version}`,
        view: 'Zobacz informacje o wersji',
        showOnUpdate: 'Pokazuj informacje o wersji po aktualizacji'
    }
};
