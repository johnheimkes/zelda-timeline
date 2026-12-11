import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import { consoles } from '../data/releases'
import { eras } from '../data/timeline'

// One dark theme per era (story page) and per console section (release page); each page
// switches between its themes as you scroll.
const themes = Object.fromEntries(
  [...eras, ...consoles].map((era) => [
    era.id,
    {
      dark: true,
      colors: {
        background: era.colors.background,
        surface: era.colors.surface,
        primary: era.colors.primary,
        secondary: era.colors.secondary,
      },
    },
  ]),
)

// A factory, so the browser and the build-time prerender (which passes `ssr`) each get
// their own instance. `defaultTheme` is the first section's theme on the page being shown.
export default function createVuetifyInstance({ defaultTheme = eras[0].id, ...options } = {}) {
  return createVuetify({
    ...options,
    // SVG icons from @mdi/js, imported per icon, instead of the full icon font.
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: { mdi },
    },
    theme: {
      defaultTheme,
      themes,
    },
  })
}
