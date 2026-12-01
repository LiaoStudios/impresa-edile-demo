import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/instrument-sans/index.css'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
)
// Le pagine prerenderizzate arrivano già con l'HTML: si idrata invece di ridisegnare,
// ma solo se l'HTML è proprio quello della pagina richiesta (altrimenti render normale).
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const here = location.pathname.slice(base.length).replace(/\/+$/, '') || '/'
if (root.hasChildNodes() && root.dataset.path === here) hydrateRoot(root, app)
else createRoot(root).render(app)
