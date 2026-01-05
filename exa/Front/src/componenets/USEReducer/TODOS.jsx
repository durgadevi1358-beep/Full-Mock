import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaTrashAlt } from "react-icons/fa";
import { Link,useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import {deleteTodo} from "../slices/TodoSlice.jsx";

function TODOS() {
  const todo = useSelector((state) => state.todos);
const dispatch=useDispatch()
  function onDelete(id){
     console.log(id);
     
     dispatch(deleteTodo(id))
  }

  return (
    <div className="m-5 ">
      <ul>
        {todo &&
          todo.map((item, index) => {
            return (
              <li
                key={index}
                className="m-5 w-[450px] bg-gray-400 rounded flex p-2 flex-row items-center justify-between "
              >
                <span className="text-lg   p-2">{item.name}</span>
                <span className="text-lg p-2">{item.desc}</span>
               <Link to={`/UpdateTodo/${item.id}`}> <FaEdit className="cursor-pointer rounded text-4xl  hover:text-yellow-500 "/></Link>
                <FaTrashAlt onClick={()=>onDelete(item.id)} className="cursor-pointer rounded text-4xl  hover:text-red-500 "  />
              </li>
            );
          })}
      </ul>
    </div>
  );
}

export default TODOS;







