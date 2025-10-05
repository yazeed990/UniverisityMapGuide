import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BuildingMap from './pages/BuildingBuilder'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BuildingMap/>
    </>
  )
}

export default App
