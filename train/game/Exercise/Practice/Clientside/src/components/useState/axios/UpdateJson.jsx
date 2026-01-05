import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";

function UpdateJson() {
  const [todo, setTodo] = useState({ name: "", color: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const res = async () => {
      const todos = await axios.get("http://localhost:3031/todos/" + id);
      console.log(todos.data);
      setTodo(todos.data);
    };
    res();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setTodo((prev) => ({ ...prev, [name]: value }));
  }

  function handleUpdate() {
    const res = async () => {
      const todos = await axios.put("http://localhost:3031/todos/" + id, todo);
      console.log(todos.data);
      setTodo(todos.data);
      navigate("/listTodo");
    };
    res();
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
          <Link
            to={"/listTodo"}
            className="p-2 m-2 bg-slate-500 rounded text-white "
          >
            Back
          </Link>
          <button
            className="bg-fuchsia-800 text-white p-2 rounded"
            onClick={handleUpdate}
          >
            Save
          </button>
        </div>
      </div>
    </>
  );
}

export default UpdateJson;
