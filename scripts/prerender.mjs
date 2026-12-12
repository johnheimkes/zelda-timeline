import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const serverDir = join(root, 'dist-ssr')
const template = readFileSync(join(root, 'dist/index.html'), 'utf8')
const site = 'https://zelda.heimk.es'

const { render } = await import(join(serverDir, 'entry-server.js'))
const { pages } = await import(join(root, 'src/pages.js'))

const emptyApp = '<div id="app"></div>'
if (!template.includes(emptyApp)) throw new Error('dist/index.html has no empty #app to fill')

const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`prerender: expected one "${from}" in index.html`)
  return html.replace(from, () => to)
}
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const [name, page] of Object.entries(pages)) {
  const { html, themeCss } = await render(name)
  const story = pages.story
  let out = template
  if (page !== story) {
    out = swap(out, `<title>${story.title}</title>`, `<title>${escape(page.title)}</title>`)
    for (const [from, to] of [
      [story.description, page.description],
      [story.ogTitle, page.ogTitle],
      [story.ogDescription, page.ogDescription],
    ]) {
      out = swap(out, `content="${from}"`, `content="${escape(to)}"`)
    }
    out = swap(out, `<link rel="canonical" href="${site}/" />`, `<link rel="canonical" href="${site}${page.path}" />`)
    out = swap(out, `<meta property="og:url" content="${site}/" />`, `<meta property="og:url" content="${site}${page.path}" />`)
  }
  out = swap(out, emptyApp, `<div id="app">${html}</div>`)
  out = swap(out, '</head>', `  <style id="vuetify-theme-stylesheet">${themeCss}</style>\n  </head>`)

  const file = join(root, 'dist', page.file)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, out)
  console.log(`Prerendered dist/${page.file} (${(Buffer.byteLength(html) / 1024).toFixed(0)} KB of markup)`)
}

rmSync(serverDir, { recursive: true, force: true })
