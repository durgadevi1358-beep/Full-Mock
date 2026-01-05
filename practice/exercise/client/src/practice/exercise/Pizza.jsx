
import React from 'react'

import { useSelector,useDispatch } from 'react-redux';
import { Pizza_Order } from '../redux/PizzaSlice';


function Pizza() {

    const pizzaBase=useSelector((state)=>state.Pizza.pizzaBase);
   
   const dispatch=useDispatch()

  return(
    <div>
       <h2>Number of pizzaBase - {pizzaBase}</h2>
       <button onClick={()=>dispatch(Pizza_Order())}>PizzaOrder</button>
    </div>
  )
}

export default Pizza


