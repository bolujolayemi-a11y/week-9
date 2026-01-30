// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import './App.css'
// Import your new components here
import Counter from './components/Counter'
import Todolist from './components/Todolist'
import UserData from './components/UserData'

function App() {
  return (
    <div className="App">
      <h1>React Hooks Assignment</h1>
      
      {/* Requirement: Render all 3 components */}
      <section>
        <Counter />
      </section>

      <hr />

      <section>
        <Todolist />
      </section>

      <hr />

      <section>
        <UserData />
      </section>
    </div>
  )
}

export default App