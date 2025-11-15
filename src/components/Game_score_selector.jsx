import React, { useState } from 'react'

const Game_score_selector = ({setselected_num, selected_num,score,error}) => {
  const numbers = [1, 2, 3, 4, 5, 6]
   
  

  return (
    <div>
      <div className='flex flex-col lg:flex-row items-center justify-around relative gap-4'>
        {/* Score Box */}
        <div className='flex flex-col items-center justify-center'>
          <h1 className='font-medium text-[50px]'>{score}</h1>
          <h1 className='font-medium text-2xl'>Total Score</h1>  {}
        </div>

        {/* Dice Boxes */}
        
        <p className='text-red-600 absolute top-45 left-20 sm:top-55 sm:left-20 lg:top-30 lg:left-auto lg:right-60 lg:text-lg'>{error}</p>  {/* eror message */}
        <div className='flex gap-2 sm:gap-4 relative'>
          {numbers.map((num, idx) => (
            
            <div
              key={idx}
              onClick={() => setselected_num(num)}
              className={`border w-11 h-11 sm:h-19 sm:w-19 flex justify-center items-center cursor-pointer ${
                num === selected_num ? 'bg-black text-white' : 'bg-white text-black'
              }`}
            >
              <h1 className='font-medium text-lg sm:text-xl'>{num}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Game_score_selector
