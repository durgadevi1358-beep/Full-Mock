import React, { useContext } from 'react'
import { TodoContext } from './ContextTodo'
import { Link } from 'react-router-dom'
function ReadList() {

   const {values}=useContext(TodoContext)
  return (
    <div className='flex flex-col justify-center items-center '>
           <div className='shadow-2xl bg-white p-4 rounded flex flex-col items-start'>
             <h1 >Read a User Data</h1>
         
            <div className='p-2 flex flex-col items-start'>
           
                <p className='items-start'>Id:   {values.id}  </p>
                <p className=''>Name: {values.name}</p>
                <p className=''>Email: {values.email}</p>
                        
            </div>
            <Link to={"/listItems"}><button className='btn btn-sm btn-primary'>Back</button></Link>
               </div> 
         </div>
  )
}

export default ReadList