import fs from 'fs/promises'
import path from 'path'
import { createRequire } from 'module'
import { compile } from 'tailwindcss'

const require = createRequire(import.meta.url)
const root = process.cwd()
const dist = path.join(root, 'dist')
const source = await fs.readFile(path.join(root, 'tailwind.css'), 'utf8')
const sourceFiles = ['index.tsx']
const classes = [...new Set((await Promise.all(sourceFiles.map(readClasses))).flat())]

const { build } = await compile(source, {
  base: root,
  loadStylesheet: async (id, base) => {
    const file = resolveStylesheet(id, base)
    return {
      path: file,
      base: path.dirname(file),
      content: await fs.readFile(file, 'utf8'),
    }
  },
})

await fs.mkdir(dist, { recursive: true })
await fs.writeFile(path.join(dist, 'styles.css'), build(classes))

async function readClasses(file) {
  return extractClasses(await fs.readFile(path.join(root, file), 'utf8'))
}

function extractClasses(code) {
  const literals = [...code.matchAll(/(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g)].map(([, , value]) => value)
  const parts = literals.flatMap(value => value.split(/\s+/))
  return parts
    .map(token => token.trim().replace(/^[{(]+|[}),;]+$/g, ''))
    .filter(token =>
      token &&
      token.length < 80 &&
      /[a-z]/i.test(token) &&
      !token.includes('${') &&
      /^[\w:./#[\]()%!,-]+$/.test(token)
    )
}

function resolveStylesheet(id, base) {
  if (id === 'tailwindcss')
    return path.join(root, 'node_modules', 'tailwindcss', 'index.css')

  if (id.startsWith('.') || id.startsWith('/'))
    return path.resolve(base, id)

  return require.resolve(id, { paths: [base] })
}
