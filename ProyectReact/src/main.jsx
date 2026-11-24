import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

//En Main, lo que aprece en pantalla llamamos App, que dentro de App tiene el componente Usuarios, dentro de Usuarios tiene los demas componentes y funciones de la web 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
