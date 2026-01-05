import React, { useState } from 'react'

import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth,db } from './Firebase';
import {setDoc,doc  } from "firebase/firestore";

function Signin() {
 
const [email ,setEmail]=useState("") ;
const [password,setPassword]=useState("")


const handleregister=async(e)=>{
e.preventDefault()
try {
    
   await createUserWithEmailAndPassword(auth, email, password)
 
    console.log(auth.currentUser)

   const user=auth.currentUser
   console.log(user.uid);

   if(user){
       await setDoc(doc(db,"Users",user.uid),{
        email:user.email,
        
       })
   }

} catch (error) {
    console.log(error.message);
    
}
}




  return (
    <>
    <div className='flex flex-col justify-center items-center m-20'>
       <input onChange={(e)=>setEmail(e.target.value)} name='email' className='p-2 m-2 border-1 rounded border-black ' type='email' placeholder='123@gmail.com'/>
       <input onChange={(e)=>setPassword(e.target.value)} name='password' className='p-2 m-2 border-1 rounded border-black ' type='password' placeholder='password' />
       <button className='bg-green-500 rounded p-2' onClick={handleregister}>Submit</button>
    </div>
    </>
  )
}

export default Signin

