import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' // ESTA ES LA LÍNEA QUE TE FALTA
import App from './App.jsx'
import { PeliculasProvider } from './context/PeliculasContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PeliculasProvider> 
      <App />
    </PeliculasProvider>
  </StrictMode>
)