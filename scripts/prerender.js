// Grava o HTML pronto de cada página, para buscadores e carregamento rápido.
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const pages = {
  '/': 'dist/index.html',
  '/servicos': 'dist/servicos.html',
  '/problemas': 'dist/problemas.html',
}
const root = '<div id="root"></div>'

const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, ws: false } })
try {
  const { render } = await vite.ssrLoadModule('/src/render.tsx')
  for (const [path, file] of Object.entries(pages)) {
    const html = await readFile(file, 'utf8')
    if (!html.includes(root)) throw new Error(`${file} não tem ${root}`)
    await writeFile(file, html.replace(root, () => `<div id="root">${render(path)}</div>`))
  }
} finally {
  await vite.close()
}
