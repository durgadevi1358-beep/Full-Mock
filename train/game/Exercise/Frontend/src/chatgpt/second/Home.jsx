
import React from 'react'
import { Link } from 'react-router-dom'
function Home() {
  return (
     <div>
        <div>
                <Link to={"/home"}>    <button type='button' className=' text-black p-2 m-2 border-2 cursor-pointer rounded hover:border-gray-400 transition-all hover:text-white visited:text-white hover:bg-gray-500 active:' >Home    </button></Link>
                <Link to={"/profile"}><button type='button' className='text-black p-2 m-2 border-2 cursor-pointer rounded hover:border-gray-400 transition-all hover:text-white visited:text-white hover:bg-gray-500 active:' >Profile </button></Link>
                <Link to={"/settings"}><button type='button' className='text-black p-2 m-2 border-2 cursor-pointer rounded hover:border-gray-400 transition-all hover:text-white visited:text-white hover:bg-gray-500 active:' >Settings</button></Link>
             </div>
        <h2>Home</h2>
        <p>Welcome! This is the Home tab content. Click the other tabs or use Left/Right arrow keys</p>
    </div>
  )
}

export default Home
