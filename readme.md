# b44ui

minimal dark-mode react components, via tailwind

```bash
npm add b44ui
```

```css
@import "b44ui/tailwind.css";
```

if your app already has `@import "tailwindcss";`, replace that line with the one above.

the host app still needs tailwind v4 processing. with vite:

```ts
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

shared `d` props on `d`-based components:

- layout: `grow`, `gap`, `p`, `wd`, `ht`, `row`, `col`, `align`
- styling: `cn`
- dom: native rest props like `style`, `onClick`, `data-*`

`ratio` is only on `D`.

| Component | Extra Props | Description |
|-----------|-------------|-------------|
| `App` | `center`, `width`, `htScreen` | Root layout, dark background, wraps strings in `Md` |
| `Centered` | `width` | Centered max-width container |
| `D` | `ratio` | Plain div, also handles row/col layout |
| `Scroll` | `grow=true` | Vertical scroll container for growable layouts |
| `Code` | `highlight` | Code block |
| `Grid` | `cols` | CSS grid, defaults to one column per child |
| `Card` | none | Bordered zinc-900 card, column by default |
| `Block` | `label`, `dashed` | Padded container with optional label |
| `BlockSm` | `dashed` | Smaller padded container |
| `TabList` | none | Simple tab row wrapper |
| `Tab` | `title`, `active`, `click` | String-first tab primitive |
| `Hr` | `vertical`, `color` | Horizontal or vertical divider |
| `Progress` | `value`, `color`, `dot` | Progress bar or dot |
| `Dropzone` | `onFiles`, `multiple`, `accept` | Hidden file input wrapper for click/drop |
| `Btn` | `click`, `color`, `ghost`, `sm` | Button with optional layout props from `D` |
| `A` | `href`, `click` | Link-styled anchor, works with `onClick` or `href` |
| `Chip` | `click` | Small inline badge, clickable if `click` provided |
| `Tint` | `color` | Tinted background block |
| `Muted` | none | Small muted text |
| `Input` | `state`, native input attrs | Styled text input, `state={[value, setValue]}` supported |
| `Textarea` | native textarea attrs | Styled textarea |
| `Select` | native select attrs | Styled select |
| `Modal` | `open` | Fixed overlay modal |
| `Popover` | `text`, `color` | Hover popover |
| `Md` | `className` | Markdown renderer with syntax highlighting |

`Color` = `red | blue | orange | purple | yellow | green`
