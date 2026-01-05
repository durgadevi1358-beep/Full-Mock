import React from 'react'
import { useState } from 'react'

function Toggle() {

    const [theme,setTheme]=useState(false)

  return (
    <div className='mt-5'>

           <button type="button" onClick={()=>setTheme(!theme)}
            className={`${!theme?"bg-slate-900":"bg-slate-300"} ${!theme?"text-white":"text-black"}
             border p-2 w-48 rounded `} >{theme?"Dark":"Light"}</button>

    </div>
  )
}

export default Toggle

