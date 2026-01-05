import React from 'react'

import { connect } from 'react-redux'
import { burgerOrder } from '../redux/slices/BurgerReducer'

function Burger(props) {

  console.log(props);
  
  
    return (
      <div>
        <h2>Number of burger Base Available - {props.burgerBase} </h2>
        <button onClick={props.burgerOrder}>Order Burger</button>
      </div>
    )
}




const mapStateToProps=(state)=>{
 return{

  burgerBase:state.Burger.burgerBase
 } 
}

const mapDispatchToProps=(dispatch)=>{
  
  return{
    burgerOrder:()=>dispatch(burgerOrder())
  }

}

export default connect(mapStateToProps,mapDispatchToProps)(Burger)

