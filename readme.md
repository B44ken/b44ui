# b44ui

nice react components. also bundles a server cause why not. for more details see [showcase.tsx](showcase.tsx).

```tsx
import { Btn, Card } from 'b44ui'
import { server } from 'b44ui/server'
import React from 'react'

server((path) => <Card> hello from {path}! <Btn>click me!</Btn> </Card>)
```

## theming

every color is a css variable in [theme.ts](theme.ts), injected by `<App>`. light and dark follow `color-scheme`. override after it to retheme:

```css
:root:root { --accent: light-dark(#0a6, #4da); }
```

## 2.0

- new look: neutral greys, one accent, light + dark
- new: `Page Crumbs NavItem PageHeader List Row Label Segmented IconBtn MediaCard Empty Field Badge Alert`, and `Btn` takes an `icon`
- buttons, inputs and `Modal` are native elements, so keyboard, focus and escape work. `D` takes `as`
- removed: `Tabs` and `Tab` (use `Segmented`: `list` is now `options`), `H5`, `H6`
- the default font is Inter with system fallbacks. colors live in css variables, so wrap your app in `<App>`, or render `<style>{theme}</style>` with `theme` from `b44ui/theme`
