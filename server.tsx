import { createServer } from 'node:http'
import { context } from 'esbuild'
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

  // Latest bundle + open SSE connections; rebuild on every file change and tell the page to reload.
  let clientJs = ''
  const clients = new Set<any>()
  const livereload = {
    name: 'livereload',
    setup(build: any) {
      build.onEnd((result: any) => {
        if (result.outputFiles?.length) {
          clientJs = result.outputFiles[0].text
          for (const res of clients) res.write('data: reload\n\n')
        }
      })
    },
  }

  const ctx = await context({
    entryPoints: [resolve(process.argv[1])],
    bundle: true, write: false, platform: 'browser',
    plugins: [shim, livereload],
  })
  await ctx.rebuild()   // initial build -> fills clientJs via onEnd
  await ctx.watch()     // rebuild on every save

  const html = (url: string) => `<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>* { box-sizing: border-box; } body { margin: 0; padding: 0; }</style>
  </head>
  <body>
    <script>
      window._url = ${JSON.stringify(url)}
      new EventSource('/livereload').onmessage = () => location.reload()
    </script>
    <div id="root"></div>
    <script type="module">${clientJs}</script>
  </body>
</html>`

  createServer((req, res) => {
    if (req.url === '/livereload') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' })
      res.write('\n')
      clients.add(res)
      req.on('close', () => clients.delete(res))
      return
    }
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(html(req.url || '/'))
  }).listen(port, () => console.log(`listening on :${port}`))
}
