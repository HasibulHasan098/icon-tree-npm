# icon-tree-animate

An offline-ready React library of **946 animated outline icons plus 651 duotone variants**, all as Lottie animations. Each icon is bundled with the package and lazy-loaded locally. After installation, rendering and icon search make no requests to an external icon API or host.

Use the component to render an icon in the `outline` or `duotone` style at a chosen size and color, with static, loop, click, or hover playback. The package supports React 18 and later and includes ESM, CommonJS, and TypeScript declaration outputs.

## Install

```bash
npm install icon-tree-animate
```

`react` and `react-dom` version 18 or later are peer dependencies. `lottie-react` is installed as a package dependency.

## Use from a CDN (no bundler)

The package ships a browser build in `dist-browser/` in two formats. Both read React from the global `React`, so load React and ReactDOM first; the library never ships a second copy of React.

### Script tag (UMD)

A quick drop-in. Every icon is inlined in one file (about 14 MB raw, under 1 MB gzipped), and it exposes `window.IconTreeAnimate`.

```html
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/HasibulHasan098/icon-tree-npm@v0.3.2/dist-browser/umd/icon-tree-animate.min.js"></script>
<script>
  const { Icon } = window.IconTreeAnimate;
  const root = ReactDOM.createRoot(document.getElementById("app"));
  root.render(React.createElement(Icon, { id: "heart", size: 48, color: "#e5484d", mode: "loop" }));
</script>
```

### ES modules (recommended)

Keeps lazy loading: each icon is fetched from `chunks/` only when it first renders, so a page downloads just the icons it uses.

```html
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script type="module">
  import { Icon } from "https://cdn.jsdelivr.net/gh/HasibulHasan098/icon-tree-npm@v0.3.2/dist-browser/esm/index.js";
  const root = ReactDOM.createRoot(document.getElementById("app"));
  root.render(React.createElement(Icon, { id: "heart", size: 48, color: "#e5484d", mode: "loop" }));
</script>
```

The ESM build uses relative imports for its icon chunks, so the CDN must serve the whole `dist-browser/esm/` directory. jsDelivr (GitHub tag or npm), unpkg, and cdnjs all do. The same files are also published to npm, so `https://cdn.jsdelivr.net/npm/icon-tree-animate@0.3.2/...` works once the release finishes npm processing.

### cdnjs

cdnjs is a curated catalog: a new library goes in through a pull request to [`cdnjs/packages`](https://github.com/cdnjs/packages) and is reviewed manually. The submission is open as [PR #2342](https://github.com/cdnjs/packages/pull/2342), with the metadata kept in `cdnjs/package.json`. cdnjs requires an OSI license (MIT) and a popularity bar of at least 800 npm downloads/month or 200 GitHub stars, so a brand-new library may have to build up usage before it is accepted. Until then, use the jsDelivr URLs above. Once it goes live, the same builds are served at:

```
https://cdnjs.cloudflare.com/ajax/libs/icon-tree-animate/0.3.2/icon-tree-animate.min.js
https://cdnjs.cloudflare.com/ajax/libs/icon-tree-animate/0.3.2/index.js
```

### Build the browser bundle

```bash
npm run build:browser   # writes dist-browser/umd and dist-browser/esm
```

`npm publish` runs the normal build and the browser build automatically through `prepublishOnly`.

Runnable examples are in `examples/umd.html` and `examples/esm.html`. Serve the repository root to open them:

```bash
node scripts/serve-examples.mjs   # http://localhost:8090/examples/umd.html
```

## Quick start

```tsx
import Icon from "icon-tree-animate";

export function SaveAction() {
  return (
    <button type="button" onClick={() => save()}>
      <Icon id="heart" size={24} color="#e5484d" mode="onClick" />
      Save
    </button>
  );
}
```

The library also has named exports:

```tsx
import { Icon, recolorLottie, getRecoloredLottie } from "icon-tree-animate";
import type { IconId, IconProps, LottieJSON } from "icon-tree-animate";
```

## Tree-shakeable per-icon imports

For icons known at build time, import each icon from its own ESM subpath. The bundle then includes only the icon modules imported by your app, instead of the full dynamic registry.

```tsx
import HeartIcon from "icon-tree-animate/icons/heart";
import CopyIcon from "icon-tree-animate/icons/copy";

<HeartIcon size={24} color="#e5484d" mode="onClick" />
<CopyIcon size={16} color="#2477d4" mode="hover" />
```

These per-icon components accept the same props as the generic `Icon`, except that the icon ID is fixed by the import path. Continue using the generic `Icon` with `id` when the icon name is selected dynamically at runtime; that API includes the registry so it can resolve any ID.

## Duotone icons

651 of the icons also ship as **duotone** variants: the outline stays solid and closed shapes get a 30% opacity fill in the same color. Animations and runtime recoloring work the same way. Icons whose shapes are open lines or too small to fill are not included; check `duotoneIconIds`.

```tsx
import Icon from "icon-tree-animate";

<Icon id="heart" type="duotone" size={32} color="#e5484d" mode="hover" />
```

`type` is `"outline"` (default) or `"duotone"`. With `type="duotone"`, `id` is typed as `DuotoneIconId`. Tree-shakeable entries live under `icons/duotone/`:

```tsx
import HeartDuo from "icon-tree-animate/icons/duotone/heart";
```

### Generating the duotone set

```bash
node scripts/convert-icons.js duotone            # writes ./icons-duotone (move into src/icons-duotone)
node scripts/convert-icons.js duotone . . --min-area=0.2   # stricter: skip icons with small fills
node scripts/build-gallery.js icons-duotone gallery.html   # self-contained preview page
```

The converter adds a fill under each closed shape's stroke, reusing the same path and trim animation. Icons with no closed shape, or a fill smaller than `--min-area` (default 10% of the canvas), are skipped.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `"outline" \| "duotone"` | `"outline"` | Icon style variant |
| `id` | `IconId` | required | Icon name, such as `"heart"` or `"arrow-right"` |
| `size` | `number \| string` | `24` | Width and height of the wrapper |
| `color` | `string` | `"currentColor"` | Hex color such as `"#ff0000"`; `"currentColor"` follows the wrapper's computed text color |
| `mode` | `"static" \| "loop" \| "onClick" \| "hover"` | `"static"` | Playback behavior |
| `onClick` | `() => void` | — | Callback for click playback |
| `bindId` | `string` | — | DOM `id` of an external element whose click triggers click playback |
| `resetAfterPlay` | `boolean` | `true` | Return to frame zero after playback completes |
| `className` | `string` | — | Class applied to the icon wrapper |
| `style` | `React.CSSProperties` | — | Inline styles applied to the icon wrapper |

## Playback modes

- `static` displays the first frame.
- `loop` plays continuously.
- `onClick` plays once when the icon is clicked. It also calls `onClick` when provided.
- `hover` plays once when a pointer enters the icon.

```tsx
<Icon id="heart" mode="static" />
<Icon id="heart" type="duotone" mode="static" />
<Icon id="arrow-right" mode="loop" color="#2477d4" />
<Icon id="tick-circle" mode="onClick" onClick={() => save()} />
<Icon id="star" mode="hover" />
```

### Trigger playback from another element

Set `bindId` to the DOM `id` of an existing element. The icon must use `mode="onClick"`. Clicking the matching element starts the icon animation and calls `onClick` when provided.

```tsx
<button id="like-button" type="button">Like</button>
<Icon id="heart" mode="onClick" bindId="like-button" onClick={() => like()} />
```

The target must be present when the effect runs. Prefer a real button or link so the trigger remains keyboard accessible.

## Find an icon

Search the bundled icon index from the command line:

```bash
npx icontree search "arrow right"
npx icontree search "heart,star"
```

Search matches icon IDs containing any query term. Commas and spaces both separate terms. Results come from the package's local icon index; the command does not make network requests.

## Recoloring

The `color` prop updates Lottie solid fill and stroke colors in memory. `currentColor` uses the wrapper's computed CSS text color. The exported `recolorLottie(json, color)` function returns a recolored copy of the supplied animation data; `getRecoloredLottie(iconId, json, color)` also memoizes results by icon and color.

## Offline behavior and package contents

The package includes all 946 outline and 651 duotone icon animations as local modules. Neither API fetches icon data from a remote URL. The CLI searches the included local index. Per-icon ESM subpaths let bundlers emit only the selected animations; the generic `Icon` entry is intended for runtime-selected IDs and includes the registry.

## Build and update the icon registry

The repository keeps source animation JSON files in `src/icons/` (outline) and `src/icons-duotone/` (duotone). After adding or removing source icons, regenerate the typed registry and CLI index, then build and test:

```bash
npm run generate-registry
npm run build
npm test
```

The build writes the generic ESM/CommonJS entries, tree-shakeable per-icon ESM entries and declarations, and CommonJS compatibility entries to `dist/`. Only the built files and CLI files are included in the npm package.

The browser/CDN build (`npm run build:browser`) writes to `dist-browser/`:

- `dist-browser/umd/icon-tree-animate.min.js`: single-file UMD-style IIFE for `<script>` tags.
- `dist-browser/esm/index.js` plus `dist-browser/esm/chunks/*`: ES module entry with one lazily loaded chunk per icon.

Before publishing a release, inspect the package contents and compressed size:

```bash
npm pack --dry-run
```
