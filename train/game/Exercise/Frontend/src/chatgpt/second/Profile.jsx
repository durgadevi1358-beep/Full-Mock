import React from 'react'
import { Link } from 'react-router-dom'
function Profile() {
  return (
    <div>
        <div>
                <Link to={"/home"}>    <button type='button' className=' text-black p-2 m-2 border-2 cursor-pointer rounded hover:border-gray-400 transition-all hover:text-white visited:text-white hover:bg-gray-500 active:' >Home    </button></Link>
                <Link to={"/profile"}><button type='button' className='text-black p-2 m-2 border-2 cursor-pointer rounded hover:border-gray-400 transition-all hover:text-white visited:text-white hover:bg-gray-500 active:' >Profile </button></Link>
                <Link to={"/settings"}><button type='button' className='text-black p-2 m-2 border-2 cursor-pointer rounded hover:border-gray-400 transition-all hover:text-white visited:text-white hover:bg-gray-500 active:' >Settings</button></Link>
             </div>
        <h2>Profile</h2>
        <p>Profile details go here. You can render forms, lists, or anything you like</p>
    </div>
  )
}

export default Profile
