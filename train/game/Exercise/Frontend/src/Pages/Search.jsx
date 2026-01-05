import React from 'react'
import { CiSearch } from "react-icons/ci";
function Search({search,handleChange,handleInput,handleClick}) {



  return (
   <>
   <div className='m-2 w-full flex flex-row justify-center items-center'>
    <input type='search' onChange={(e)=>handleChange(e)} value={search} onKeyDown={handleInput} name='search'
     className={`border-red-600 outline-none border-1 text-white bg-transparent rounded-full w-3/4 p-2 placeholder-slate-700  `} placeholder="enter the city" />
   <div className='p-1 m-2 border-1 rounded-full border-red-600'>
    <CiSearch className='w-8 h-8 ' onClick={handleClick}/>
    </div>
    </div>
   </>
  )
}

export default Search







