import React from 'react'
import { FaEdit } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";

function Items({items,handlechecked,handleEdit,handleDelete}) {
  
  
  return (
<>
<div>  
       <ul className="flex flex-col">
            {items?.map((item, index) => {
              return (
                <li
                  key={index}
                  className="m-2 bg-gray-500 flex gap-2 justify-center items-center p-3 rounded"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={()=>handlechecked(item.id)}
                  />

                  <span className="text-xl">{item.name}</span>
                  <span className="text-xl">{item.prof}</span>
                  <FaEdit className="text-xl cursor-pointer text-green-800"   onClick={()=>handleEdit(item.id)} />
                  <FaTrashAlt className="text-xl cursor-pointer text-red-800" onClick={()=>handleDelete(item.id)} />
                </li>
              );
            })}
          </ul>
        </div>
</>
  )
}

export default Items

