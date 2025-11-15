import React from 'react'
import { Link } from 'react-router-dom';

const Start = () => {
  return (
    <div className='w-full xl:w-1/2 flex justify-center  items-center'>
      <div className=''>
      <h1 className='text-5xl sm:text-7xl 2xl:text-9xl xl:text-8xl md:text-8xl lg:text-9xl font-bold mb-8'>Dice Game</h1>
      <div className='flex justify-center'>
      <button className='bg-black text-white 2xl:text-2xl sm:text-base lg:text-xl md:text-lg py-2.5 px-8.5 text-sm rounded cursor-pointer'><Link to="/game">Start game</Link></button>

      </div>
      </div>
    </div>
  )
}

export default Start




