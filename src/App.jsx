import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BankingApp from './banking'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BankingApp/>
    </>
  )
}

export default App
