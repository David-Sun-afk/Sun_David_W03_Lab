import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isUrgent, setisUrgent] = useState(false)

  return (
    <>
    <div style={{color: isUrgent? "black": "red"}}>
      <h2>Task Status</h2>
      <button onClick={() => setisUrgent(!isUrgent)}>Toggle Urgency</button>
    </div>
    </>
  )
}

export default App
