import { createSSRApp } from 'vue'
import App from './App.vue'
import { consoles } from './data/releases'
import { eras } from './data/timeline'
import createVuetifyInstance from './plugins/vuetify'

// The screen size the build-time prerender assumes (the desktop layout). The browser app starts
// from the same size so its first render matches the prerendered HTML exactly and can hydrate
// it; Vuetify then switches to the real screen size right after mounting.
export const PRERENDER_DISPLAY = { clientWidth: 1280, clientHeight: 800 }

// Builds the site app for both the build-time prerender and the browser, which hydrates the
// prerendered markup instead of replacing it. `page` is 'story' or 'release' (see pages.js).
export function createSiteApp(page = 'story') {
  const app = createSSRApp(App, { page })
  const first = page === 'release' ? consoles[0] : eras[0]
  const vuetify = createVuetifyInstance({ ssr: PRERENDER_DISPLAY, defaultTheme: first.id })
  app.use(vuetify)
  return { app, vuetify }
}
