import React, { useState } from 'react'
import colorNames from "colornames"

function Colors() {

   const [color,setColor] =useState("empty value")
   const [hexColor,setHexColor] =useState(null)
   const [textColor,setTextColor] =useState(false)
   console.log(color);
   
function handleChange(e){
    setColor(e.target.value)
    setHexColor(colorNames(e.target.value))
}

  return (

    <>
      <div className='flex flex-col gap-3 justify-center items-center'>
          <div className={`w-64 h-56 border-black border-2 text-center flex flex-col items-center justify-center text-xl 
            `}style={{backgroundColor:color }}>
            <p style={{ color:textColor?"#fff":"#000" }}>{hexColor}</p>
             <p style={{ color:textColor?"#fff":"#000" }}>{color}</p>
            </div>
          <input onChange={handleChange} className='p-2 border-2 border-black w-72' type='text' placeholder='enter the color name'/>
       <button
        className='bg-slate-900 text-white p-4 w-68 rounded hover:bg-white hover:text-black hover:border-2 hover:border-gray-900'
         onClick={()=>setTextColor(!textColor)}>Toggle text color</button>
      </div>
    
    </>
   
  )
}

export default Colors