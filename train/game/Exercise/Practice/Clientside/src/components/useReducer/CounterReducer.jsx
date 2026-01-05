import React, { useReducer } from 'react'

function reducer(state,action){

    switch(action.type){

        case "increment":
            return {count:state.count+1} ;
        case "decrement":
            
                //  if(state.count==0){ 
                //    return  {count:0};
                // }
              return{ count:state.count-1} ;
         case "reset":
            return {count:0};       
          default :
           return state;

    }

}

function CounterReducer() {

   const [state,dispatch]=useReducer(reducer,{count:0})


  return (
   <>
   <div>
          <p>{state.count}</p>
          <button className='p-3 m-2 border' onClick={()=>dispatch({type:"increment"})} >increment</button>
          <button className='p-3 m-2 border' disabled={state.count==0} onClick={()=>dispatch({type:"decrement"})} >decrement</button>
          <button className='p-3 m-2 border' onClick={()=>dispatch({type:"reset"})} >reset</button>
   </div>
</>
  )
}

export default CounterReducer





