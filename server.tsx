import { createServer } from 'node:http'
import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { ReactNode } from 'react'
import { App } from './lib'

export const server = async (Component: (url: string) => ReactNode, port = 6767, Wrapper = App) => {
  writeFileSync(resolve('./.shim.tsx'), `
import React, { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from 'b44ui'

export const server = (C: (url: string) => React.ReactNode, p?: number, W: any = App) => {
  const Component = () => C((window as any)._url)
  createRoot(document.getElementById('root')!).render(createElement(W, null, createElement(Component)))
}
`)

  const shim = {
    name: 'shim',
    setup(build: any) {
      build.onResolve({ filter: /^b44ui\/server$|^\.\/server$/ }, () => {
        return { path: resolve('./.shim.tsx') }
      })
    },
  }

  const result = await build({ entryPoints: [resolve(process.argv[1])], bundle: true, write: false, platform: 'browser', plugins: [shim] })

  const clientJs = result.outputFiles[0].text
  const html = (url: string) => `<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>* { box-sizing: border-box; } body { margin: 0; padding: 0; }</style>
  </head>
  <body>
    <script>  window._url = ${JSON.stringify(url)} </script>
    <div id="root"></div>
    <script type="module">${clientJs}</script>
  </body>
</html>`

  createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(html(req.url || '/'))
  }).listen(port, () => console.log(`listening on :${port}`))
}