![Facet Icons](assets/cover.png)

# Facet Icons

Add custom **emojis** and **Lucide icons** to your Obsidian notes — above the title, in the file explorer, and in tab headers. A clean, Notion-style icon picker built to feel native to Obsidian.

Icons are stored in the note's frontmatter, so they travel with your notes and stay readable in plain text.

## Features

- 🎨 **Big icon above the note title**, like Notion — click it to change, hover to add.
- 🗂️ **Icons in the file explorer** next to file and folder names.
- 📁 **Custom folder icons**, set from the folder's right-click menu.
- 🔖 **Icons in tab headers**.
- 😀 **Full emoji set** (~1,850 emojis) with real keyword search.
- ✨ **All Lucide icons** that Obsidian ships with, searchable by name.
- 💾 **Stored in frontmatter** (`icon: 🚀` or `icon: lucide-rocket`) — no hidden database.
- 🏷️ **Custom icons for frontmatter properties**, set per folder — right-click a property's icon to choose one.
- 🧭 **Command & context menu** entries for the file explorer and tabs.
- 🙈 **Optionally hide the icon property** from the Properties view so it doesn't clutter the page.
- 🌍 **Localized UI** that follows Obsidian's / your system language (23 languages included, falling back to English).
- 📱 Works on desktop and mobile.

## Usage

There are several ways to set an icon:

- **Click the icon area above the note title** (hover over the title to reveal the “Add icon” button).
- **Right-click a file** in the file explorer or a tab header → **Add icon / Change icon** (right-click a **folder** for its own icon).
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

## Folder icons

Folders can have their own icon too, shown next to the folder name in the file explorer.

- **Right-click a folder** in the file explorer → **Add / Change / Remove folder icon** → pick an emoji or Lucide icon.

A folder's icon is stored in that folder's own hidden `.facet-settings.yaml`, so it travels with the folder when you move or rename it:

```yaml
folder:
  icon: 📁
```

Folder icons follow the same **Show icons in file explorer** setting as file icons.

## Property icons

Separately from the note icon, you can give **frontmatter properties** their own icons — the little icon shown next to a property key in the Properties panel. This is scoped **per folder**, so e.g. every note in a folder can show 👤 next to `author` and ⭐ next to `rating`.

- **Right-click a property's icon** in the Properties panel → **Add / Change / Remove property icon** → pick an emoji or Lucide icon. (Left-click still opens Obsidian's native property-type menu.)
- On **mobile**, **long-press** the property's icon to open the same menu (a short tap keeps Obsidian's native property-type menu).

Mappings are stored in a hidden, hand-editable `.facet-settings.yaml` inside the folder — plain text, no database, and it travels with the folder:

```yaml
propertyIcons:
  author: 👤
  rating: ⭐
  published: lucide-calendar
```

By default a folder **inherits** property icons from its parent folders (a deeper folder overrides them, and the vault root acts as a global default). Turn this off in settings to apply only the note's nearest folder. Values use the same vocabulary as the note icon: a native emoji or a `lucide-*` id.

> The file is namespaced under `propertyIcons`, leaving room for other `facet-*` plugins to store their own per-folder settings in the same file without conflict.

## Settings

| Setting | Description |
| --- | --- |
| **Frontmatter property key** | Which frontmatter property stores the icon (default `icon`). |
| **Migrate existing notes when the key changes** | When enabled, renaming the key rewrites the property in every note that uses the old key (icon values are preserved). Shows how many notes would be affected. Off by default. |
| **Icon size** | Size of the icon shown above the note title (32–64 px). |
| **Show “Add icon” button on hover only** | Keeps the “Add icon” button hidden until you hover over the title area (desktop only). |
| **Show icons in file explorer** | Toggles the note and folder icons in the file explorer sidebar. |
| **Show icons in tab headers** | Toggles the icons in tab headers. |
| **Hide icon property on the page** | Hides the icon property from the note's Properties view (the value is kept, just not displayed). |
| **Show custom property icons** | Toggles the per-folder icons shown next to frontmatter property keys. |
| **Inherit property icons from parent folders** | When enabled, a folder inherits property icons from its parents (deeper folders override; vault root is the global default). When off, only the note's nearest folder applies. |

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
