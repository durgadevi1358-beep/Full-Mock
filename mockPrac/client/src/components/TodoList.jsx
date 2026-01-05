// 3️⃣ Todo List With LocalStorage

// Requirements:

// Add, edit, delete todos

// Mark complete

// Persist in localStorage

// Concepts Tested: state, useEffect, CRUD, persistence.

import React, { useEffect, useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("Items")) || []
  );
  const [item, setItem] = useState({ name: "" });
  const [edit, setEdit] = useState(false);
  const [currId, setCurrId] = useState(null);

  useEffect(() => {
    localStorage.setItem("Items", JSON.stringify(todos));
  }, [todos]);

  function handleClick() {
    if (item.name.length == 0) {
      return;
    }
    if (edit) {
      const updateTodo = todos.map((todo) => {
        return todo.id == currId ? { ...todo, name: item.name } : todo;
      });

      setTodos(updateTodo);
      setCurrId(null);
      setEdit(false);
    } else {
      let newId = todos.length == 0 ? 1 : todos[todos.length - 1].id + 1;

      setTodos((prev) => [...prev, { id: newId, name: item.name }]);
    }
    setItem({ name: "" });
  }

  const handleChange = (id) => {
       const selected = todos.find((t) => t.id === id);
    setItem({ name: selected.name });
    setEdit(true);
    setCurrId(id);
  };
  const handleDelete = (id) => {
    let filterTodo = todos.filter((todo) => todo.id !== id);
    setTodos(filterTodo);
  };

  return (
    <div>
      <div className="m-8">
        <input
          type="text"
          name="name"
          className="border rounded p-2"
          value={item.name}
          onChange={(e) => setItem({ name: e.target.value })}
          placeholder="Type"
        />

        <button
          onClick={handleClick}
          className="bg-gray-800 text-white p-2 mx-2 rounded"
        >
          {" "}
          {edit ? <span>Update</span> : <span>Add</span>}
        </button>
      </div>

      <div className="my-4">
        {todos &&
          todos.map((todo, i) => {
            return (
              <li key={todo.id} className="my-4">
                {todo.name}
                <button
                  onClick={() => handleChange(todo.id)}
                  className="bg-green-800 p-2 mx-2 rounded"
                >
                  edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="bg-red-800 p-2 mx-2 rounded"
                >
                  delete
                </button>
              </li>
            );
          })}
      </div>
    </div>
  );
}

export default TodoList;
