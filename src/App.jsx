import { useState } from 'react'


import './App.css'

import Userprovider from './Context/Userprovider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Userprovider>
      <h1>ansh singh</h1>
      <Login/>
      <Profile/>
    </Userprovider>
  )
}

export default App
