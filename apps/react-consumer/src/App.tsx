// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ padding: 24 }}>
        <stc-button>Stencil Hi</stc-button>
        <lit-button>Lit Hi</lit-button>

        <stc-input label="Email" placeholder="you@example.com" helper-text="Stencil helper"></stc-input>
        <lit-input label="Email" placeholder="you@example.com" helper-text="Lit helper"></lit-input>
      </div>
    </>
  )
}

export default App
