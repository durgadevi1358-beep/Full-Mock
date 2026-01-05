import React, { useState } from "react";
import { useReducer } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";

const ACTIONS = {
  ADD_TODO: "add-todo",
  TOGGLE_TODO: "toggle-todo",
  UPDATE_TODO: "update-todo",
  REMOVE_TODO: "remove-todo",
};

function reducer(todos, action) {
  switch (action.type) {
    case ACTIONS.ADD_TODO:
      return [...todos, { id: Date.now(), flower:action.payload.flower, checked: false }]
      break;
     case ACTIONS.UPDATE_TODO:     
        return todos.map((todo)=>{
          if(todo.id ==action.payload.id){
            return {...todo,flower:action.payload.flower}
          }
        })
      break;
    case ACTIONS.TOGGLE_TODO:
      return todos.map((todo) => {
        if (todo.id == action.payload.id) {
         
          return { ...todo, checked: !todo.checked };
        }
        return todo;
      });
      break;
      case ACTIONS.REMOVE_TODO:
      return todos.filter((todo) => { 
         return   todo.id != action.payload.id})
      break;
    default:
      todos;
  }
}


function Todo() {
  const [flower, setFlower] = useState("");

  const [todos, dispatch] = useReducer(reducer, [
    {
      id: Date.now(),
      flower: "Rose",
      checked: true,
    },
  ]);



  function handleSubmit(e) {
 e.preventDefault()
    dispatch({ type: ACTIONS.ADD_TODO, payload: { flower: flower } });
    setFlower("");
  }

 
  return (
    <>
      <div>
        <form action="">
          <input
            value={flower}
            onChange={(e) => setFlower(e.target.value)}
            type="text"
            name="flower"
            placeholder="Todos Item"
            className="border border-rose-500 outline-0 text-lg p-3 m-8 rounded"
          />
          <button
            type="submit"
            className="bg-green-500 text-lg text-white p-3 m-2 rounded"
            onClick={handleSubmit}
          >
           ADD
          </button>
       
        <div className="m-8 p-2 ">
          <ul>
            {todos.map((todo, index) => {
              return (
                <li className={`w-72 mt-2 flex flex-1 flex-row items-center rounded ${todo.checked?"bg-gray-300":"bg-white"}`} key={index}>
                  <input
                    type="checkbox"
                    checked={todo.checked}
                    onChange={() =>
                      dispatch({
                        type: ACTIONS.TOGGLE_TODO,
                        payload: { id: todo.id },
                      })
                    }
                  />
                  <span className="m-2 text-3xl ">{todo.flower}</span>
                  <FaEdit 
                  style={{ color: "red", cursor: "pointer" }}
                    role="button"
                    tabIndex={0}
                    onClick={()=>{dispatch({type:ACTIONS.UPDATE_TODO,payload:{id:todo.id,flower:todo.flower}}) }}                  
                  />
                  <FaTrashAlt
                    style={{ color: "red", cursor: "pointer" }}
                    role="button"
                    tabIndex={0}
                    onClick={() =>  dispatch({
                        type: ACTIONS.REMOVE_TODO,
                        payload: { id: todo.id },
                      })}
                  />
                </li>
              );
            })}
          </ul>
        </div>
         </form>
      </div>
    </>
  );
}

export default Todo;
