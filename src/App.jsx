import { useState } from 'react'
import './App.css'
import Hello from './Hello'
import RegistrationForm from './RegistrationForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hello />
      <RegistrationForm />
    </>
  )
}

export default App
