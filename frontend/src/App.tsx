import Bit from './components/Bit'
import { useState } from 'react'

function App() {
  const [checked, setChecked] = useState(false)
  return (
    <>
      <h1>AstroBit</h1>
      <Bit checked={checked} onClick={() => setChecked(!checked)} />
    </>
  )
}

export default App
