import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bricolage-grotesque/latin-500.css'
import '@fontsource/bricolage-grotesque/latin-800.css'
import '@fontsource/atkinson-hyperlegible-next/latin-400.css'
import '@fontsource/atkinson-hyperlegible-next/latin-700.css'
import '@fontsource/atkinson-hyperlegible-mono/latin-400.css'
import '@fontsource/atkinson-hyperlegible-mono/latin-600.css'
import '@fontsource/stix-two-text/latin-400.css'
import '@fontsource/stix-two-text/latin-400-italic.css'
import '@fontsource/stix-two-text/greek-400.css'
import '@fontsource/stix-two-text/greek-400-italic.css'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from './i18n'
import { ModelProvider } from './store.tsx'
import { interceptLinks, normalizeUrl } from './routes'

normalizeUrl()
interceptLinks()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ModelProvider>
        <App />
      </ModelProvider>
    </I18nProvider>
  </StrictMode>,
)
