# api

## install

consumer apps should be able to do this:

```ts
import { App, Card, Btn } from "b44ui"
```

that should be enough to get both js and styles.

`b44ui` should ship:

- built js
- built types
- compiled css

`b44ui/tailwind.css` can still exist as an optional advanced entry. it is responsible for:

- importing tailwind v4
- registering `b44ui` as a tailwind source
- importing `b44ui`'s extra non-tailwind styles

only that optional tailwind entry requires tailwind v4 processing in the host app.

## exports

- `b44ui`
- `b44ui/tailwind.css`
- `b44ui/styles.css`

## primitives

- `A`
  - text-first interactive primitive
  - supports `href`
  - also supports `onClick` with no `href`
  - if no `href`, it behaves like a keyboard-focusable button-link

- `TabList`
  - simple wrapper for tabs
  - layout only for now
  - keyboard api can come later

- `Tab`
  - string-first tab primitive
  - props: `title`, `active`, `click`

- `Hr`
  - divider primitive
  - props: `vertical`, `color`

- `Progress`
  - linear progress primitive
  - props: `value`, `color`, `dot`, `wd`
  - `value` is clamped to `[0, 1]`
  - `dot` renders a circular progress marker by treating width as height

- `Dropzone`
  - hidden file input wrapper
  - children are the trigger surface
  - props: `onFiles`, `multiple`, `accept`
  - clicking children opens the picker
  - dropping files also calls `onFiles`

- `wd`
  - shared layout prop on base primitives
  - ratio of parent width, eg `wd={0.1}`
  - intended to remove wrapper divs for simple width control

## publish

the npm package should only ship:

- `index.js`
- `dist/index.js`
- `dist/index.d.ts`
- `dist/styles.css`
- `tailwind.css`
- `styles.css`
