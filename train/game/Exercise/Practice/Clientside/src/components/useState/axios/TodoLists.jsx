import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router";

function TodoLists() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const items = await axios.get("http://localhost:3031/todos");
      setTodos(items.data);
    };
    fetchData();
  }, []);

  function handleDelete(id) {
    const userData = async () => {
      const data = await axios.delete("http://localhost:3031/todos/" + id);

      location.reload();
    };
    userData();
  }

  async function handleChange(id) {
    const items = todos.map((todo) => {
      return todo.id === id ? { ...todo, complete: !todo.complete } : todo;
    });

    const item = items.filter((itm) => itm.id === id);
    setTodos(items);

  await axios.put("http://localhost:3031/todos/" + id, item[0]);


  }

  return (
    <>
      <div className="p-2 flex flex-col justify-center items-center">
        <ul className="flex  flex-col justify-start items-start">
          {todos ? (
            todos.map((todo, i) => {
              return (
                <li
                  key={todo.id}
                  className="flex text-xl bg-gray-400 rounded p-2 m-2 justify-start items-center gap-2 text-center"
                >
                  <input
                    type="checkbox"
                    onChange={() => handleChange(todo.id)}
                    checked={todo.complete}
                  />
                  <span className={todo.complete ? "line-through text-gray-600" : ""}>{todo.name}</span>
                  <span className={todo.complete ? "line-through text-gray-600" : ""}>{todo.color}</span>
                  <Link to={"/updateJson/" + todo.id}>
                    <FaEdit className="cursor-pointer text-amber-400" />
                  </Link>
                  <FaTrash
                    className="cursor-pointer text-red-500"
                    onClick={() => handleDelete(todo.id)}
                  />
                </li>
              );
            })
          ) : (
            <></>
          )}
        </ul>
      </div>
    </>
  );
}

export default TodoLists;
