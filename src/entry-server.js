import { renderToString } from 'vue/server-renderer'
import { createSiteApp } from './app'

// Build-time render of one page ('story' or 'release'), used by scripts/prerender.mjs, in the
// desktop layout (PRERENDER_DISPLAY). The browser app hydrates this markup and then adapts it
// to the real screen size.
export async function render(page) {
  const { app, vuetify } = createSiteApp(page)
  const html = await renderToString(app)
  return { html, themeCss: vuetify.theme.styles.value }
}
