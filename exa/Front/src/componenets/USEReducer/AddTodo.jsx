import React, { useState } from "react";
import TODOS from './TODOS.jsx'
import { useDispatch } from "react-redux";
import { addTodo } from "../slices/TodoSlice.jsx";

function AddTodo() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const dispatch = useDispatch();

  function onSubmitHandler(e) {
    e.preventDefault();
    const id = Date.now();
    if (name.length > 0 && desc.length > 0) {
      dispatch(addTodo({ id, name, desc }));
    }
    setName("");
    setDesc("");
  }

  return (
    <>
      <form action="" onSubmit={onSubmitHandler}>
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="enter the name"
          className="p-4 m-5 text-lg rounded border border-gray-500 outline-0 "
        />
        <input
          type="text"
          name="desc"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="enter the desc"
          className="p-4 m-5 text-lg rounded border border-gray-500 outline-0 "
        />
        <button
          className="p-4 m-5 text-lg rounded bg-green-500 cursor-pointer"
          type="submit"
        >
       
          ADD
        </button>
      </form>
       <TODOS/>
    </>
  );
}

export default AddTodo;






