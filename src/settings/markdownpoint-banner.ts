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

import { setIcon, type Setting, type SettingDefinitionGroup } from 'obsidian';
import { uiText } from '../ui-text.ts';
import { MARKDOWNPOINT_BANNER_ICON, NOTEBOOK_NAVIGATOR_BANNER_ICON } from './markdownpoint-banner-icons.ts';

function renderProductLine(copy: HTMLElement, sentence: string, app: string, isNavigator: boolean): void {
    const line = copy.createSpan();
    const [before, after] = sentence.split('{app}');
    line.appendText(before ?? '');
    // Keep the product name and any trailing icon together in right-to-left translations.
    const product = line.createSpan({ cls: 'markdownpoint-banner-product', attr: { dir: 'ltr' } });
    const name = product.createSpan({ cls: 'markdownpoint-banner-name', text: app });
    if (isNavigator) {
        name.addClass('markdownpoint-banner-navigator-name');
    } else {
        setIcon(product.createSpan({ cls: 'markdownpoint-banner-link-icon', attr: { 'aria-hidden': 'true' } }), 'lucide-external-link');
    }
    line.appendText(after ?? '');
}

// Notebook Navigator's MarkdownPoint banner, with the same words, icons and styles.
function renderBannerRow(setting: Setting): () => void {
    setting.settingEl.addClass('markdownpoint-banner-setting');
    const banner = setting.settingEl.createDiv({ cls: 'markdownpoint-banner' });
    const link = banner.createEl('a', {
        cls: 'markdownpoint-banner-strip',
        href: 'https://markdownpoint.com',
        attr: { target: '_blank', rel: 'noopener noreferrer' }
    });

    const icons = link.createSpan({ cls: 'markdownpoint-banner-visual', attr: { 'aria-hidden': 'true' } });
    icons.createEl('img', { cls: 'markdownpoint-banner-notebook', attr: { src: NOTEBOOK_NAVIGATOR_BANNER_ICON, alt: '' } });
    icons.createEl('img', { cls: 'markdownpoint-banner-app', attr: { src: MARKDOWNPOINT_BANNER_ICON, alt: '' } });

    const text = uiText.banner;
    const copy = link.createSpan({ cls: 'markdownpoint-banner-copy' });
    renderProductLine(copy, text.notes, 'Notebook Navigator', true);
    renderProductLine(copy, text.slides, uiText.name, false);
    copy.createSpan({ cls: 'markdownpoint-banner-platforms', text: text.platforms });

    // Obsidian reuses this row and clears only its controls. Remove the custom content before the next render.
    return () => banner.remove();
}

export function createMarkdownPointBanner(): SettingDefinitionGroup {
    return {
        type: 'group',
        cls: 'markdownpoint-banner-group',
        items: [{ name: uiText.name, searchable: false, render: renderBannerRow }]
    };
}
