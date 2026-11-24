import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Usuarios from './Usuarios'

function App() {
  const [count, setCount] = useState(0)
  // dentro del div llamamos a al componente Usuario donde dentro de el se llaman al resto de componenetes y funciones.
  return (
   <div className="contenedor">
    <Usuarios />
   </div>
  )
}

export default App
