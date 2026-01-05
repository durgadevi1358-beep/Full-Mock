// 1️⃣ Build a Character Counter Component

// Requirements:

// Textarea

// Show:

// Total characters

// Remaining characters (max 200)

// Turn counter red when remaining < 20

// Concepts Tested: controlled components, state, conditional styling.


import React ,{ useState} from 'react'

function Counter(){


    let [textLength,setTextLength]=useState(0)
    let max=200
  
    function handleCheck(e){
      let length=e.target.value.length;
      setTextLength(length);   
    }

    let limitReached=textLength>=200;
    let percent=textLength/200*100;

  return (
    <div className='flex flex-col justify-center items-center m-4'>
        <div className='flex justify-center items-center p-2'>
            <textarea className='border border-black rounded p-1 w-96 ' disabled={limitReached} onChange={handleCheck}  placeholder='Type your message here' rows={12} cols={40} />
        </div>
      
          <div className='border border-black rounded p-1 w-96 '>
            <div className={`h-2 rounded ${max-textLength <20 ?  "bg-red-500" :"bg-green-700" }`}  style={{width:`${percent}%`}} ></div>
          </div>
       
    </div>
  )
}

export default Counter






















