import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { burger_Order } from '../stateMnage/burgerReduce';


function Burgers() {

  const burgerBuns=useSelector((state)=>state.Burger.burgerBuns )
  
  const dispatch=useDispatch()
  
    return (
      <div>
        <h2>Number of burger Base Available -{burgerBuns}</h2>
        <button onClick={()=>dispatch({type:burger_Order})}>Order Burger</button>
      </div>
    )
}



export default Burgers




