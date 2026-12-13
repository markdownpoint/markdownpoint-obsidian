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

export const zhTW: Translations = {
    name: 'MarkdownPoint',
    banner: {
        notes: '寫筆記，用 {app}。',
        slides: '做投影片，用 {app}。',
        platforms: 'Linux、Mac 和 Windows 皆可免費使用。'
    },
    outline: '大綱',
    sidebar: '側邊欄',
    sidebarDescription: '大綱的顯示位置。使用 Notebook Navigator 時，請選擇「右側」。',
    left: '左側',
    right: '右側',
    emptySlide: '未命名投影片',
    fields: {
        text: '文字',
        numbered: ({ name, number }: { name: string; number: string }) => `${name} ${number}`,
        names: {
            title: '標題',
            body: '內文',
            eyebrow: '眉標',
            heading: '標頭',
            subtitle: '副標題',
            caption: '說明',
            quote: '引言',
            attribution: '出處',
            code: '程式碼',
            label: '標籤',
            footer: '頁尾',
            number: '數字'
        }
    },
    images: { show: '顯示圖片', description: '在編輯器中，於每張投影片的縮圖下方顯示最多五張圖片。', preview: '投影片圖片' },
    notes: { label: '簡報者附註', placeholder: '附註' },
    clipboard: { copyText: '複製', copyFailed: '無法複製文字。' },
    presentations: {
        new: '新增簡報',
        name: '名稱',
        folder: '資料夾',
        theme: '主題',
        included: '內建',
        root: '儲存庫的根目錄',
        untitled: '未命名簡報',
        create: '建立',
        creating: '正在建立…',
        cancel: '取消',
        invalidName: '請輸入不含斜線或保留字元的名稱。',
        exists: '已有同名的檔案或資料夾。請輸入其他名稱。',
        insidePresentation: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint 無法在「${presentation}」中建立簡報。請選擇「${presentation}」以外的資料夾。`,
        nested: ({ presentation, outer }: { presentation: string; outer: string }) =>
            `MarkdownPoint 無法開啟「${presentation}」，因為它位於「${outer}」中。請將「${presentation}」資料夾移出「${outer}」，然後再開啟。`,
        failed: '無法建立簡報。請再試一次。',
        openFailed: 'MarkdownPoint 已建立簡報，但無法開啟。請開啟其資料夾中的 slides.md。',
        openChanged: '簡報在 MarkdownPoint 開啟之前已變更。請再試一次。',
        handoffFailed: '無法儲存簡報並在 MarkdownPoint 中開啟。請再試一次。',
        themeChanged: '無法以所選主題建立簡報。請重新開啟此對話框並再次選擇主題。',
        newerFormat: ({ version }: { version: string }) =>
            `此簡報使用較新的 MarkdownPoint 格式，版本為 ${version}。請更新 MarkdownPoint 外掛程式，才能將其作為簡報開啟。`,
        unreadableFile: ({ file, presentation }: { file: string; presentation: string }) =>
            `MarkdownPoint 無法讀取「${presentation}」中的「${file}」。請在 MarkdownPoint 應用程式中開啟此簡報，查看需要修正的地方。`,
        unreadable: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint 無法讀取「${presentation}」中的簡報。請在 MarkdownPoint 應用程式中開啟它，查看需要修正的地方。`
    },
    slides: {
        new: '新增投影片',
        shortcut: '快速鍵',
        noShortcut: '無',
        shortcutHint: '按下佈局的快速鍵即可選擇該佈局。右鍵點擊佈局可指定快速鍵。',
        shortcutFailed: '無法儲存快速鍵。',
        layoutShortcutLabel: ({ name, digit }: { name: string; digit: string | null }) => (digit ? `${name}，快速鍵 ${digit}` : name),
        layoutsUnavailable: 'MarkdownPoint 無法讀取此簡報的佈局。請在 MarkdownPoint 應用程式中開啟此簡報，查看需要修正的地方。',
        noLayouts: '此簡報的主題沒有任何佈局。請在 MarkdownPoint 應用程式中編輯主題並新增一個佈局。',
        layoutChanged: '佈局在 MarkdownPoint 加入投影片之前已變更。請再試一次。',
        newFailed: '簡報在 MarkdownPoint 加入投影片之前已變更。請再試一次。',
        actions: '投影片動作',
        copy: '複製投影片',
        cut: '剪下投影片',
        cutChanged: '簡報在 MarkdownPoint 剪下投影片之前已變更。投影片已在剪貼簿中，且仍保留在簡報裡。',
        cutFailed: '無法剪下投影片。投影片已在剪貼簿中，且仍保留在簡報裡。',
        paste: '貼上投影片',
        pasteEmpty: '請先在 Obsidian 中複製投影片。',
        pasteNoLayouts: ({ layouts }: { layouts: string }) =>
            `MarkdownPoint 無法貼上這些投影片，因為此簡報的主題沒有任何佈局。這些投影片使用${layouts}佈局。請在 MarkdownPoint 應用程式中編輯主題並新增一個佈局。`,
        pasteLayoutName: ({ name }: { name: string }) => `「${name}」`,
        pasteInApp: 'MarkdownPoint 無法對這些投影片進行此簡報所需的變更。請在 MarkdownPoint 應用程式中複製並貼上。',
        pasteVault: '這些投影片來自另一個儲存庫。請在 MarkdownPoint 應用程式中複製並貼上。',
        pasteChanged: '簡報在 MarkdownPoint 貼上投影片之前已變更。請再試一次。',
        pasteFailed: '無法貼上投影片。',
        copyFailed: '無法複製投影片。',
        copyUnavailable: 'MarkdownPoint 無法讀取此簡報的檔案。請在 MarkdownPoint 應用程式中開啟此簡報，查看需要修正的地方。',
        copyChanged: '簡報在 MarkdownPoint 複製投影片之前已變更。請再試一次。',
        copyNewer: '此簡報使用較新的 MarkdownPoint 格式。請更新 MarkdownPoint 外掛程式，才能複製或剪下其中的投影片。',
        delete: '刪除投影片',
        deleteFailed: '無法刪除投影片。',
        recoveryUnavailable:
            'MarkdownPoint 無法新增或移除投影片，因為無法讀取它在此裝置上為復原功能儲存的副本。請重新啟動 Obsidian 後再試一次。',
        saveFailed: '無法儲存簡報。',
        retry: '重試',
        empty: '沒有投影片'
    },
    commands: {
        newPresentation: '新增簡報…',
        openInMarkdownPoint: '在 MarkdownPoint 中開啟',
        newSlide: '新增投影片…',
        focusOutline: '移至大綱',
        focusEditor: '移至編輯區',
        moveSlidesUp: '上移投影片',
        moveSlidesDown: '下移投影片',
        foldAllNotes: '收合所有簡報者附註',
        unfoldAllNotes: '展開所有簡報者附註'
    },
    whatsNew: {
        title: 'MarkdownPoint 的新功能',
        version: ({ version }: { version: string }) => `版本 ${version}`,
        new: '新增',
        improved: '改進',
        changed: '變更',
        fixed: '修正',
        none: '穩定性改進與錯誤修正。',
        close: '關閉',
        section: '發行記錄',
        setting: ({ version }: { version: string }) => `MarkdownPoint ${version} 的新功能`,
        view: '查看發行記錄',
        showOnUpdate: '更新後顯示發行記錄'
    }
};
