import React from "react";
import { useState } from "react";

function Form(){

   const [user, setUsers] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [data,setData]=useState([])

  const [error, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;

  function handleChange(e) {

    const { name, value } = e.target;
    setUsers((prev) => ({ ...prev, [name]: value }));
   setErrors((prev) => ({ ...prev, [name]: "" }));
   
  }

  function handleSubmit(e) {

   e.preventDefault();
   let newErrors={};

   if(!user.name.trim()){
    newErrors.name="Please enter the name"
   }
    if (!emailPattern.test(user.email)) {
      newErrors.email = "Invalid email address";
    }
    if (user.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);    
     if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully ✅");
      console.log("Form Data:", user);
      setData(prev=>([...prev,user]))
      setUsers({name:"",email:"",password:""})
    }

  }
  console.log(data);
  


  

  return (
    <>
      <div className="flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="shadow-2xl  w-96 rounded flex flex-col justify-start p-4 items-start"
        >
          <div className="p-2 flex flex-col w-full text-start">
            <label htmlFor="name" className="m-1">
              Name :
            </label>
            <input
              className="p-2 w-full rounded border"
              name="name"
              value={user.name}
              type="text"
              id="name"
              placeholder="enter the name"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{error.name}</p>
          </div>

          <div className="p-2 flex flex-col w-full text-start">
            <label htmlFor="email" className="m-1">
              Email :
            </label>
            <input 
              className="p-2 w-full rounded border"
              name="email"
              type="email"
              id="email"
              value={user.email}
              placeholder="123@gmail.com"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{error.email}</p>
          </div>

          <div className="p-2 flex flex-col w-full text-start mb-2">
            <label htmlFor="password" className="m-1">
              Password :
            </label>
            <input
              className="p-2 w-full rounded border"
              name="password"
              type="password"
              value={user.password}
              id="password"
              placeholder="12354668@*7"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{error.password}</p>
          </div>
          <button
            type="submit"
            className="bg-gray-700 text-white rounded p-2 w-full"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}

export default Form;
