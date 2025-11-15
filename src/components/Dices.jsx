import React, { useState } from 'react'

const Dices = ({dice_num,rollDice,reset_game,rules ,setrules}) => {

  


  return (

    <div className='w-full h-auto flex items-center justify-start flex-col '>
      <img src={`/images/dice_${dice_num}.png`}  alt="dice 1" className='cursor-pointer mt-10 mb-8 w-40 sm:w-50 lg:w-60 2xl:w-75' onClick={rollDice}/>
      <button onClick={reset_game} className='border py-2 px-16 text-base sm:text-lg 2xl:text-xl rounded cursor-pointer mb-8' >Reset Score</button>
      <button className={`border py-2 px-16 bg-black text-base sm:text-lg 2xl:text-xl text-white rounded cursor-pointer mb-10`} onClick={()=>setrules(!rules)}>{rules? 'Hide rules' : 'Show rules'}</button>
      
    </div>
  )
}

export default Dices
