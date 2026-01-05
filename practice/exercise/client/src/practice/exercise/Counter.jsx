import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {Increment,Decrement,Reset,IncrementByNumber} from "../redux/CounterSlice.js"
function Counter() {

    const [number,setNumber] =useState(1)

    const count=useSelector((state)=>state.Counter.count)

    const dispatch=useDispatch();



  return (
    <div>
        <h2>Counter: <span>{count}</span></h2>
        <button className='p-2 m-5 border border-black rounded' onClick={()=>dispatch(Increment())}>Increment(++)</button>
        <button className='p-2 m-5 border border-black rounded' onClick={()=>dispatch(Decrement())}>Decrement(--)</button>
        <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)} className='p-2 m-5 border border-black rounded'/>
        <button className='p-2 m-5 border border-black rounded' onClick={()=>dispatch(IncrementByNumber(Number(number)))}>IncrementByNumber</button>
        <button className='p-2 m-5 border border-black rounded' onClick={()=>dispatch(Reset())}>Reset</button>
    </div>
  )
}

export default Counter

