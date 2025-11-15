import React from 'react'
import Dice from './components/Dice.jsx'
import Start from './components/Start.jsx'
import Home from './Pages/Home.jsx'
import Game from './Pages/Game.jsx'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/game' element={<Game/>} />

   </Routes>
    </div>
  )
}

export default App
