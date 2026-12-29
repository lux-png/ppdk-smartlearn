import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { syncAttempts } from './storage/sync.js'

createRoot(document.getElementById('root')).render(<App />)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
}

// Upload saved scores at start, when the network returns, and every 10 seconds.
syncAttempts()
window.addEventListener('online', syncAttempts)
setInterval(syncAttempts, 10000)
