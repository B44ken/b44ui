// every color in b44ui comes from here. override a variable to retheme; light-dark() follows color-scheme
export const theme = `
:root {
    color-scheme: light dark;
    --bg: light-dark(#f3f3f4, #121213);
    --paper: light-dark(#fff, #1b1b1d);
    --soft: light-dark(#f8f8f9, #161617);
    --ink: light-dark(#1f1f22, #ececee);
    --dim: light-dark(#66666c, #a0a0a7);
    --line: light-dark(#e3e3e6, #303034);
    --accent: light-dark(#5538b8, #a999ff);
    --tint: light-dark(#ededf0, #29292d);
    --solid: light-dark(#1f1f22, #ececee);
    --on-solid: light-dark(#fff, #18181a);
    --bad: light-dark(#b3261e, #ff9b91);
    --good: light-dark(#2c7049, #9ad9b3);
    --folder: light-dark(#94731c, #c9a746);
    --code: #161617;
    --shadow: 0 7px 22px #0003;
    --mono: ui-monospace, 'SF Mono', Menlo, monospace;
    accent-color: var(--accent);
}
body { background: var(--bg); color: var(--ink); }
button.b44 { appearance: none; border: 0; margin: 0; background: none; color: inherit; font: inherit; text-align: inherit; }
button.b44:disabled { opacity: .5; cursor: default !important; pointer-events: none; }
:is(a, button, input, select, textarea, summary, [tabindex]):focus-visible { outline: 2px solid var(--accent) !important; outline-offset: 1px; }
.b44-in { width: 100%; min-width: 0; box-sizing: border-box; font: inherit; font-size: 13px; color: var(--ink); background: var(--soft); border: 1px solid var(--line); border-radius: 6px; padding: 7px 9px; }
.b44-in::placeholder { color: var(--dim); }
select.b44-in { width: auto; max-width: 100%; cursor: pointer; text-overflow: ellipsis; }
dialog.b44-modal { border: 1px solid var(--line); border-radius: 12px; background: var(--paper); color: var(--ink); padding: 20px; max-width: 92vw; max-height: 88vh; overflow: auto; box-shadow: var(--shadow); }
dialog.b44-modal div:focus-visible { outline: none; }
dialog.b44-modal::backdrop { background: #0008; }
.b44-ico svg, svg.b44-ico { width: 16px; height: 16px; flex: none; stroke-width: 1.6; }
.b44-md { line-height: 1.65; font-size: 15px; }
.b44-md > :first-child { margin-top: 0; }
.b44-md :is(h1, h2, h3) { letter-spacing: -.02em; line-height: 1.25; margin: 1.8em 0 .5em; }
.b44-md h1 { font-size: 28px; } .b44-md h2 { font-size: 20px; } .b44-md h3 { font-size: 16px; }
.b44-md p, .b44-md ul, .b44-md ol { margin: .8em 0; }
.b44-md ul, .b44-md ol { padding-left: 1.4em; }
.b44-md a { color: var(--accent); }
.b44-md :not(pre) > code { font: .88em var(--mono); background: var(--tint); border-radius: 4px; padding: .1em .35em; }
.b44-md table { border-collapse: collapse; width: 100%; font-size: 13px; }
.b44-md :is(th, td) { text-align: left; padding: 8px; border-bottom: 1px solid var(--line); }
.b44-md th { color: var(--dim); font-weight: 600; }
* { scrollbar-width: thin; scrollbar-color: var(--line) transparent; }
@media (max-width: 700px) {
    .b44-page { flex-direction: column !important; }
    .b44-page > nav { width: 100% !important; flex-direction: row !important; align-items: center; padding: 6px 8px !important; border-right: 0 !important; border-bottom: 1px solid var(--line); }
    .b44-page > nav > * { width: auto !important; white-space: nowrap; padding-left: 9px !important; }
    .b44-page > nav > div { display: none !important; }
    .b44-page > main { padding: 16px !important; }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
`
