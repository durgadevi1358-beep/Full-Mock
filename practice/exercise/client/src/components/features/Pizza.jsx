import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {pizzaOrder} from "../redux/slices/PizzaReducer"

function Pizza() {

 const pizzaBase =useSelector(state=>state.Pizza.pizzaBase)
const [number,setNumber] =useState(1)

 const dispatch=useDispatch()

  return (
    <div>
      <h2>Number of Pizza Base Available - {pizzaBase} </h2>
      <input type='number' className='border border-black p-2' value={number} onChange={(e)=>setNumber(e.target.value)}/>
      <button className='p-5 m-2 border-black border rounded' onClick={()=>dispatch(pizzaOrder())}>Order Pizza</button>
      <button className='p-5 m-2 border-black border rounded' onClick={()=>dispatch(pizzaOrder(number))}>Customer Choice</button>
    </div>
  )
}

export default Pizza

