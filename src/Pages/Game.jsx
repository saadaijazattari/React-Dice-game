import React, { useState } from 'react'
import Game_score_selector from '../components/Game_score_selector.jsx'
import Dices from '../components/Dices.jsx'
import Rules from '../components/Rules.jsx'

const Game = () => {
  const [dice_num, setdice_num] = useState(1)
  const [selected_num, setselected_num] = useState(0)
  const [score, setscore] = useState(0)
  const [error, seterror] = useState("")
     const [rules, setrules] = useState(false)


function reset_game(){
    setscore(0)
    setdice_num(1)
    setselected_num(0)
}
  function rollDice() {
    if(!selected_num){
      seterror("Please select a number first!")
      return;
    } else if(selected_num){
      seterror("")
    }
    
  const randomNumber = Math.floor(Math.random() * 6) + 1;
  setdice_num(randomNumber);
  
  if(randomNumber === selected_num){
    setscore(prev => prev + selected_num)
    
  } else{
     setscore(prev => prev - 2)
     
  }
  
  setselected_num(0)

}
  
  return (
    <div className='relative h-screen w-full'>
      <Game_score_selector selected_num={selected_num} setselected_num={setselected_num} score={score} setscore={setscore} error={error}/>
      <Dices dice_num={dice_num} setdice_num={setdice_num} rollDice={rollDice} reset_game={reset_game} rules={rules} setrules={setrules}/>
      <Rules rules={rules}/>
    </div>
  )
}

export default Game
