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

export const es: Translations = {
    name: 'MarkdownPoint',
    banner: {
        notes: '{app} para tus notas.',
        slides: '{app} para tus diapositivas.',
        platforms: 'Gratis para Linux, Mac y Windows.'
    },
    outline: 'Esquema',
    sidebar: 'Barra lateral',
    sidebarDescription: 'Dónde mostrar el esquema. Si usas Notebook Navigator, elige “Derecha”.',
    left: 'Izquierda',
    right: 'Derecha',
    emptySlide: 'Diapositiva sin título',
    fields: {
        text: 'Texto',
        numbered: ({ name, number }: { name: string; number: string }) => `${name} ${number}`,
        names: {
            title: 'Título',
            body: 'Cuerpo',
            eyebrow: 'Antetítulo',
            heading: 'Encabezado',
            subtitle: 'Subtítulo',
            caption: 'Pie de foto',
            quote: 'Cita',
            attribution: 'Atribución',
            code: 'Código',
            label: 'Etiqueta',
            footer: 'Pie de página',
            number: 'Número'
        }
    },
    images: {
        show: 'Mostrar imágenes',
        description: 'Muestra hasta cinco imágenes bajo la miniatura de cada diapositiva en el editor.',
        preview: 'Imagen de la diapositiva'
    },
    notes: { label: 'Notas del presentador', placeholder: 'Notas' },
    clipboard: { copyText: 'Copiar', copyFailed: 'No se pudo copiar el texto.' },
    presentations: {
        new: 'Nueva presentación',
        name: 'Nombre',
        folder: 'Carpeta',
        theme: 'Tema',
        included: 'Incluido',
        root: 'Carpeta de la bóveda',
        untitled: 'Presentación sin título',
        create: 'Crear',
        creating: 'Creando…',
        cancel: 'Cancelar',
        invalidName: 'Escribe un nombre sin barras ni caracteres reservados.',
        exists: 'Ya existe un archivo o una carpeta con este nombre. Escribe otro nombre.',
        insidePresentation: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint no puede crear una presentación dentro de “${presentation}”. Elige una carpeta fuera de “${presentation}”.`,
        nested: ({ presentation, outer }: { presentation: string; outer: string }) =>
            `MarkdownPoint no puede abrir “${presentation}” mientras está dentro de “${outer}”. Saca la carpeta “${presentation}” de “${outer}” y después ábrela.`,
        failed: 'No se pudo crear la presentación. Inténtalo de nuevo.',
        openFailed: 'MarkdownPoint creó la presentación, pero no pudo abrirla. Abre slides.md en su carpeta.',
        openChanged: 'La presentación cambió antes de que MarkdownPoint pudiera abrirla. Inténtalo de nuevo.',
        handoffFailed: 'No se pudo guardar la presentación y abrirla en MarkdownPoint. Inténtalo de nuevo.',
        themeChanged:
            'No se pudo crear una presentación a partir del tema elegido. Vuelve a abrir este cuadro de diálogo y elige el tema de nuevo.',
        newerFormat: ({ version }: { version: string }) =>
            `Esta presentación usa un formato de MarkdownPoint más reciente, la versión ${version}. Actualiza el plugin MarkdownPoint para abrirla como presentación.`,
        unreadableFile: ({ file, presentation }: { file: string; presentation: string }) =>
            `MarkdownPoint no puede leer “${file}” en “${presentation}”. Abre la presentación en la app MarkdownPoint para ver qué hay que corregir.`,
        unreadable: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint no puede leer la presentación de “${presentation}”. Ábrela en la app MarkdownPoint para ver qué hay que corregir.`
    },
    slides: {
        new: 'Añadir diapositiva',
        shortcut: 'Atajo',
        noShortcut: 'Ninguno',
        shortcutHint: 'Pulsa el atajo de una disposición para elegirla. Haz clic derecho en una disposición para asignarle un atajo.',
        shortcutFailed: 'No se pudo guardar el atajo.',
        layoutShortcutLabel: ({ name, digit }: { name: string; digit: string | null }) => (digit ? `${name}, atajo ${digit}` : name),
        layoutsUnavailable:
            'MarkdownPoint no pudo leer las disposiciones de esta presentación. Ábrela en la app MarkdownPoint para ver qué hay que corregir.',
        noLayouts: 'El tema de esta presentación no tiene disposiciones. En la app MarkdownPoint, edita el tema y añade una disposición.',
        layoutChanged: 'La disposición cambió antes de que MarkdownPoint pudiera añadir la diapositiva. Inténtalo de nuevo.',
        newFailed: 'La presentación cambió antes de que MarkdownPoint pudiera añadir la diapositiva. Inténtalo de nuevo.',
        actions: 'Acciones de diapositiva',
        copy: 'Copiar diapositiva',
        cut: 'Cortar diapositiva',
        cutChanged:
            'La presentación cambió antes de que MarkdownPoint pudiera cortar las diapositivas. Están en el portapapeles y siguen en la presentación.',
        cutFailed: 'No se pudieron cortar las diapositivas. Están en el portapapeles y siguen en la presentación.',
        paste: 'Pegar diapositiva',
        pasteEmpty: 'Copia primero una diapositiva en Obsidian.',
        pasteNoLayouts: ({ layouts }: { layouts: string }) =>
            `MarkdownPoint no puede pegar las diapositivas porque el tema de esta presentación no tiene disposiciones. Las diapositivas usan ${layouts}. En la app MarkdownPoint, edita el tema y añade una disposición.`,
        pasteLayoutName: ({ name }: { name: string }) => `“${name}”`,
        pasteInApp:
            'MarkdownPoint no puede hacer los cambios que estas diapositivas necesitan para esta presentación. Cópialas y pégalas en la app MarkdownPoint.',
        pasteVault: 'Estas diapositivas son de otra bóveda. Cópialas y pégalas en la app MarkdownPoint.',
        pasteChanged: 'La presentación cambió antes de que MarkdownPoint pudiera pegar las diapositivas. Inténtalo de nuevo.',
        pasteFailed: 'No se pudieron pegar las diapositivas.',
        copyFailed: 'No se pudieron copiar las diapositivas.',
        copyUnavailable:
            'MarkdownPoint no pudo leer los archivos de esta presentación. Ábrela en la app MarkdownPoint para ver qué hay que corregir.',
        copyChanged: 'La presentación cambió antes de que MarkdownPoint pudiera copiar las diapositivas. Inténtalo de nuevo.',
        copyNewer:
            'Esta presentación usa un formato de MarkdownPoint más reciente. Actualiza el plugin MarkdownPoint para copiar o cortar sus diapositivas.',
        delete: 'Eliminar diapositiva',
        deleteFailed: 'No se pudieron eliminar las diapositivas.',
        recoveryUnavailable:
            'MarkdownPoint no puede añadir ni quitar diapositivas porque no pudo leer las copias que guarda en este dispositivo para deshacer. Reinicia Obsidian para intentarlo de nuevo.',
        saveFailed: 'No se pudo guardar la presentación.',
        retry: 'Reintentar',
        empty: 'No hay diapositivas'
    },
    commands: {
        newPresentation: 'Nueva presentación…',
        openInMarkdownPoint: 'Abrir en MarkdownPoint',
        newSlide: 'Añadir diapositiva…',
        focusOutline: 'Fijar el foco en el esquema',
        focusEditor: 'Fijar el foco en el editor',
        moveSlidesUp: 'Subir diapositiva',
        moveSlidesDown: 'Bajar diapositiva',
        foldAllNotes: 'Colapsar todas las notas del presentador',
        unfoldAllNotes: 'Expandir todas las notas del presentador'
    },
    whatsNew: {
        title: 'Novedades de MarkdownPoint',
        version: ({ version }: { version: string }) => `Versión ${version}`,
        new: 'Nuevo',
        improved: 'Mejorado',
        changed: 'Cambiado',
        fixed: 'Corregido',
        none: 'Mejoras de estabilidad y correcciones de errores.',
        close: 'Cerrar',
        section: 'Notas de la versión',
        setting: ({ version }: { version: string }) => `Novedades de MarkdownPoint ${version}`,
        view: 'Ver las notas de la versión',
        showOnUpdate: 'Mostrar las notas de la versión tras una actualización'
    }
};
