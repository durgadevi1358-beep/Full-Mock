import React from 'react'

import { useState } from 'react'
function Counter() {

  const [count, setCount]=useState(0)
    

  return (
<>
   <div>
          <p>{count}</p>
          <button className='p-3 m-2 border' onClick={()=>setCount(prev=>prev+1)} >increment</button>
          <button className='p-3 m-2 border' onClick={()=>setCount(prev=>
            {
              if(prev==0){
                return 0;
              }

             return prev-1

            })} >decrement</button>
          <button className='p-3 m-2 border' onClick={()=>setCount(0)} >reset</button>
   </div>
</>
  )
}

export default Counter


