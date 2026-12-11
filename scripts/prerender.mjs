// Writes the build-time render of each page into its own HTML file (dist/index.html and
// dist/release-order/index.html), so the title and content show as soon as the HTML and CSS
// arrive, before the JavaScript loads. Both pages share the same scripts and styles.
// Runs after the client and server builds as part of `npm run build`.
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

// Replaces exactly one occurrence, so a change to index.html can't silently skip a swap.
// Function replacements keep `$` sequences in the markup from being treated as patterns.
const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`prerender: expected one "${from}" in index.html`)
  return html.replace(from, () => to)
}
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const [name, page] of Object.entries(pages)) {
  const { html, themeCss } = await render(name)
  const story = pages.story
  let out = template
  // The template's head describes the story page; swap in this page's details.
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
  // The theme stylesheet uses Vuetify's own id, so the live app updates it instead of adding
  // another. Inter is deliberately not preloaded: on slow connections it competes with the
  // stylesheet, which delays first paint more than the font swap costs (see 'Inter Fallback'
  // in styles.css).
  out = swap(out, emptyApp, `<div id="app">${html}</div>`)
  out = swap(out, '</head>', `  <style id="vuetify-theme-stylesheet">${themeCss}</style>\n  </head>`)

  const file = join(root, 'dist', page.file)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, out)
  console.log(`Prerendered dist/${page.file} (${(Buffer.byteLength(html) / 1024).toFixed(0)} KB of markup)`)
}

rmSync(serverDir, { recursive: true, force: true })
