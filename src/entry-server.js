import { renderToString } from 'vue/server-renderer'
import { createSiteApp } from './app'

export async function render(page) {
  const { app, vuetify } = createSiteApp(page)
  const html = await renderToString(app)
  return { html, themeCss: vuetify.theme.styles.value }
}
