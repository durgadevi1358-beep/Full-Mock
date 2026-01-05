// 🔟 Form Validation Component

// Requirements:

// Fields: name, email, password

// Show errors live

// Disable submit unless valid

// Concepts Tested: controlled forms, validation.


import React, { useState } from 'react'

function Validation() {

    const [formDetails,setFormDetails] =useState({name:"",email:"",password:""})
    const [error,setError] =useState({name:"",email:"",password:""})
   const regex=/^[a-zA-Z0-9.%*_+-]+@[a-zA-Z]{4,}\.[a-z]{2,}$/

function handleError(){

    let newErrors={}

    if(!formDetails.name.trim()){
        newErrors.name="Name is required"
    }else if (formDetails.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
  
    if(!formDetails.email.trim()){
        newErrors.email="Email is required"

    }else if (!regex.test(formDetails.email)) {
     newErrors.email="Invalid email format"
    }
  
      if (!formDetails.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formDetails.password.length < 6) {
      newErrors.password = "Password must be 6+ characters";
    }
    setError(newErrors);
    return newErrors;

}

function handleSubmit(){
    const validation=handleError();

    const hasError=Object.values(validation).some((val)=>val!=="");

    if(!hasError){
        alert("form submitted successfully")
    }
}

  return (
    <div className='flex flex-col justify-center'>

 <div className='m-2 flex flex-col p-4 rounded shadow-xl'>
        <div className='m-2 flex flex-col' > 
            <label htmlFor='name'>Name:</label>
            <input id="name" type='text' placeholder="Enter the name"  value={formDetails.name}
            onChange={(e) =>
              setFormDetails({ ...formDetails, name: e.target.value })
            }
            onBlur={handleError}
            className="border-black border rounded p-2" />
            {error && <p className='pt-1 text-red-700'>{error.name}</p>}
        </div>
        <div className='m-2 flex flex-col'>
             <label htmlFor='email'>Email:</label>
            <input id="email" type='email' placeholder="anyname@gmail.com" value={formDetails.email}
            onChange={(e) =>
              setFormDetails({ ...formDetails, email: e.target.value })
            }
            onBlur={handleError}
            className="border-black border rounded p-2" />
            {error && <p className='pt-1 text-red-700'>{error.email}</p>}
        </div>
        <div className='m-2 flex flex-col'>
             <label htmlFor='password' >Password:</label>
            <input id="password" type="password"  value={formDetails.password}
            onChange={(e) =>
              setFormDetails({ ...formDetails, password: e.target.value })
            }
            onBlur={handleError}
            className="border-black border rounded p-2" />
            {error && <p className='pt-1 text-red-700'>{error.password}</p>}
        </div>
        <button onClick={()=>handleSubmit()}        className={`rounded p-2 my-4 cursor-pointer text-white 
            ${
              Object.values(error).some((e) => e !== "") ||
              !formDetails.name ||
              !formDetails.email ||
              !formDetails.password
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gray-700 hover:bg-gray-800"
            }`}
          disabled={
            Object.values(error).some((e) => e !== "") ||
            !formDetails.name ||
            !formDetails.email ||
            !formDetails.password
          }>Submit</button>
        
    </div>
    </div>
   
  )
}

export default Validation


