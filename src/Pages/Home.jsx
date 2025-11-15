import React from 'react'
import Dice from '../components/Dice.jsx'
import Start from '../components/Start.jsx'

const Home = () => {
  return (
    <div className='flex h-screen xl:flex-row flex-col justify-center items-center bg-gray-200'>
      <Dice />
      <Start />
    </div>
  )
}

export default Home
