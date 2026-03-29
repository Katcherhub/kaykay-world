import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { initVoice } from './lib/voice'

// Pre-warm the voice engine so it's ready on first tap
initVoice()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
