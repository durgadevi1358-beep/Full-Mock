import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Burger_Order } from '../redux/BurgerSlice';

function Burger(){

   const burgerBuns=useSelector(state=>state.Burger.burgerBuns)
   
   const dispatch=useDispatch();



  return(
    <div>
       <h2>Number of burgerBuns - {burgerBuns}</h2>
       <button onClick={()=>dispatch(Burger_Order())}>BurgerOrder</button>
    </div>
  )
}

export default Burger

