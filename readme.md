# b44ui

minimal dark-mode react components, via tailwind

```bash
# setup

npm add b44ui

echo 'optimizeDeps: { include: ["b44ui", "highlight.js"] }' >> vite.config.ts

echo '@import "tailwindcss";
@source "../node_modules/b44ui/index.tsx";
@import "b44ui/styles.css";' > src/index.css
```

| Component | Props | Description |
|-----------|-------|-------------|
| `App` | `center`, `width`, `cn` | Root layout, dark background, wraps strings in `Md` |
| `Centered` | `width`, `cn`, `grow` | Centered max-width container |
| `D` | `cn`, `style`, `grow` | Plain div with `cn` |
| `Row` | `align`, `ratio`, `cn`, `grow` | Flex row, `align`: `start \| mid \| end` |
| `Col` | `cn`, `grow` | Flex column |
| `Code` | `highlight` | Code block |
| `Grid` | `cols`, `cn`, `grow` | CSS grid, defaults to one column per child |
| `Card` | `cn`, `grow` | Bordered zinc-900 card |
| `Block` | `label`, `row`, `dashed`, `cn`, `grow` | Padded container with optional label |
| `BlockSm` | `dashed`, `cn`, `grow` | Smaller padded container |
| `Btn` | `click`, `color`, `ghost`, `cn`, `grow` | Button, supports `Color` and ghost style |
| `Chip` | `click`, `cn` | Small inline badge, clickable if `click` provided |
| `Tint` | `color`, `cn`, `grow` | Tinted background block |
| `Muted` | `cn`, `grow` | Small muted text |
| `Input` | `cn`, `grow`, ...input attrs | Styled text input |
| `Textarea` | `cn`, `grow`, ...textarea attrs | Styled textarea |
| `Select` | `cn`, `grow`, ...select attrs | Styled select |
| `Modal` | `open`, `cn` | Fixed overlay modal |
| `Popover` | `text`, `color`, `cn` | Hover popover |
| `Md` | `className` | Markdown renderer with syntax highlighting |

`Color`: `red \| blue \| orange \| purple \| yellow`

All components accept `cn` for additional Tailwind classes (merged via `tailwind-merge`).
