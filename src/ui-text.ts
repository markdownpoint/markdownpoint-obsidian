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

import { getLanguage } from 'obsidian';
import { getTranslations } from './i18n/index.ts';
import { markdownPointBannerText } from './i18n/markdownpoint-banner.ts';

export const uiText = getTranslations(getLanguage());
export const uiNumber = new Intl.NumberFormat(getLanguage(), { useGrouping: false });
export const uiDate = new Intl.DateTimeFormat(getLanguage(), { year: 'numeric', month: 'long', day: 'numeric' });
export const uiList = new Intl.ListFormat(getLanguage(), { style: 'long', type: 'conjunction' });
// The banner's text is copied with the banner from Notebook Navigator, in the same languages
export const uiBannerText = markdownPointBannerText[getLanguage()] ?? markdownPointBannerText.en!;
