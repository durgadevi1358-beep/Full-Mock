import React, { useState } from 'react'

import axios from "axios"

import FirebaseLists from './FirebaseLists';
function Firebase() {


const [userData,setUserData]=useState({name:"",email:"",message:""});

function handleChange(e){
    const {name,value}=e.target;

    setUserData((prev)=>({...prev,[name]:value}))
}

function handleSubmit(){
    if(userData.name==" " || userData.email==" " || userData.message==""){
        alert("Please Fill all The Fields")
        return;
    }

    const data=async()=>{
   const response=await axios.post("https://practicepro-23cf5-default-rtdb.asia-southeast1.firebasedatabase.app/message.json",{
        name:userData.name,
        email:userData.email,
        message:userData.message
    })
 

    }

 data()

 
  
}




  return (
    <>
     <div className='flex flex-col justify-center items-center  '>
        <form className='p-24 shadow-md m-8 w-1/2 h-3/4 flex flex-col justify-center items-center '>
            <input className='p-2 rounded border-1 m-2 w-full border-black ' onChange={((e)=>handleChange(e))} value={userData.name} name='name' type='text' placeholder='Enter the userName' />
            <input className='p-2 rounded border-1 m-2 w-full border-black ' onChange={((e)=>handleChange(e))} value={userData.email} name='email' type='email' placeholder='Enter the email' />
            <input className='p-2 rounded border-1 m-2 w-full border-black ' onChange={((e)=>handleChange(e))} value={userData.message} name='message' type='text' placeholder='Enter the message' />
            <button onClick={handleSubmit} type='button' className='border-1 bg-slate-400 rounded p-2 hover:bg-red-600 hover:text-white transition-all'>Submit</button>
       
       <FirebaseLists/>
        </form>

     </div>
    </>
  )
}

export default Firebase










