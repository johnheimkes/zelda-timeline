import { createSiteApp } from './app'
import { pageForPath } from './pages'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import './styles.css'

createSiteApp(pageForPath(location.pathname)).app.mount('#app')
