import React from 'react'


import { useReducer } from 'react'

function reducer(state,action){

       switch(action.type){

          case "increment":

              return {count:state.count+1}
              break;
          case "decrement":

              return {count:state.count-1}
              break;  
           case "reset":

              return {count:0}
              break;  
           default:
               return state       

       }

}

function App() {
 
             
   const [state,dispatch] = useReducer(reducer,{count:1})

  return (
    <>
     <div>
      <div>
         <p className='text-xl  text-center'>{state.count}</p>
      </div>
        <button className=' text-lg bg-green-500 text-black m-5 rounded p-3' onClick={()=>{dispatch({type:"increment"})}}>Increment</button>
        <button className=' text-lg bg-red-500 text-black m-5 rounded p-3' onClick={()=>{dispatch({type:"decrement"})}}>Decrement</button>
        <button className=' text-lg bg-gray-500 text-black m-5 rounded p-3' onClick={()=>{dispatch({type:"reset"})}}>Reset</button>
     </div>
    </>
  )
}

export default App






