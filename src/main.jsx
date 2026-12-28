import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'

import LiftingStateUp from './LiftingStateUp.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LiftingStateUp />
  </StrictMode>,
)
