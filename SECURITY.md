# Security policy

## Reporting a vulnerability

Please report security issues privately through GitHub’s [security advisory form](https://github.com/markdownpoint/markdownpoint-obsidian/security/advisories/new) rather than opening a public issue.

## What this plugin does with your data

- **Nothing leaves your device.** The plugin makes no network requests. There is no telemetry, no analytics, and no server belonging to this plugin.
- **Presentations stay in your vault.** The plugin reads and writes a presentation’s `slides.md`, `presentation.mdpoint`, theme files, and media through Obsidian’s vault API. When you create a presentation or paste slides, the plugin adds files to the presentation’s folder.
- **Some data stays on this device.** In Obsidian’s local storage for the vault, the plugin saves where its sidebar is, which presenter notes are open, the latest version it has shown or skipped release notes for, whether the outline still needs to open by itself, an ID for this vault, and a fingerprint of the slides you last cut. The plugin also saves that version with its settings in the vault. Those settings sync wherever the vault’s settings do. When you add, delete, or paste slides, the plugin saves a copy of their data from `presentation.mdpoint` in this device’s IndexedDB storage. The plugin uses that copy for undo and redo, and the data isn’t lost if a save fails.
- **The settings banner links to the desktop app’s website.** When you select the banner at the top of the settings, `https://markdownpoint.com` opens in your browser.
- **Copying slides uses the system clipboard.** When you copy or cut slides, the plugin puts their text and presentation data on the clipboard. Other apps can read the clipboard too. When you paste slides, the plugin reads them from the clipboard.

## What the plugin opens and runs

- **Open in MarkdownPoint** saves the presentation, then asks your operating system to open `presentation.mdpoint` with the app associated with that file type.
- The plugin doesn’t run code from your vault or the clipboard. Before it writes anything, it checks that pasted slides are valid presentation data.
