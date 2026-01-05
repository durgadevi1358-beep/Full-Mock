import React, { useState } from 'react'

function Login() {
  
    const [login, setLogin]=useState(false)
  
    return (
    <div>
       <button type='button' onClick={()=> setLogin(!login)}>{!login? "LOGIN" : "LOGOUT" }</button>
   <p> {login?"Welcome Back": "Please log in"}</p>

    </div>
  )
}

export default Login



