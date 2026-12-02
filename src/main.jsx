import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
import './styles/sections.css'
import App from './App'
import { LangProvider } from './i18n'
import { apply, load } from './a11y/config'

apply(load()) // aplica preferências salvas antes da primeira renderização

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>,
)
