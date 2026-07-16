![Facet Icons](assets/cover.png)

# Facet Icons

Add custom **emojis** and **Lucide icons** to your Obsidian notes — above the title, in the file explorer, and in tab headers. A clean, Notion-style icon picker built to feel native to Obsidian.

Icons are stored in the note's frontmatter, so they travel with your notes and stay readable in plain text.

## Features

- 🎨 **Big icon above the note title**, like Notion — click it to change, hover to add.
- 🗂️ **Icons in the file explorer** next to the file name.
- 🔖 **Icons in tab headers**.
- 😀 **Full emoji set** (~1,850 emojis) with real keyword search.
- ✨ **All Lucide icons** that Obsidian ships with, searchable by name.
- 💾 **Stored in frontmatter** (`icon: 🚀` or `icon: lucide-rocket`) — no hidden database.
- 🧭 **Command & context menu** entries for the file explorer and tabs.
- 🙈 **Optionally hide the icon property** from the Properties view so it doesn't clutter the page.
- 🌍 **Localized UI** that follows Obsidian's / your system language (23 languages included, falling back to English).
- 📱 Works on desktop and mobile.

## Usage

There are several ways to set an icon:

- **Click the icon area above the note title** (hover over the title to reveal the “Add icon” button).
- **Right-click a file** in the file explorer or a tab header → **Add icon / Change icon**.
- **Command palette** → **Facet Icons: Open icon picker for current note**.

In the picker you can switch between the **Emoji** and **Icons** tabs, search by keyword, and remove the current icon.

### Frontmatter

Icons are saved to a frontmatter property (default key: `icon`):

```yaml
---
icon: 🚀
---
```

```yaml
---
icon: lucide-rocket
---
```

You can type these by hand too — both native emoji characters and Lucide icon ids (e.g. `lucide-star`) are supported.

## Settings

| Setting | Description |
| --- | --- |
| **Frontmatter property key** | Which frontmatter property stores the icon (default `icon`). |
| **Migrate existing notes when the key changes** | When enabled, renaming the key rewrites the property in every note that uses the old key (icon values are preserved). Shows how many notes would be affected. Off by default. |
| **Icon size** | Size of the icon shown above the note title (32–64 px). |
| **Show “Add icon” button on hover only** | Keeps the “Add icon” button hidden until you hover over the title area (desktop only). |
| **Show icons in file explorer** | Toggles the icons in the file explorer sidebar. |
| **Show icons in tab headers** | Toggles the icons in tab headers. |
| **Hide icon property on the page** | Hides the icon property from the note's Properties view (the value is kept, just not displayed). |

## Localization

The interface language follows, in order:

1. Obsidian's UI language (Settings → About → Language),
2. your browser / OS locale,
3. English as the fallback.

**23 languages** are bundled: English, Russian, Ukrainian, German, French, Spanish, Italian, Portuguese, Brazilian Portuguese, Dutch, Polish, Czech, Swedish, Danish, Norwegian, Finnish, Turkish, Arabic, Indonesian, Simplified Chinese, Traditional Chinese, Japanese, and Korean. Any other Obsidian language falls back to English.

Each language lives in its own module under [`src/locales/`](src/locales). Plurals are handled per-language via `Intl.PluralRules` (CLDR), so counts read naturally in every language. To add or improve a translation, copy `src/locales/en.ts`, translate the strings, and register it in `src/locales/index.ts` — any missing key automatically falls back to English. Contributions welcome!

## Installation

### Manual

1. Download `main.js`, `manifest.json`, and `styles.css` from the latest release.
2. Copy them into your vault under `.obsidian/plugins/facet-icons/`.
3. Reload Obsidian and enable **Facet Icons** in **Settings → Community plugins**.

### From source

```bash
bun install
bun run build
```

The build outputs `main.js` in the project root. Use `bun run dev` for a watch build.

## Credits

- Icons rendered with [Lucide](https://lucide.dev/), bundled in Obsidian.
- Emoji dataset based on the open [emoji-mart](https://github.com/missive/emoji-mart) data.

## License

[MIT](LICENSE) © Supasaito
