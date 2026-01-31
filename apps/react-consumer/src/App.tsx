// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { LitModalDemo } from './components/lite-modal'
import { StencilModalDemo } from './components/stencil-modal'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ padding: 24 }}>
        <div style={{ padding: 10 }}>
          {/* ts issues  */}
          <lit-button>Lit Hi</lit-button>
          <stc-button>Stencil Hi</stc-button>
        </div>
        <div style={{ padding: 10 }}>
          {StencilModalDemo()}
          {LitModalDemo()}
        </div>

        <stc-input label="Email" placeholder="you@example.com" helper-text="Stencil helper"></stc-input>
        <lit-input label="Email" placeholder="you@example.com" helper-text="Lit helper"></lit-input>
      </div>
    </>
  )
}

export default App
