import { createSSRApp } from 'vue'
import App from './App.vue'
import { consoles } from './data/releases'
import { eras } from './data/timeline'
import createVuetifyInstance from './plugins/vuetify'

export const PRERENDER_DISPLAY = { clientWidth: 1280, clientHeight: 800 }

export function createSiteApp(page = 'story') {
  const app = createSSRApp(App, { page })
  const first = page === 'release' ? consoles[0] : eras[0]
  const vuetify = createVuetifyInstance({ ssr: PRERENDER_DISPLAY, defaultTheme: first.id })
  app.use(vuetify)
  return { app, vuetify }
}
