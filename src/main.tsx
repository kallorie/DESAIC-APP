import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'katex/dist/katex.min.css'
import './index.css'
import App from './App'
import { applyTheme, readTheme } from './theme'

applyTheme(readTheme())

// Ask the browser not to evict our data (Safari otherwise may clear storage after weeks of inactivity).
navigator.storage?.persist?.().catch(() => {})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
