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

## shared api

all rendered components should forward native rest props to their underlying element.

that means this should work everywhere it makes sense:

```tsx
<Card style={{ opacity: 0.8 }} onClick={open} data-x="y" />
```

shared layout props:

- `cn`
- `style`
- `grow`
- `gap`
- `p`
- `wd`
- `ht`

implementation notes:

- destructure shared layout props before spreading `...rest`
- do not leak `grow`, `gap`, `p`, `wd`, `ht`, `cn`, or `cnIgnoreWrongUsage` onto dom nodes
- `grow` should remain the simple flex growth escape hatch

## layout

- `App`
  - root layout primitive
  - wraps string children in `Md`
  - props: `center`, `width`, `htScreen`
  - `htScreen` means full viewport height app-shell mode
  - in `htScreen` mode the inner stack should support `grow` children and scrolling layouts

- `Centered`
  - centered max-width container

- `D`
  - plain div
  - also supports `row`, `col`, `align`, `ratio`
  - use `<D row />` instead of `Row`
  - use `<D col />` instead of `Col`

- `Grid`
  - css grid
  - props: `cols`

- `Card`
  - bordered flex column card
  - supports `row`, `col`, `align`
  - should work with `grow` + scroll children

- `Scroll`
  - scrolling container
  - vertical by default
  - `grow` defaults to `true`
  - intended for `Card`/`App htScreen` stacks

## inputs

- `Input`
  - styled text input
  - supports native input props
  - also supports `state={[value, setValue]}` as sugar for controlled inputs

```tsx
let [name, setName] = useState('')

<Input state={[name, setName]} placeholder="input supports useState natively" />
```

- `Textarea`
  - styled textarea

- `Select`
  - styled select

## primitives

- `A`
  - text-first interactive primitive
  - supports `href`
  - also supports `onClick` with no `href`
  - if no `href`, it behaves like a keyboard-focusable button-link

- `Btn`
  - button primitive
  - props: `click`, `color`, `ghost`, `sm`
  - also supports `row`, `col`, `align` for icon + label layouts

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

- `Popover`
  - hover popover wrapper
  - props: `text`, `color`

- `Muted`
  - muted inline text

- `Chip`
  - inline badge
  - props: `click`

- `Tint`
  - tinted block
  - props: `color`

- `Block`
  - padded container
  - props: `label`, `row`, `dashed`

- `BlockSm`
  - smaller padded container
  - props: `dashed`

- `Code`
  - inline code or highlighted block
  - props: `highlight`

- `Md`
  - markdown renderer

## publish

the npm package should only ship:

- `index.js`
- `dist/index.js`
- `dist/index.d.ts`
- `dist/styles.css`
- `tailwind.css`
- `styles.css`
