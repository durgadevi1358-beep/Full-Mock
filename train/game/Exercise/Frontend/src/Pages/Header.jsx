import React from 'react'
import cloud from "../assets/cloud.png"
function Header() {
  return (
    
    <>
    <div className='flex flex-row justify-center items-center p-2'>
        <h2 className='text-emerald-800 p-2'>Weather Card</h2>
        <img className='w-8 rounded-full h-8' src={cloud} alt="cloud"/>
    </div>
    </>
  )
}

export default Header











