import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateTodo } from "../slices/TodoSlice.jsx";

function UpdateTodo() {
  const { id } = useParams();

  const todo = useSelector((state) => state.todos);
  const existingData = todo.filter((item) => item.id == id);

  const { name, desc } = existingData[0];

  const [uname, setUName] = useState(name);
  const [udesc, setUDesc] = useState(desc);
  let navigate = useNavigate();

  const dispatch = useDispatch();

  function onSubmitHandler(e) {
    e.preventDefault();
    dispatch(updateTodo({ id: id, uname, udesc }));

    setUName("");
    setUDesc("");
    navigate("/");
  }

  return (
    <>
      <form action="" onSubmit={onSubmitHandler}>
        <input
          type="text"
          name="name"
          value={uname}
          onChange={(e) => setUName(e.target.value)}
          placeholder="enter the name"
          className="p-4 m-5 text-lg rounded border border-gray-500 outline-0 "
        />
        <input
          type="text"
          name="desc"
          value={udesc}
          onChange={(e) => setUDesc(e.target.value)}
          placeholder="enter the desc"
          className="p-4 m-5 text-lg rounded border border-gray-500 outline-0 "
        />
        <button
          className="p-4 m-5 text-lg rounded bg-green-500 cursor-pointer"
          type="submit"
        >
          UPDATE
        </button>
      </form>
    </>
  );
}

export default UpdateTodo;
