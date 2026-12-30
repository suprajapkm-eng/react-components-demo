import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'

import Tictactoe from './Tictactoe.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tictactoe />
  </StrictMode>,
)
