import React, { useContext } from 'react'
import { useState } from 'react'
import { formContext } from './FormContext';

function FormData() {

const {addFormData ,submittedFormData} =useContext(formContext);

const [formData,setFormData] =useState({name:"",email:"",password:"",confirm_password:""});
const [errors, setErrors] = useState({});
const [submittedData, setSubmittedData] = useState(null);

let checkEmailFormat=  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

console.log(submittedFormData);


function validate(){
    console.log(formData)
    let newErrors={};
if(formData.name.length<3){
    newErrors.name="The name should be above 3 characters"
}
if(!checkEmailFormat.test(formData.email)){  newErrors.email="Please check the email format"
}
if(formData.password.length<6){
    newErrors.password="The password should be above 6 characters"
}
if (
  formData.confirm_password.length < 6 ||
  formData.confirm_password !== formData.password
) {
  newErrors.confirm_password =
    "Passwords must match and be at least 6 characters";
}

setErrors(newErrors);

return Object.keys(newErrors).length === 0;

}

function handleSubmit(){
    if(validate()){
        addFormData(formData);
        setSubmittedData(formData);
        setFormData({name:"",email:"",password:"",confirm_password:""})
    }
}

  return (
   <>
      <div>
          <div>
              <label htmlFor='name'>Full Name:</label>
              <input  className='border-black border-2 rounded p-2 m-2' id="name" name="name" type="text" placeholder="enter the name"
               onChange={(e)=>setFormData((prev)=>({...prev,[e.target.name]:e.target.value}))} />
              <p className='text-red-600'>{errors.name}</p>
          </div>
          <div>
              <label htmlFor='email'>Email:</label>
              <input  className='border-black border-2 rounded p-2 m-2' id="email" name="email" type="email" placeholder="123fdgfd@gmail.com"
              onChange={(e)=>setFormData((prev)=>({...prev,[e.target.name]:e.target.value}))} />
              <p className='text-red-600'>{errors.email}</p>
          </div>
          <div>
              <label htmlFor='password'>Password:</label>
              <input className='border-black border-2 rounded p-2 m-2' id="password" name="password" type="password" placeholder="password"
              onChange={(e)=>setFormData((prev)=>({...prev,[e.target.name]:e.target.value}))} />
              <p className='text-red-600'>{errors.password}</p>
          </div>
          <div>
              <label htmlFor='confirm-password'>Confirm Password:</label>
              <input className='border-black border-2 p-2 m-2 rounded' id='confirm-password' name="confirm_password" type="password" placeholder="confirm password" 
              onChange={(e)=>setFormData((prev)=>({...prev,[e.target.name]:e.target.value}))}    
              />
               <p className='text-red-600'>{errors.confirm_password}</p>
          </div>

          <button className='bg-black p-2 m-2 text-white' onClick={()=>handleSubmit()} type="button">Submit</button>
      </div>
      <div>
         {submittedData && <p>{submittedData.name}</p>}
    
      </div>
   </>
  )
}

export default FormData




