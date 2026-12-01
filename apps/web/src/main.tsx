import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { initPwaInstall } from './lib/pwaInstall'
import './index.css'

// Avant le montage React : ne pas manquer beforeinstallprompt (hub Maxit).
initPwaInstall()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
