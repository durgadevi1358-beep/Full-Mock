import React from 'react'
import { FaEdit } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";
function ListFetch({todo,handleCheck,handleEdit,handleDelete}) {
  return (
     <>
       <ul className='p-2 flex flex-col justify-center items-start m-2'>
        {
         todo && todo.map((item,index)=>{
             return <li className='flex gap-3 justify-center items-center text-center' key={index}>
                 <input type='checkbox' onChange={()=>handleCheck(item.id)} checked={item.checked}  />
                 <span  className={`text-lg ${item.checked ? "line-through text-gray-500" : ""}`}>{item.Name}</span>
                 <span  className={`text-lg ${item.checked ? "line-through text-gray-500" : ""}`}>{item.Hobbies}</span>
                 <FaEdit     onClick={()=>handleEdit(item.id)} className='text-lg text-green-700' />
                 <FaTrashAlt onClick={()=>handleDelete(item.id)} className='text-lg text-red-700' />
             </li>
         })
        }
        </ul>
       </>
  )
}

export default ListFetch


