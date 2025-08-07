import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import User from './components/User'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Counter/>
      <br></br>
      <br></br>
      <User/>
    </>
  )
}

export default App
