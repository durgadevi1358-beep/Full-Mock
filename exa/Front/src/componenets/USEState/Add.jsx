import React from "react";
import { useState } from "react";

import { FaTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";

function add() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Durga",
      prof: "web developer",


      
    },
  ]);

  const [newItems, setNewItems] = useState({ name: "", prof: "" });
  const [currentId, setCurrentId] = useState(null);
  const [edit, setEdit] = useState(false);

  function onChangeHandler(e) {
    if (e.target == "") {
      return null;
    }

    let name = e.target.name;
    let value = e.target.value;

    setNewItems((data) => ({ ...data, [name]: value }));

    
  }

  function onSubmitHandler(e) {
    e.preventDefault();

    if (newItems.name.length <= 0 || newItems.prof.length <= 0) {
      return null;
    } else {
      if (edit) {
        const editItems = items.map((item) => {
          return item.id === currentId
            ? { ...item, name: newItems.name, prof: newItems.prof }
            : item;
        });

        setItems(editItems);
        setCurrentId(null);
        setNewItems({ name: "", prof: "" });
        setEdit(false);
      } else {
        setItems([
          ...items,
          { id:items.length+1, name: newItems.name, prof: newItems.prof },
        ]);
        setNewItems({ name: "", prof: "" });
      }
    }
  }

  function onEdit(id) {
    console.log(items);
    
    const listItems = items.find((item) => id == item.id);

    setNewItems(listItems);
    setCurrentId(id);
    setEdit(true);
  }

  function ondelete(id) {
    const listItems = items.filter((item) => id !== item.id);

    console.log(listItems);
    
    setItems(listItems);
  }

  return (
    <>
      <form action="" onSubmit={onSubmitHandler}>
        <input
          type="text"
          name="name"
          onChange={(e) => onChangeHandler(e)}
          value={newItems.name}
          placeholder="Todos Name"
          className="p-4 m-5 text-lg rounded border border-gray-500 outline-0 "
        />
        <input
          type="text"
          name="prof"
          onChange={(e) => onChangeHandler(e)}
          value={newItems.prof}
          placeholder="Todos Profession"
          className="p-4 m-5 text-lg rounded border border-gray-500 outline-0 "
        />

        <button
          className="p-4 m-5 text-lg rounded bg-green-500 cursor-pointer"
          type="submit"
        >
         {
          edit?"SAVE":"ADD"
         } 
        </button>
      </form>

      <div className="m-5 ">
        <ul>
          {items &&
            items.map((item, index) => {
              return (
                <li
                  key={index}
                  className="m-5 w-[450px] bg-gray-400 rounded flex p-2 flex-row items-center justify-between "
                >
                  <span className="text-lg   p-2">
                    {item.name}
                  </span>
                  <span className="text-lg p-2">
                    {item.prof}
                  </span>
                  <FaEdit
                    className="cursor-pointer rounded text-4xl  hover:text-yellow-500 "
                    onClick={() => onEdit(item.id)}
                  />
                  <FaTrashAlt
                    className="cursor-pointer rounded text-4xl  hover:text-red-500 "
                    onClick={() => ondelete(item.id)}
                  />
                </li>
              );
            })}
        </ul>
      </div>
    </>
  );
}

export default add;
