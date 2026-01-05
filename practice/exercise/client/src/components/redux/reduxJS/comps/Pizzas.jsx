
import React from 'react'
import { useSelector,useDispatch } from 'react-redux';

import { pizza_Order } from '../stateMnage/pizzaReduce';

function Pizzas() {
  const pizzaBase=useSelector((state)=>state.Pizza.pizzaBase )
  
  const dispatch=useDispatch()
  
    return (
      <div>
        <h2>Number of Pizza Base Available -{pizzaBase}</h2>
        <button onClick={()=>dispatch({type:pizza_Order})}>Order Pizza</button>
      </div>
    )
}

export default Pizzas

