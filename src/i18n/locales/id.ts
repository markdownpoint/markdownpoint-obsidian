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

export const id: Translations = {
    name: 'MarkdownPoint',
    banner: {
        notes: '{app} untuk catatan Anda.',
        slides: '{app} untuk slide Anda.',
        platforms: 'Gratis untuk Linux, Mac, dan Windows.'
    },
    outline: 'Kerangka',
    sidebar: 'Bilah samping',
    sidebarDescription: 'Tempat kerangka ditampilkan. Jika menggunakan Notebook Navigator, pilih “Kanan”.',
    left: 'Kiri',
    right: 'Kanan',
    emptySlide: 'Slide tanpa judul',
    fields: {
        text: 'Teks',
        numbered: ({ name, number }: { name: string; number: string }) => `${name} ${number}`,
        names: {
            title: 'Judul',
            body: 'Isi',
            eyebrow: 'Judul kecil',
            heading: 'Tajuk',
            subtitle: 'Subjudul',
            caption: 'Keterangan',
            quote: 'Kutipan',
            attribution: 'Atribusi',
            code: 'Kode',
            label: 'Label',
            footer: 'Footer',
            number: 'Angka'
        }
    },
    images: {
        show: 'Tampilkan gambar',
        description: 'Tampilkan hingga lima gambar di bawah thumbnail setiap slide di pengubah.',
        preview: 'Gambar slide'
    },
    notes: { label: 'Catatan penyaji', placeholder: 'Catatan' },
    clipboard: { copyText: 'Salin', copyFailed: 'Tidak dapat menyalin teks.' },
    presentations: {
        new: 'Presentasi baru',
        name: 'Nama',
        folder: 'Folder',
        theme: 'Tema',
        included: 'Bawaan',
        root: 'Folder vault',
        untitled: 'Presentasi tanpa judul',
        create: 'Buat',
        creating: 'Membuat…',
        cancel: 'Batal',
        invalidName: 'Masukkan nama tanpa garis miring atau karakter yang tidak diizinkan.',
        exists: 'Berkas atau folder dengan nama ini sudah ada. Masukkan nama lain.',
        insidePresentation: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint tidak dapat membuat presentasi di dalam “${presentation}”. Pilih folder di luar “${presentation}”.`,
        nested: ({ presentation, outer }: { presentation: string; outer: string }) =>
            `MarkdownPoint tidak dapat membuka “${presentation}” selama berada di dalam “${outer}”. Pindahkan folder “${presentation}” ke luar “${outer}”, lalu buka presentasinya.`,
        failed: 'Tidak dapat membuat presentasi. Coba lagi.',
        openFailed: 'MarkdownPoint telah membuat presentasi, tetapi tidak dapat membukanya. Buka slides.md di foldernya.',
        openChanged: 'Presentasi berubah sebelum MarkdownPoint dapat membukanya. Coba lagi.',
        handoffFailed: 'Tidak dapat menyimpan presentasi dan membukanya di MarkdownPoint. Coba lagi.',
        themeChanged: 'Tidak dapat membuat presentasi dari tema yang dipilih. Buka kembali dialog ini dan pilih temanya lagi.',
        newerFormat: ({ version }: { version: string }) =>
            `Presentasi ini menggunakan format MarkdownPoint yang lebih baru, versi ${version}. Perbarui plugin MarkdownPoint untuk membukanya sebagai presentasi.`,
        unreadableFile: ({ file, presentation }: { file: string; presentation: string }) =>
            `MarkdownPoint tidak dapat membaca “${file}” di “${presentation}”. Buka presentasinya di aplikasi MarkdownPoint untuk melihat apa yang perlu diperbaiki.`,
        unreadable: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint tidak dapat membaca presentasi di “${presentation}”. Buka presentasinya di aplikasi MarkdownPoint untuk melihat apa yang perlu diperbaiki.`
    },
    slides: {
        new: 'Tambahkan slide',
        shortcut: 'Pintasan',
        noShortcut: 'Tidak ada',
        shortcutHint: 'Tekan pintasan tata letak untuk memilihnya. Klik kanan tata letak untuk menetapkan pintasan.',
        shortcutFailed: 'Tidak dapat menyimpan pintasan.',
        layoutShortcutLabel: ({ name, digit }: { name: string; digit: string | null }) => (digit ? `${name}, pintasan ${digit}` : name),
        layoutsUnavailable:
            'MarkdownPoint tidak dapat membaca tata letak presentasi ini. Buka presentasinya di aplikasi MarkdownPoint untuk melihat apa yang perlu diperbaiki.',
        noLayouts: 'Tema presentasi ini tidak memiliki tata letak. Di aplikasi MarkdownPoint, edit tema dan tambahkan tata letak.',
        layoutChanged: 'Tata letak berubah sebelum MarkdownPoint dapat menambahkan slide. Coba lagi.',
        newFailed: 'Presentasi berubah sebelum MarkdownPoint dapat menambahkan slide. Coba lagi.',
        actions: 'Tindakan slide',
        copy: 'Salin slide',
        cut: 'Potong slide',
        cutChanged: 'Presentasi berubah sebelum MarkdownPoint dapat memotong slide. Slide ada di papan klip dan masih ada di presentasi.',
        cutFailed: 'Tidak dapat memotong slide. Slide ada di papan klip dan masih ada di presentasi.',
        paste: 'Tempel slide',
        pasteEmpty: 'Salin slide di Obsidian terlebih dahulu.',
        pasteNoLayouts: ({ layouts }: { layouts: string }) =>
            `MarkdownPoint tidak dapat menempelkan slide karena tema presentasi ini tidak memiliki tata letak. Slide tersebut menggunakan ${layouts}. Di aplikasi MarkdownPoint, edit tema dan tambahkan tata letak.`,
        pasteLayoutName: ({ name }: { name: string }) => `“${name}”`,
        pasteInApp:
            'MarkdownPoint tidak dapat melakukan perubahan yang dibutuhkan slide ini untuk presentasi ini. Salin dan tempel slide di aplikasi MarkdownPoint.',
        pasteVault: 'Slide ini berasal dari vault lain. Salin dan tempel slide di aplikasi MarkdownPoint.',
        pasteChanged: 'Presentasi berubah sebelum MarkdownPoint dapat menempelkan slide. Coba lagi.',
        pasteFailed: 'Tidak dapat menempelkan slide.',
        copyFailed: 'Tidak dapat menyalin slide.',
        copyUnavailable:
            'MarkdownPoint tidak dapat membaca file presentasi ini. Buka presentasinya di aplikasi MarkdownPoint untuk melihat apa yang perlu diperbaiki.',
        copyChanged: 'Presentasi berubah sebelum MarkdownPoint dapat menyalin slide. Coba lagi.',
        copyNewer:
            'Presentasi ini menggunakan format MarkdownPoint yang lebih baru. Perbarui plugin MarkdownPoint untuk menyalin atau memotong slide di dalamnya.',
        delete: 'Hapus slide',
        deleteFailed: 'Tidak dapat menghapus slide.',
        recoveryUnavailable:
            'MarkdownPoint tidak dapat menambahkan atau menghapus slide karena gagal membaca salinan yang disimpannya di perangkat ini untuk mengurungkan perubahan. Mulai ulang Obsidian, lalu coba lagi.',
        saveFailed: 'Tidak dapat menyimpan presentasi.',
        retry: 'Coba lagi',
        empty: 'Tidak ada slide'
    },
    commands: {
        newPresentation: 'Presentasi baru…',
        openInMarkdownPoint: 'Buka di MarkdownPoint',
        newSlide: 'Tambahkan slide…',
        focusOutline: 'Fokus ke kerangka',
        focusEditor: 'Fokus ke pengubah',
        moveSlidesUp: 'Pindahkan slide ke atas',
        moveSlidesDown: 'Pindahkan slide ke bawah',
        foldAllNotes: 'Lipat semua catatan penyaji',
        unfoldAllNotes: 'Bentangkan semua catatan penyaji'
    },
    whatsNew: {
        title: 'Yang baru di MarkdownPoint',
        version: ({ version }: { version: string }) => `Versi ${version}`,
        new: 'Baru',
        improved: 'Ditingkatkan',
        changed: 'Diubah',
        fixed: 'Diperbaiki',
        none: 'Peningkatan stabilitas dan perbaikan bug.',
        close: 'Tutup',
        section: 'Catatan rilis',
        setting: ({ version }: { version: string }) => `Yang baru di MarkdownPoint ${version}`,
        view: 'Lihat catatan rilis',
        showOnUpdate: 'Tampilkan catatan rilis setelah pembaruan'
    }
};
