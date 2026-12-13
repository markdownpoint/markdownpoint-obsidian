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

export const ko: Translations = {
    name: 'MarkdownPoint',
    banner: {
        notes: '노트에는 {app}.',
        slides: '슬라이드에는 {app}.',
        platforms: 'Linux, Mac, Windows에서 무료예요.'
    },
    outline: '개요',
    sidebar: '사이드바',
    sidebarDescription: '개요를 표시할 위치입니다. Notebook Navigator를 사용하는 경우 ‘오른쪽’을 선택하세요.',
    left: '왼쪽',
    right: '오른쪽',
    emptySlide: '제목 없는 슬라이드',
    fields: {
        text: '텍스트',
        numbered: ({ name, number }: { name: string; number: string }) => `${name} ${number}`,
        names: {
            title: '제목',
            body: '본문',
            eyebrow: '어깨제목',
            heading: '머리말',
            subtitle: '부제',
            caption: '설명',
            quote: '인용',
            attribution: '말한 사람',
            code: '코드',
            label: '레이블',
            footer: '꼬리말',
            number: '번호'
        }
    },
    images: {
        show: '이미지 표시',
        description: '편집기에서 각 슬라이드의 썸네일 아래에 이미지를 최대 5개까지 표시합니다.',
        preview: '슬라이드 이미지'
    },
    notes: { label: '발표자 메모', placeholder: '메모' },
    clipboard: { copyText: '복사', copyFailed: '텍스트를 복사하지 못했습니다.' },
    presentations: {
        new: '새 프레젠테이션',
        name: '이름',
        folder: '폴더',
        theme: '테마',
        included: '기본 제공',
        root: '보관함 최상위 폴더',
        untitled: '제목 없는 프레젠테이션',
        create: '생성',
        creating: '생성 중…',
        cancel: '취소',
        invalidName: '슬래시나 예약 문자가 없는 이름을 입력하세요.',
        exists: '같은 이름의 파일이나 폴더가 이미 존재합니다. 다른 이름을 입력하세요.',
        insidePresentation: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint는 ‘${presentation}’ 안에 프레젠테이션을 만들 수 없습니다. ‘${presentation}’ 밖에 있는 폴더를 선택하세요.`,
        nested: ({ presentation, outer }: { presentation: string; outer: string }) =>
            `MarkdownPoint는 ‘${outer}’ 안에 있는 ‘${presentation}’ 프레젠테이션을 열 수 없습니다. ‘${presentation}’ 폴더를 ‘${outer}’ 밖으로 이동한 다음 여세요.`,
        failed: '프레젠테이션을 생성하지 못했습니다. 다시 시도하세요.',
        openFailed: 'MarkdownPoint가 프레젠테이션을 생성했지만 열지 못했습니다. 해당 폴더에서 slides.md를 여세요.',
        openChanged: 'MarkdownPoint가 열기 전에 프레젠테이션이 변경되었습니다. 다시 시도하세요.',
        handoffFailed: '프레젠테이션을 저장하고 MarkdownPoint에서 열지 못했습니다. 다시 시도하세요.',
        themeChanged: '선택한 테마로 프레젠테이션을 생성하지 못했습니다. 이 대화 상자를 다시 열고 테마를 다시 선택하세요.',
        newerFormat: ({ version }: { version: string }) =>
            `이 프레젠테이션은 더 새로운 버전 ${version}의 MarkdownPoint 포맷을 사용합니다. 프레젠테이션으로 열려면 MarkdownPoint 플러그인을 업데이트하세요.`,
        unreadableFile: ({ file, presentation }: { file: string; presentation: string }) =>
            `MarkdownPoint는 ‘${presentation}’ 안에 있는 ‘${file}’ 파일을 읽을 수 없습니다. 수정할 부분을 확인하려면 MarkdownPoint 앱에서 프레젠테이션을 여세요.`,
        unreadable: ({ presentation }: { presentation: string }) =>
            `MarkdownPoint는 ‘${presentation}’ 안에 있는 프레젠테이션을 읽을 수 없습니다. 수정할 부분을 확인하려면 MarkdownPoint 앱에서 여세요.`
    },
    slides: {
        new: '슬라이드 추가',
        shortcut: '단축키',
        noShortcut: '없음',
        shortcutHint: '레이아웃의 단축키를 눌러 선택하세요. 단축키를 지정하려면 레이아웃을 오른쪽 클릭하세요.',
        shortcutFailed: '단축키를 저장하지 못했습니다.',
        layoutShortcutLabel: ({ name, digit }: { name: string; digit: string | null }) => (digit ? `${name}, 단축키 ${digit}` : name),
        layoutsUnavailable:
            'MarkdownPoint가 이 프레젠테이션의 레이아웃을 읽지 못했습니다. 수정할 부분을 확인하려면 MarkdownPoint 앱에서 여세요.',
        noLayouts: '이 프레젠테이션의 테마에 레이아웃이 없습니다. MarkdownPoint 앱에서 테마를 편집하여 레이아웃을 추가하세요.',
        layoutChanged: 'MarkdownPoint가 슬라이드를 추가하기 전에 레이아웃이 변경되었습니다. 다시 시도하세요.',
        newFailed: 'MarkdownPoint가 슬라이드를 추가하기 전에 프레젠테이션이 변경되었습니다. 다시 시도하세요.',
        actions: '슬라이드 동작',
        copy: '슬라이드 복사',
        cut: '슬라이드 잘라내기',
        cutChanged:
            'MarkdownPoint가 슬라이드를 잘라내기 전에 프레젠테이션이 변경되었습니다. 슬라이드는 클립보드에 있고 프레젠테이션에도 그대로 남아 있습니다.',
        cutFailed: '슬라이드를 잘라내지 못했습니다. 슬라이드는 클립보드에 있고 프레젠테이션에도 그대로 남아 있습니다.',
        paste: '슬라이드 붙여넣기',
        pasteEmpty: '먼저 Obsidian에서 슬라이드를 복사하세요.',
        pasteNoLayouts: ({ layouts }: { layouts: string }) =>
            `MarkdownPoint는 이 프레젠테이션의 테마에 레이아웃이 없어 슬라이드를 붙여넣을 수 없습니다. 슬라이드는 ${layouts} 레이아웃을 사용합니다. MarkdownPoint 앱에서 테마를 편집하여 레이아웃을 추가하세요.`,
        pasteLayoutName: ({ name }: { name: string }) => `‘${name}’`,
        pasteInApp:
            'MarkdownPoint는 붙여넣을 슬라이드를 이 프레젠테이션에 맞게 변경할 수 없습니다. MarkdownPoint 앱에서 복사하여 붙여넣으세요.',
        pasteVault: '다른 보관함의 슬라이드입니다. MarkdownPoint 앱에서 복사하여 붙여넣으세요.',
        pasteChanged: 'MarkdownPoint가 슬라이드를 붙여넣기 전에 프레젠테이션이 변경되었습니다. 다시 시도하세요.',
        pasteFailed: '슬라이드를 붙여넣지 못했습니다.',
        copyFailed: '슬라이드를 복사하지 못했습니다.',
        copyUnavailable: 'MarkdownPoint가 이 프레젠테이션의 파일을 읽지 못했습니다. 수정할 부분을 확인하려면 MarkdownPoint 앱에서 여세요.',
        copyChanged: 'MarkdownPoint가 슬라이드를 복사하기 전에 프레젠테이션이 변경되었습니다. 다시 시도하세요.',
        copyNewer:
            '이 프레젠테이션은 더 새로운 MarkdownPoint 포맷을 사용합니다. 슬라이드를 복사하거나 잘라내려면 MarkdownPoint 플러그인을 업데이트하세요.',
        delete: '슬라이드 삭제',
        deleteFailed: '슬라이드를 삭제하지 못했습니다.',
        recoveryUnavailable:
            'MarkdownPoint는 실행 취소를 위해 이 기기에 저장하는 복사본을 읽지 못해 슬라이드를 추가하거나 삭제할 수 없습니다. 다시 시도하려면 Obsidian을 재시작하세요.',
        saveFailed: '프레젠테이션을 저장하지 못했습니다.',
        retry: '재시도',
        empty: '슬라이드 없음'
    },
    commands: {
        newPresentation: '새 프레젠테이션…',
        openInMarkdownPoint: 'MarkdownPoint에서 열기',
        newSlide: '슬라이드 추가…',
        focusOutline: '개요에 포커스',
        focusEditor: '편집기에 포커스',
        moveSlidesUp: '슬라이드 위로 이동',
        moveSlidesDown: '슬라이드 아래로 이동',
        foldAllNotes: '모든 발표자 메모 접기',
        unfoldAllNotes: '모든 발표자 메모 펼치기'
    },
    whatsNew: {
        title: 'MarkdownPoint의 새로운 기능',
        version: ({ version }: { version: string }) => `버전 ${version}`,
        new: '새 기능',
        improved: '개선',
        changed: '변경',
        fixed: '수정',
        none: '안정성 향상 및 버그 수정.',
        close: '닫기',
        section: '릴리스 노트',
        setting: ({ version }: { version: string }) => `MarkdownPoint ${version}의 새로운 기능`,
        view: '릴리스 노트 보기',
        showOnUpdate: '업데이트 후 릴리스 노트 표시'
    }
};
