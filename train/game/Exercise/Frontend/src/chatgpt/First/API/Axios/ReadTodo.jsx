import axios from 'axios'
import React, { useEffect,useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function ReadTodo(){

  const [values,setValues]=useState([])
  const {id}=useParams()

  useEffect(()=>{
    const data=async()=>{
   const userData=await axios.get("http://localhost:3030/userTodo/"+id)
     console.log(userData);
     setValues(userData.data)
    } 
    data()     
  },[])
 
  
  return (
    <>
      <div className='flex flex-col justify-center items-center '>
        <div className='shadow-2xl bg-white p-4 rounded flex flex-col items-start'>
          <h1 >Read a User Data</h1>
      
         <div className='p-2 flex flex-col '>
        
             <p className='items-start'>Id:   {values.id}  </p>
             <p className=''>Name: {values.name}</p>
             <p className=''>Like: {values.like}</p>
                     
         </div>
         <Link to={"/TodoLists"}><button className='btn btn-sm btn-primary'>Back</button></Link>
            </div> 
      </div>
    </>
  )
}

export default ReadTodo