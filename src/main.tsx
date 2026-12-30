import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerLicense } from '@syncfusion/ej2-base'
import './index.css'
import App from './App.tsx'

// Optional: set the key in a .env.local file to remove the license banner.
const licenseKey = import.meta.env.VITE_SYNCFUSION_LICENSE_KEY
if (licenseKey) {
  registerLicense(licenseKey)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
