import React from "react";
import { IoMdAddCircle } from "react-icons/io";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

function TodosCreate() {
  const [todo, setTodo] = useState("");
  const navigate = useNavigate();
  function handleChange(e) {
    const { name, value } = e.target;

    setTodo((prev) => ({ ...prev, [name]: value }));
  }

  async function handleClick() {
    const data = {
      id: Date.now().toString(),
      name: todo.name,
      color: todo.color,
      complete: true,
    };

    const res = await axios.post("http://localhost:3031/todos", data);
    navigate("/listTodo");
  }

  return (
    <>
      <div className="p-2 flex flex-col">
        <div className="flex justify-center items-center">
          <input
            onChange={handleChange}
            name="name"
            value={todo.name}
            className="p-2 m-2 border-1 border-black"
            type="text"
            placeholder="enter the name"
          />
          <input
            onChange={handleChange}
            name="color"
            value={todo.color}
            className="p-2 m-2 border-1 border-black"
            type="text"
            placeholder="enter the color"
          />
          <IoMdAddCircle
            onClick={handleClick}
            className={`p-2 text-6xl cursor-pointer ${(!todo.name || !todo.color) && "opacity-50 cursor-not-allowed"}`}
          />
        </div>
      </div>
    </>
  );
}

export default TodosCreate;
