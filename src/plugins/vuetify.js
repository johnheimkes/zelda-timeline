import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import { consoles } from '../data/releases'
import { eras } from '../data/timeline'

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

export default function createVuetifyInstance({ defaultTheme = eras[0].id, ...options } = {}) {
  return createVuetify({
    ...options,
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
