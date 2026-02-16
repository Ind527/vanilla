import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WhyUs from './pages/WhyUs'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WhyUs />
  </StrictMode>,
)
