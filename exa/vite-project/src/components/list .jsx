import React, { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";


function List() {
  const [items, setItems] = useState([
    { id: 1, name: "durga", checked: false },
    { id: 2, name: "babu", checked: true },
    { id: 3, name: "sasi", checked: true },
  ]);


  const [newItems, setNewItems] = useState("");
  const [edit, setEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);


  function onchangeHandler(e) {
    setNewItems(e.target.value);
  }


  function handleChecked(id) {
    let checkItem = items.map((item) => {
      return item.id === id ? { ...item, checked: !item.checked } : item;
    });
    setItems(checkItem);
  }



  function onUpdate(id) {
    const listItem = items.find((item) => {
      return item.id === id;
    });

    setNewItems(listItem.name);
    setCurrentId(id);
    setEdit(true);
  }



  function handleUpdateAndSave() {

    if(newItems.length>0){
    if (edit) {
      let handleUpdate = items.map((item) => {
        return item.id ===currentId ? { ...item, name: newItems } : item
      });
      setItems(handleUpdate);
      setCurrentId(null);
      setNewItems("")
      setEdit(false)
    } else {
      setItems([
        ...items,
        { id: items.length + 1, name: newItems, checked: false },
      ]);
      console.log(items);
      setNewItems("");
    }
    }
    
  }

  
  function onDelete(id) {
    let checkItem = items.filter((item) => {
      return item.id !== id;
    });

    setItems(checkItem);
  }

  return (
    <>
      <div>
        <input
          value={newItems}
          onChange={onchangeHandler}
          placeholder="type content"
          type="text"
          style={{ padding: "10px", margin: "8px" }}
        />
        <button
          type="button"
          style={{ backgroundColor: "black", color: "white" }}
          onClick={handleUpdateAndSave}
        >
          {edit ? "SAVE" : "ADD"}
        </button>
        <ul style={{ listStyle: "none" }}>
          {items.map((item, index) => {
            return (
              <li key={index}>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => handleChecked(item.id)}
                />
                <label>{item.name}</label>
                <FaEdit
                  style={{ color: "green", cursor: "pointer" }}
                  role="button"
                  tabIndex={0}
                  onClick={() => onUpdate(item.id)}
                />
                <FaTrashAlt
                  style={{ color: "red", cursor: "pointer" }}
                  role="button"
                  tabIndex={0}
                  onClick={() => onDelete(item.id)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default List;
