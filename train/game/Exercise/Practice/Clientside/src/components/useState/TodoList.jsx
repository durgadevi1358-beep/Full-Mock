import React, { useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";

import { useState } from "react";
function TodoList() {
  const [items, setItems] = useState(
    JSON.parse(localStorage.getItem("data")) || []
  );
  const [edit, setEdit] = useState(false);
  const [newItems, setNewItems] = useState({ name: "", color: "" });
  const [checkedId, setCheckedId] = useState(null);

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(items));
  }, [items]);

  function handleCheck(e) {
    const { name, value } = e.target;
    setNewItems((prev) => ({ ...prev, [name]: value }));
  }

  function handleCheckbox(id) {
    const result = items.map((item) =>
      item.id === id ? { ...item, complete: !item.complete } : item
    );
    setItems(result);
  }

  function handleClick(e) {
    e.preventDefault();
    if (!newItems.name || !newItems.color) {
      return null;
    }

    if (edit) {
      const result = items.map((item) =>
        item.id === checkedId
          ? { ...item, name: newItems.name, color: newItems.color }
          : item
      );

      setItems(result);
      setNewItems({ name: "", color: "" });
      setEdit(false);
      return setCheckedId(null);
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: items.length + 1,
          name: newItems.name,
          color: newItems.color,
          complete: true,
        },
      ]);
      return setNewItems({ name: "", color: "" });
    }
  }

  function handleUpdate(id) {
    const result = items.find((item) => item.id === id);
    setNewItems(result);
    setCheckedId(id);
    setEdit(true);
  }

  function handleDelete(id) {
    const result = items.filter((item, i) => item.id !== id);
    setItems(result);
  }

  return (
    <>
      <div className="flex flex-col">
        <div className="flex flex-row justify-center items-center gap-2 ">
          <input
            onChange={handleCheck}
            value={newItems.name}
            name="name"
            className="p-2 w-64 border-1 border-black"
            type="text"
            placeholder="enter the name"
          />
          <input
            onChange={handleCheck}
            value={newItems.color}
            name="color"
            className="p-2 w-64 border-1 border-black"
            type="text"
            placeholder="enter the color"
          />
          <button
            onClick={handleClick}
            className={`text-white p-2 rounded ${
              edit ? "bg-sky-700 " : " bg-green-600"
            }`}
          >
            {edit ? "SAVE" : "ADD"}
          </button>
        </div>

        <div className="flex items-center justify-center m-2">
          <ul className="flex flex-col ">
            {items?.map((item, i) => {
              return (
                <li
                  key={item.id}
                  className="flex  gap-1  p-2 bg-slate-400 border rounded "
                >
                  <input
                    type="checkbox"
                    onChange={() => handleCheckbox(item.id)}
                    checked={item.complete}
                  />
                  <span>{item.name}</span>
                  <span>{item.color}</span>
                  <FaEdit
                    onClick={() => handleUpdate(item.id)}
                    className="text-orange-300 text-2xl cursor-pointer"
                  />
                  <FaTrash
                    onClick={() => handleDelete(item.id)}
                    className="text-red-500 text-2xl cursor-pointer"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

export default TodoList;
